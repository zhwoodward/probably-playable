# Probably Playable
Read this before changing the arcade. The site root is this repository. Use relative links for GitHub Pages under /probably-playable/. Leave the original Glow Frog Golf in Sandbox.
For a new browser game, put its complete static build under games/zach/slug/ or games/wes/slug/ with index.html and relative asset paths. For an already published game, link to its existing URL instead. Keep secrets out of public files.
Append one object to games.js following the existing example. Use a unique stable lowercase hyphenated id, author Zach or Wes, title, genre, description, controls, url and cover image path relative to index.html or a public HTTPS URL. Preserve existing games and IDs. Do not add mock games. Never overwrite another author's work.
Test the hub, launch URL, cover and mobile layout via a local HTTP server. Check the diff. Commit the game and catalog together. Publish only when requested, without force pushing. Report the live link and any unverified steps.

## Installed arcade on phones

- Preserve viewport-fit=cover and standalone mode. During play, keep #player and its iframe flush with all four viewport edges. No arcade header, footer, back button, reserved bars, margins or safe-area padding on the player or frame.
- Keep the shelf safe-area aware. Inside games, draw the background and canvas edge to edge and use safe-area insets only to protect controls and important text.
- Keep native swipe-back and browser Back working through history. Returning to the shelf must remove the iframe. Do not intercept edge gestures.
- When changing the player, test standalone mode with nonzero safe areas (e.g. 440×956 with 62px top and 34px bottom), including rotation. Verify the frame starts at (0,0), fills the viewport, and Back returns to the shelf. Zero-inset tests alone miss the iPhone bottom bar.
