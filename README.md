# Aparna K S — Developer Portfolio

A classic Black & Gold developer portfolio built with semantic **HTML5**, modern **CSS3**, and **vanilla JavaScript**.

## Project Structure

```text
Aparna-Portfolio/
├── index.html
├── style.css
├── app.js
├── assets/
│   └── images/
│       ├── profile-placeholder.svg
│       ├── project-taskflow.svg
│       ├── project-grade-calculator.svg
│       ├── project-school.svg
│       └── project-hospital.svg
├── README.md
└── .gitignore
```

## Features

- **Classic Black & Gold Design**: Deep `#080808` and `#151515` surfaces paired with Royal Gold (`#D4AF37`) and Champagne Gold (`#E5C78B`) accents.
- **Typography**: `Playfair Display` headings paired with `Inter` body text.
- **Interactive UI (`app.js`)**:
  - Subtle gold particle canvas background.
  - Scroll progress indicator & active section scroll-spy.
  - Responsive mobile hamburger navigation.
  - Typing effect in the hero introduction.
  - Scroll-triggered reveal animations with `prefers-reduced-motion` support.
  - Interactive project details modal & client-side validated contact form (requires backend integration for message delivery).
  - One-click email copy with toast confirmation and resume placeholder/print dialog.

## Customizing Placeholders

1. **Profile Portrait**: Place your photo in `assets/images/` and update the `<img>` `src` inside the hero section in `index.html`.
2. **Project Screenshots & Links**: Replace the SVG placeholders in `assets/images/` with real screenshots and update `PROJECT_DETAILS` in `app.js` when live demo / repository links are ready.
3. **Resume PDF**: Link your hosted or local PDF file to the `#downloadResumeBtn` handler once available.
4. **LinkedIn**: Add your verified LinkedIn profile URL in the commented LinkedIn slots in `index.html`.

## Running Locally

Open `Aparna-Portfolio/index.html` directly in any modern browser, or serve the `Aparna-Portfolio` folder with VS Code **Live Server**.
