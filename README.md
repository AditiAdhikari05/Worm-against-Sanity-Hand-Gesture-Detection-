# Worm against Sanity

[![p5.js](https://img.shields.io/badge/p5.js-1.11-ED225D)](https://p5js.org)
[![ml5.js](https://img.shields.io/badge/ml5.js-1.x-2E86DE)](https://ml5js.org)

A p5.js side-scroller where you control a girl dodging worms. Movement
is keyboard, jumping is a **closed-fist gesture** detected from your
webcam via ml5.js HandPose.

Built for my Spring 2025 Intro to IM class.

## Play it online

[editor.p5js.org/aa11972/full/NNLB7N-1G](https://editor.p5js.org/aa11972/full/NNLB7N-1G)

## Run locally

```bash
# any static server works
python3 -m http.server 8000
# then open http://localhost:8000
```

Browser will ask for webcam permission. Allow it.

## Controls

- `←` / `→` — move left / right
- Closed fist in front of webcam — jump
- Mouse — menu navigation

## Files

```
index.html          loads p5, p5.sound, ml5 (CDN) + game scripts
style.css           reset margins, block-level canvas
sketch.js           preload, setup, draw loop, ml5 gotHands callback
girl.js             player class (movement, jump, sprite frames)
worm.js             enemy class (animation, off-screen check)
life.js             3-life HUD
assets/images/      sprites, backgrounds, screens
assets/audio/       music + sfx
```

## Credits

- [p5.js](https://p5js.org/)
- [ml5.js HandPose](https://docs.ml5js.org/#/reference/handpose)
- Sprites and background art — original / class-provided
