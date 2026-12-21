# Recordings

The site's two recordings and its still, made from the real `openclank` in a sample project. VHS types the keys and films the terminal; the model is a stand-in on 127.0.0.1 (`standin.py`) whose replies are written in advance (`scenes.py`). OpenClank itself is unchanged: it really reads, edits, delegates to agents, runs the tests in its sandbox and shows `/tasks` and `/diff`. Nothing is spent and nothing leaves the machine, and a take is the same every time.

Needs `vhs` 2, `ffmpeg`, `python3`, `git`, `bubblewrap` on Linux for auto mode's sandbox, and the Hack typeface.

## Record

```sh
recordings/run.sh tour            # about 40 seconds
recordings/run.sh first-session   # about 30 seconds
```

One command records one take into `recordings/out/` (ignored by Git), or the folder given as a second argument:

| File | Goes to |
| --- | --- |
| `tour.webm`, `tour.mp4`, `tour.png` | The landing page and `auto.md`; the PNG is the poster |
| `first-session.webm`, `.mp4`, `.png` | `quickstart.md` |
| `agents-tasks.png` | The still on `agents.md` |
| `tour-stills/`, `first-session-stills/` | A still of each screen, to check a take by; not published |

Copy the first three rows' files into `public/recordings/`.

`OPENCLANK=/path/to/openclank` films another build than the one on `PATH`. `WORK` names the throwaway folder (default `/tmp/openclank-recording`), `PORT` the stand-in's port, `STANDIN_LOG` a folder to keep each request the stand-in gets.

## What each take shows

**Tour** (`tapes/tour.tape`), at 1920 × 1080: the start screen; `/permissions`, its Modes panel, and auto picked, with the sandbox checked; one task typed; the session delegates the tax fix and the `/health` route to two agents and writes the README's routes table itself meanwhile; Ctrl+T opens the list with both at work; Enter opens worker-1's thread as its edits and test run arrive; Esc; once both report, the session runs the whole suite and sums up; `/diff`, and `shop/cart.py` in it.

**First session** (`tapes/first-session.tape`), at 1920 × 1080, in ask mode: a question and its answer, then a change whose two edits and test run are each approved with `y`.

The trust question is answered off camera in both, since it shows the folder's whole path. Ctrl+O is pressed off camera in the tour, so each diff and test run shows whole.

## The stand-in

- **The model's name** on the status line is `demo` (`RECORDING_MODEL_NAME`), and its id `local/demo`. Don't put a real model's name on words it did not write.
- **No dollars.** The stand-in's model has no prices, so OpenClank counts tokens, as it does for any model at a loopback address.
- **Agents' reports arrive inside the session's turn.** A scene's `("await", n)` holds the session's reply until n agents have sent their last one, as a slow model would, so both reports reach the model in the same turn and no turn is spent saying "still waiting". OpenClank shows a report that arrives during a turn after that turn's rows.
- **Replies are copy.** Keep them short and true of the sample project, whose tests every edit leaves passing. A brief fits the one row its `delegate` line gets.

## At each release

1. Run both commands on the release's build, so the first line shows its version.
2. Look at every frame: `ffmpeg -i recordings/out/tour.mp4 -vf fps=1 /tmp/frames/%02d.png`. Check that the steps happen in order, nothing waits or flashes, and no frame shows a private path.
3. Replace the files in `public/recordings/`, and the captions if a step changed.

If the interface changed, the waits may need retiming: the tapes hold the keys and the pauses, and the `wait` steps in `scenes.py` set when each agent's steps arrive (both at work while the list is open, worker-1's edits and test run while its thread is open).

## Files

- `run.sh`: makes the throwaway home and project, starts the stand-in, runs the tape, writes the files, stops the stand-in.
- `standin.py`: the stand-in, an OpenAI-protocol server that answers from `scenes.py` at a typing pace.
- `scenes.py`: what the model says and calls in each recording.
- `tapes/`: the keys typed and the pauses; `look.tape` is the size, typeface and colours (dark, the site's surface colour, Hack 26).
- `shop-src/`, `make-shop.sh`: the sample project, a small shop API on Python's standard library, and its short Git history.
