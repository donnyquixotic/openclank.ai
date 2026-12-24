---
title: "Session records"
description: "The JSON lines a session writes and exec --json prints: where they live, their common fields, and every record type."
---

Each session is one append-only file of JSON lines, one record a line. The file is the source of truth: the screen and `exec`'s output are views of it, and continuing a session rebuilds the session from the file alone. [`openclank exec --json`](../headless/) prints the same lines as they're written.

## Where they live

```text
<data folder>/sessions/<session id>/session.jsonl
```

The [data folder](../configuration/#environment-variables) is `~/.local/share/openclank` on Linux, `~/Library/Application Support/openclank` on macOS and `%APPDATA%\openclank` on Windows. A session's id is a UUID that sorts by creation time. Beside the records, the session's folder keeps the whole output of commands and MCP tools whose results were cut, and the earlier content of files a turn changed, for `/undo`. It also holds `lock`, a file a running `openclank` keeps locked while it has the session open. [Files](../configuration/#files) names each file in the folder.

## Every record

| Field | Holds |
| --- | --- |
| `seq` | The line's position in the file, from 1 |
| `session` | The id of the session the line belongs to |
| `at` | The time, RFC 3339 in UTC with milliseconds. It is informational, and may move backwards |
| `type` | The record's type; the rest of the fields depend on it |

The first record is the header:

```json
{"seq":1,"session":"019aa3c2-7b1e-7d3a-9f4e-2b6c8d0e1f2a","at":"2026-11-21T06:10:16.123Z","type":"header","schema":8,"workspace":"/home/you/projects/shop","model":{"endpoint":"openrouter","model":"anthropic/claude-sonnet-5.5","effort":null},"openclank":"1.0.0"}
```

`schema` is the version of this format, 8 in this build. It changes only when an existing record changes meaning: a new record type keeps it, so a program reading the file should pass over a type it doesn't know. Field names are stable identifiers.

## Operations

A model request or a tool call is an operation, made of several records. Each carries `op`, the `seq` of the record that opened the operation, so `op` ties a call to its approval, its intent and its outcome.

A command's or an edit's intent is written and synced to disk before it runs. A session that ended in between therefore knows the action may have completed: when the session is continued, the action is recorded as `interrupted`, and it is never run again automatically.

## Record types

### The session

| Type | Written when | Fields |
| --- | --- | --- |
| `header` | The session starts | `schema`, `workspace`, `model`, `openclank`; in a [fork](../sessions/#forking-a-session-fork), `forked`, with `from`, the id of the session it was copied from, and `at`, the `seq` of the last record copied |
| `child_of` | The session is a delegated agent's; follows the header | `parent`, `op` |
| `resumed` | The session is opened again | |
| `repair` | A torn last line was cut off on opening | `dropped_bytes` |
| `mode` | The permission mode changes | `mode` |
| `model` | The model changes, from the next turn; or the session moves to your [fallback model](../models/#a-fallback-model), in the middle of a turn | `model` |
| `error` | The engine reports an error you saw | `class`, `message` |
| `shutdown` | The session ends cleanly | `reason`: `quit` or `exec_done` |

A `model` is an object with `endpoint`, `model` and `effort`. A `mode` is `read`, `ask`, `allow` or `auto`.

### Input

| Type | Written when | Fields |
| --- | --- | --- |
| `user_input` | Input arrives | `text`; `source`: `tui`, `stdin`, `exec_arg`, `delegate`, `goal` for a goal's next turn, or `hook` for a `Stop` hook's reason; `state`: `immediate` or `queued` |
| `input_delivered` | A running turn took queued input at a step | `inputs` |
| `file_attached` | An input named a file as `@path` | `input`, `path`, `text` |
| `image_attached` | An input named an image | `input`, `path`, `kind`, `data` as base64 |
| `skill_loaded` | An input invoked a skill as `/name` | `input`, `name`, `path`, `text` |
| `command_started` | A `!command` is about to run | `input` |
| `command_ran` | A `!command` finished | `input`, `exit`, `text` |
| `input_returned` | Queued input was given back unsent on resume | `inputs`, `text` |

`input` is the `seq` of the `user_input` record it belongs to.

### Turns and requests

| Type | Written when | Fields |
| --- | --- | --- |
| `turn_started` | A turn starts and delivers its inputs | `turn`, from 1; `inputs`; `mode`; `model` |
| `request_started` | A request attempt is about to leave | `op`, `attempt`, `endpoint`, `model` |
| `model_output` | An attempt produced output | `op`, `attempt`, `content`, `partial`, `truncated_output` |
| `request_outcome` | An attempt ended | `op`; `attempt`; `status`: `completed`, `cancelled` or `error`; `error`; `usage`; `cost_usd`; `stop_reason` |
| `compacted` | Earlier turns were replaced by a summary | `op`, `kept_from`, `summary` |
| `compacted_in_turn` | During a turn, what came before the model's last reply was replaced by a summary; the messages that started the turn stay | `op`; `kept_reply`, the `op` of the reply kept; `summary` |
| `turn_finished` | A turn ends | `turn`; `reason`: `completed`, `cancelled`, `error` or `interrupted`; `steps`; `usage`; `cost_usd` |

`usage` counts tokens as the endpoint reported them: `input`, `output`, `cache_read` and `cache_write`. Money is a decimal string of US dollars. A request's `cost_usd` is null when the model has no known price. A turn's `cost_usd` is an object: `usd`, the cost of the usage whose price is known, and `unpriced`, whether some usage had none.

`stop_reason` is `end`, `tool_use`, `max_tokens`, `refusal` or `other`.

A `compacted` record's summary stands in for every turn before `kept_from`. `/compact` keeps the last two turns as they were, and so does an automatic compaction while they take at most half of the model's context. When they take more, an automatic compaction cuts inside the running turn and writes `compacted_in_turn`: the messages that started the turn, the model's last reply and what followed it stay. A turn with no reply yet keeps only the message that started it, in a `compacted` record.

### Tool calls

| Type | Written when | Fields |
| --- | --- | --- |
| `tool_call` | The model's call enters the engine; opens the operation | `op`, `call_id`, `tool`, `args_display` |
| `approval_requested` | A question is shown | `op`; `display`; `reason`, the sentence saying why the call asks, absent when nothing says why; `for_session`; `always`; `outside_sandbox`; `call`, a number that is equal for the same call within one run |
| `approval_answered` | You answer it | `op`; `answer`: `yes`, `no` or `always`; `always` |
| `tool_intent` | The call is about to run | `op`, `tool`, `args`, `sandbox` |
| `tool_outcome` | The call ends | `op`, `status`, `reason`, `error`, `exit`, `duration_ms`, `result`, `edit` |
| `delegated` | A `delegate` call started an agent in its own session | `op`, `child`, `agent`, `label`, such as `explorer-2` |
| `hook_ran` | One of your [hooks](../hooks/) ran | `op`, absent at a turn's end; `event`; `command`; `result`; `duration_ms` |

A `tool_outcome`'s `status` is one of:

| Status | Means |
| --- | --- |
| `ok` | It ran |
| `error` | It ran and failed, or failed before running; `error` says which |
| `denied` | A rule, a restriction or you refused it; `reason` says which |
| `cancelled` | You stopped it. That includes a call your cancel cut short while its arguments were still arriving, and one the cancel stopped before it ran; such a call has no `tool_intent` |
| `timeout` | It ran out of time |
| `not_executed` | It never ran, and no cancel of yours was the cause |
| `interrupted` | The session ended after its intent and before its outcome, so it may have completed |

`reason` is `rule`, `protected_path`, `secret_exclusion`, `user`, `rejected` for a call that arrived broken, `not_offered` for a call that named no tool the turn offered, or `hook` for a call a hook refused. `result` is the text the model received. For a command, `sandbox` on the intent says where it ran: `sandboxed`, `sandboxed_with_network` or `outside`.

`for_session` says what the question's "for the rest of this session" answer allows: `"edits"`, or `{"reads": {"directory": "<path>"}}` for reads beneath a folder outside the workspace. It is absent when the question offers no such answer.

`edit`, set for an `edit` or a `write` call, is `applied`, `no_match` when the old text wasn't found, `ambiguous` when it was found more than once, `stale` when the file wasn't read in this session, or when it changed since it was read and the call is a `write` or an `edit` whose text no longer matches exactly once, or `malformed` when `old_string` is empty or the same as `new_string`. `exit`, here and on `command_ran` and `background_command_ended`, is an object: `{"code": 0}` for an exit code, or `{"signal": 9}` for the signal that ended the process, and null when there is neither.

`error`, on a `tool_outcome` and on a `request_outcome`, is an object with `class` and `message`. `class` is one of:

| Class | Means |
| --- | --- |
| `pre_execution` | The failure was found before the tool ran |
| `execution` | The tool ran and failed |
| `io` | Reading, writing or reaching something failed, such as a file that doesn't exist, a command that couldn't start or a fetch whose connection failed |
| `timeout` | It ran out of time |
| `cancelled` | It was stopped |
| `retryable` | A request failed, and another attempt follows; or the connection failed at the last attempt |
| `final` | A request failed, or its reply was cut at the output limit; no attempt follows |
| `unsupported` | The request needs something the model or its protocol lacks |
| `refused` | The endpoint refused the key or the account's credit, or doesn't serve the model: it answered 401, 402, 403 or 404 |
| `limited` | The endpoint was still limiting or failing at the last attempt, or asked for a longer wait than is honored |

The `error` record's own `class` is a different thing: a word for what the error is about, such as `input` or `model`. Class `fallback` isn't a failure: its `message` is the line that says the turn or the session moved to your [fallback model](../models/#a-fallback-model), `Retrying on <endpoint>/<model>, your fallback model, for this turn.` or `Switched to <endpoint>/<model>, your fallback model; /model switches back.`, which ends at `your fallback model.` in an agent's session and in `openclank exec`, and the `request_started` records after it name that model. When the session moved, a `model` record follows it, unless you had picked another model with `/model` during the turn; when only the turn moved, none does.

A `hook_ran` record's `result` is an object whose `result` field says what the hook did: `nothing`, `refused` with `reason`, `added` with `text`, `continued` with `reason`, `ended`, or `failed` with `why`.

### Agents and background commands

| Type | Written when | Fields |
| --- | --- | --- |
| `agent_report` | A background agent ended | `child`, `label`; `ending`: `finished`, `failed`, `stopped` or `interrupted`; `text`, its final message |
| `background_command_ended` | A background command ended | `op`; `ending`: `exited`, `stopped` or `interrupted`; `exit`; `duration_ms`, how long it ran, absent when the session lost the command; `text` |

### Goals

| Type | Written when | Fields |
| --- | --- | --- |
| `goal` | A [goal](../sessions/#goals) is set, judged or stopped | `goal`: `set` with `condition`; `verdict` with `op`, `verdict` (`met`, `not_met` or `impossible`) and `reason`; or `stopped` with `why` |

A stopped goal's `why` is an object whose own `why` field says why, as in `"why":{"why":"met"}`. The first eight pause the goal until your next message, and the rest end it:

| `why` | Means |
| --- | --- |
| `no_progress` | Eight turns in a row called no tool |
| `stopped` | You stopped a turn |
| `failed` | A request failed after its retries |
| `resumed` | The session was opened again |
| `unclear` | The judge's answer was none of `met`, `not_met` and `impossible` |
| `judge_window` | The session is too big for the judge's model: the `judge` role's when one is set |
| `hook` | A `Stop` hook ended the turn |
| `limit` | `exec` reached its spending limit; `usd` holds the limit |
| `met` | The judge said the condition is met |
| `impossible` | The judge said it can't be met |
| `cleared` | `/goal clear`, or another goal set in its place |
| `unusable` | A failure only you can fix, such as a refused key or a model that isn't there; `message` says which |

### Undo

| Type | Written when | Fields |
| --- | --- | --- |
| `file_before` | A turn first changes a file | `op`, `path`, `existed` |
| `turn_files` | A turn that changed files ends | `turn`, `files` |
| `undone` | `/undo` put a turn's files back | `turn`, `input`, `restored`, `deleted`, `skipped`, `failed`, `commands`, `agents` |

Each entry of `turn_files`' `files` has `op`, the turn's first change of that file, whose `file_before` record names its path, and `hash`, the hash of what the file held when the turn ended, null when the file was absent.

## Reading them

Each line is a whole JSON object, so line tools work. With `jq`:

```sh
# every command a session ran, and how each ended
jq -c 'select(.type == "tool_intent" and .tool == "shell") | {op, command: .args.command}' session.jsonl
jq -c 'select(.type == "tool_outcome") | {op, status, exit}' session.jsonl

# what each turn cost
jq -c 'select(.type == "turn_finished") | {turn, reason, cost: .cost_usd.usd}' session.jsonl
```

API keys are never written to a session file: each configured key is replaced by a marker wherever it would appear.

With `--stream`, `exec --json` also prints text, reasoning and spending as they arrive. Those lines are not records and are not in the file.
