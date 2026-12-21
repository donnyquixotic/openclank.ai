# The tour: the start screen, /permissions and its modes, auto mode on one
# task, two agents on the code while the session writes the README, the list
# in /tasks, one agent's thread, the result after the whole suite runs, and
# /diff with one file. Launching and
# the trust question are off camera.
Source look.tape

Hide
Type "cd ~/projects/shop && clear && $OPENCLANK"
Enter
Wait+Screen@20s /Trust and continue/
Enter
Wait+Screen@20s /for help/
# Off camera too: Ctrl+O, so that each diff and test run shows whole.
Ctrl+O
Sleep 300ms
Show
Sleep 1800ms

Type@80ms "/permissions"
Sleep 700ms
Enter
Sleep 2200ms
Screenshot shots/tour-stills/01-modes.png
Down
Sleep 500ms
Down
Sleep 1000ms
Enter
Wait+Screen@30s /sandbox +ready/
Sleep 1800ms
Screenshot shots/tour-stills/02-auto.png

Type@38ms "Round the cart's tax and add a /health route, one agent each, and document the routes."
Sleep 600ms
Enter
Wait+Screen@60s /2 agents/
Wait+Screen@30s /edit README/
Sleep 1600ms

Ctrl+T
Sleep 2800ms
Screenshot shots/tour-stills/03-tasks.png
Screenshot shots/poster.png
Screenshot shots/tasks.png

Enter
Sleep 4800ms
Screenshot shots/tour-stills/04-thread.png
Escape

Wait+Screen@120s /Nothing is committed/
Wait+Screen@60s /for help/
Sleep 2600ms
Screenshot shots/tour-stills/05-result.png

Type@80ms "/diff"
Sleep 500ms
Enter
Sleep 2000ms
Screenshot shots/tour-stills/06-diff-list.png
Down
Sleep 500ms
Down
Sleep 700ms
Enter
Sleep 3400ms
Screenshot shots/tour-stills/07-diff-file.png
