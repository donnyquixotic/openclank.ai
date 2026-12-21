# A first session in ask mode: a question and its answer, then a change whose
# two edits and test run are each approved. The trust question is answered
# off camera, since it shows the folder's whole path.
Source look.tape

Hide
Type "cd ~/projects/shop && clear && $OPENCLANK"
Enter
Wait+Screen@20s /Trust and continue/
Enter
Wait+Screen@20s /for help/
Show
Sleep 1600ms

Type@55ms "In a few sentences, what does this project do?"
Sleep 600ms
Enter
Wait+Screen@30s /Six tests/
Wait+Screen@30s /for help/
Sleep 3000ms
Screenshot shots/first-session-stills/02-answer.png

Type@45ms "Round the cart's tax to the nearest cent, with a test."
Sleep 600ms
Enter
Wait+Screen@30s /Make this change/
Sleep 3000ms
Screenshot shots/poster.png
Screenshot shots/first-session-stills/03-question.png
Type "y"
Sleep 800ms
Wait+Screen@30s /Make this change/
Sleep 2600ms
Type "y"
Wait+Screen@30s /Run this command/
Sleep 2200ms
Screenshot shots/first-session-stills/04-command.png
Type "y"
Wait+Screen@30s /tests pass/
Wait+Screen@30s /for help/
Sleep 3500ms
Screenshot shots/first-session-stills/05-done.png
