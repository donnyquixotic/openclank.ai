"""What the stand-in model says and does, per scene.

`reply(messages)` gets the conversation so far, without the system prompt,
and returns steps: ("say", text), ("call", tool, arguments), ("wait", seconds).
The scene is told from the first user message, and the place in it from what
has happened since the last one, so parallel agents need no shared state.

The words here are copy, reviewed like the site's: short enough that a brief
fits one line of the recording and a reply two, and true of the sample
project, whose tests every edit leaves passing.
"""

TESTS = "python3 -m unittest -q"

# Each brief fits the call line's one row after "delegate worker-1: ".
TAX_BRIEF = "Round Cart.tax() to the cent, with a test. Run the tests."
HEALTH_BRIEF = "Add GET /health to shop/api.py, with a test. Run the tests."

TAX_OLD = "        return self.subtotal() * TAX_BPS // 10000\n"
TAX_NEW = (
    "        # Rounded half up to the nearest cent.\n"
    "        return (self.subtotal() * TAX_BPS + 5000) // 10000\n"
)
TAX_TEST_OLD = "        self.assertEqual(cart.total(), cart.subtotal() + cart.tax())\n"
TAX_TEST_NEW = TAX_TEST_OLD + (
    "\n"
    "    def test_tax_rounds_to_the_nearest_cent(self):\n"
    "        cart = Cart()\n"
    "        cart.add(\"cap\")\n"
    "        self.assertEqual(cart.tax(), 165)\n"
)
HEALTH_OLD = "ROUTES = {\n    (\"GET\", \"/products\"): list_products,\n"
HEALTH_NEW = (
    "def health(request: Request) -> tuple[int, dict]:\n"
    "    return 200, {\"status\": \"ok\"}\n"
    "\n"
    "\n"
    "ROUTES = {\n"
    "    (\"GET\", \"/health\"): health,\n"
    "    (\"GET\", \"/products\"): list_products,\n"
)
HEALTH_TEST_OLD = "    def test_unknown_route_is_404(self):\n"
HEALTH_TEST_NEW = (
    "    def test_health_is_ok(self):\n"
    "        self.assertEqual(handle(Request(\"GET\", \"/health\")), (200, {\"status\": \"ok\"}))\n"
    "\n"
) + HEALTH_TEST_OLD
README_OLD = "    python3 -m unittest -q     # runs the tests\n"
README_NEW = README_OLD + (
    "\n"
    "## Routes\n"
    "\n"
    "| Method | Path | Answers |\n"
    "| --- | --- | --- |\n"
    "| GET | `/health` | `{\"status\": \"ok\"}` |\n"
    "| GET | `/products` | The catalog |\n"
    "| POST | `/cart` | The cart's lines, or 400 |\n"
    "| GET | `/cart/total` | Subtotal, tax and total, in cents |\n"
)


def edit(path, old, new):
    return ("call", "edit", {"path": path, "old_string": old, "new_string": new})


def read(*paths):
    return [("call", "read", {"path": path}) for path in paths]


# The agents' turns. The waits spread their steps so that both are at work
# while the list is open, worker-1's edits and test run arrive while its
# thread is open, and both have reported when the session runs the suite.
# A last turn marks its agent finished, which the session's turn waits for.
WORKERS = {
    TAX_BRIEF: [
        [("wait", 1.2), *read("shop/cart.py", "tests/test_cart.py")],
        [("wait", 5.6), ("say", "The tax is cut off, not rounded: `//` drops the fraction."),
         edit("shop/cart.py", TAX_OLD, TAX_NEW)],
        [("wait", 1.3), ("say", "A test to pin it: a cap's tax should be 165, not 164."),
         edit("tests/test_cart.py", TAX_TEST_OLD, TAX_TEST_NEW)],
        [("wait", 1.1), ("call", "shell", {"command": TESTS})],
        [("wait", 1.4), ("say", "Cart.tax() rounds half up to the nearest cent. "
                                "Added test_tax_rounds_to_the_nearest_cent. Tests pass."),
         ("finished",)],
    ],
    HEALTH_BRIEF: [
        [("wait", 1.4), *read("shop/api.py", "tests/test_api.py")],
        [("wait", 2.6), edit("shop/api.py", HEALTH_OLD, HEALTH_NEW)],
        [("wait", 2.4), edit("tests/test_api.py", HEALTH_TEST_OLD, HEALTH_TEST_NEW)],
        [("wait", 1.8), ("call", "shell", {"command": TESTS})],
        [("wait", 1.2), ("say", "GET /health answers 200 with {\"status\": \"ok\"}. "
                                "Added test_health_is_ok. Tests pass."),
         ("finished",)],
    ],
}

