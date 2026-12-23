# 🏀 Basketball Scoreboard

A simple basketball scoreboard I built as a solo project for Scrimba's JavaScript Fundamentals course.

I enjoy making small things like this with plain HTML, CSS, and JavaScript. Nothing super fancy, just writing code from scratch and figuring out the little details along the way (like getting a retro digital font to actually sit in the center of its box). 
It's just a nice way to scratch the itch in my brain and get that sweet satisfaction of creating something myself, no AI.

## What's inside
- Add `+1`, `+2`, or `+3` points to the Home and Guest scores
- Score LED look using the *Cursed Timer ULiL* font
- Centered layout that holds up on mobile and desktop screens (`dvh` + Flexbox)

## Lessons learned
- **More resilient DOM traversal:** I originally grabbed the score element using `previousElementSibling` from `.score-buttons`, which tightly coupled the JS to the exact HTML sibling order. Switching to `target.closest(".score-card").querySelector(".score-number")` decouples it so rearranging elements inside the card won't break the logic.

## Things that could be better
- **Event delegation:** I could replace the inline `onclick` attributes in the HTML with a single delegated click listener and `data-*` attributes in JavaScript. But I went for the naive solution already so... Maybe next time lol. 
- **New Game button:** Add a reset button to clear both scores back to `0`.
- **Leader highlight:** Visually highlight whichever team is currently in the lead.

Am I gonna make the improvements? Probably not. But it's nice to write them down.