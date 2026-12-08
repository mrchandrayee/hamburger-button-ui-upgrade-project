# Hamburger Button UI Upgrade — Runnable Project

Recreation of the uploaded **“HAMBURGER BUTTON UI UPGRADE — HTML | CSS | JS”** video.

## Video layout

### Basic Hamburger Button
- Simple white rounded-square button on a white showcase card.
- Three short dark horizontal lines.
- Subtle hover lift and click transition.
- Click toggles the three lines into an X.

### Premium Hamburger Button
- White rounded-square preview with soft purple glow/shadow.
- Three purple gradient lines.
- Animated hover state widens the lines and slightly lifts the button.
- Click morphs the hamburger into a close (X) icon.

## Source code visibly readable in the video

### HTML snippet

```html
<section class="hamburger-section premium-section">
  <div class="button-showcase">
    <div class="button-preview">
      <button class="premium-hamburger"
        aria-label="Open menu"
        aria-expanded="false">
        <span class="premium-line line-top"></span>
        <span class="premium-line line-middle"></span>
        <span class="premium-line line-bottom"></span>
      </button>
    </div>
  </div>
</section>
```

### CSS snippet

```css
.premium-line {
  background: linear-gradient(90deg, #7555f5, #a13de9);
  transition: all 0.3s ease;
}

.premium-hamburger.active .line-top {
  width: 25px;
  transform: translate(9px, -7px) rotate(45deg);
}

.premium-hamburger.active .line-bottom {
  width: 25px;
  transform: translate(9px, 8px) rotate(-45deg);
}
```

These lines are transcribed from the readable editor panel. Other styling and JavaScript
are completed to make both demos runnable and accessible.

## Run locally

No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
hamburger-button-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

The readable HTML and CSS fragments are preserved above. Remaining source is reconstructed
from the visible UI and demonstrated hover/click animation; it is not a byte-for-byte copy
of the creator's full original project.
