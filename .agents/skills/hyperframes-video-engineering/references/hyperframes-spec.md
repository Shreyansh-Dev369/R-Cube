# HyperFrames Composition Specification

## Project Hierarchy
```text
project/
├── index.html              # Root composition mounting scene clips
├── assets/                 # Video, audio, fonts, images
│   ├── fonts/
│   └── audio/
└── compositions/           # Sub-compositions (1 per scene)
    ├── scene-hero.html
    └── scene-features.html
```

## Root Composition Example (`index.html`)
```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; background: #000; overflow: hidden; width: 1920px; height: 1080px; }
    .clip { position: absolute; inset: 0; }
  </style>
</head>
<body data-duration="10.0">
  <!-- Audio Layer -->
  <audio id="bg-music" src="assets/audio/ambient.mp3" data-start="0" data-duration="10.0"></audio>

  <!-- Visual Scenes -->
  <div class="clip" data-start="0" data-duration="5.0">
    <iframe src="compositions/scene-hero.html" width="1920" height="1080"></iframe>
  </div>
  <div class="clip" data-start="5.0" data-duration="5.0">
    <iframe src="compositions/scene-features.html" width="1920" height="1080"></iframe>
  </div>
</body>
</html>
```