# The session's own turn: two agents on the code, the README written
# meanwhile, then, once both have reported, the whole suite and a summary.
TOUR = [
    [("wait", 0.8),
     ("say", "The tax and the route touch different files: one agent each. "
             "I'll write the README's routes meanwhile."),
     ("call", "delegate", {"agent": "worker", "task": TAX_BRIEF}),
     ("call", "delegate", {"agent": "worker", "task": HEALTH_BRIEF})],
    [("wait", 0.6), *read("README.md", "shop/api.py")],
    [("wait", 1.2), edit("README.md", README_OLD, README_NEW)],
    [("await", 2), ("wait", 0.6), ("call", "shell", {"command": TESTS})],
    [("wait", 0.8), ("say",
      "Both agents are done, and the whole suite passes with their work together: 8 tests.\n\n"
      "- **Tax** rounds half up to the nearest cent (`shop/cart.py`, worker-1).\n"
      "- **`GET /health`** answers 200 with `{\"status\": \"ok\"}` (`shop/api.py`, worker-2).\n"
      "- **README** lists the four routes.\n\n"
      "Nothing is committed; `/diff` shows the changes.")],
]


def since_last_user(messages):
    last = max(i for i, m in enumerate(messages) if m["role"] == "user")
    return messages[last]["content"], messages[last + 1 :]


def first_session(messages):
    """Ask mode: a question, then two edits and a command, each approved."""
    asked, after = since_last_user(messages)
    step = sum(m["role"] == "assistant" for m in after)
    if "what does this project do" in asked.lower():
        turns = [
            [("wait", 0.7), *read("README.md"), ("call", "list", {"path": "shop"})],
            [("wait", 0.7), *read("shop/api.py")],
            [("wait", 0.6), ("say",
              "A small shop API on Python's standard library, with no dependencies:\n\n"
              "- `shop/catalog.py`: four products, priced in cents.\n"
              "- `shop/cart.py`: lines, subtotal, tax and total.\n"
              "- `shop/api.py`: three routes, served by `shop/server.py`.\n\n"
              "Six tests, run with `python3 -m unittest -q`.")],
        ]
    else:
        turns = [
            [("wait", 0.7), *read("shop/cart.py", "tests/test_cart.py")],
            [("wait", 0.8), ("say", "The tax is cut off, not rounded: `//` drops the fraction."),
             edit("shop/cart.py", TAX_OLD, TAX_NEW)],
            [("wait", 0.7), edit("tests/test_cart.py", TAX_TEST_OLD, TAX_TEST_NEW)],
            [("wait", 0.7), ("call", "shell", {"command": TESTS})],
            [("wait", 0.7), ("say",
              "The tax now rounds half up to the nearest cent. A new test pins it: "
              "a cap's tax is 165, where it was 164. All 7 tests pass.")],
        ]
    return turns[min(step, len(turns) - 1)]


def reply(messages):
    first = next(m["content"] for m in messages if m["role"] == "user")
    step = sum(m["role"] == "assistant" for m in messages)
    for brief, turns in WORKERS.items():
        if first.startswith(brief):
            return turns[min(step, len(turns) - 1)]
    if "what does this project do" in first.lower():
        return first_session(messages)
    return TOUR[min(step, len(TOUR) - 1)]
