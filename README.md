# Rosewood Café - Vintage Single-Page Website

A polished single-page café website built with pure HTML, CSS and JavaScript. It is ready to deploy on GitHub Pages.

## Features

- Warm vintage-cozy hero section
- Fully responsive layout for mobile, tablet and desktop
- Digital menu grid with item photo, description and price
- Equal-sized gallery grid
- Lightbox/modal image enlargement
- Reserve a Table form with front-end validation
- Reservation storage in browser `localStorage`
- Clean, commented source structure

## Files

```text
index.html   Main page structure
styles.css   Responsive styling and vintage theme
script.js    Menu rendering, gallery lightbox and reservation form logic
README.md    Project instructions and credits
```

## How the reservation form works

The form validates:

- Full name: minimum 2 characters
- Email or phone: must match a basic email or phone pattern
- Party size: 1 to 20 guests
- Date/time: must be at least 30 minutes in the future

After successful validation, the form saves the data to browser `localStorage` under this key:

```text
rosewoodReservations
```

To inspect saved submissions in the browser:

1. Open the website.
2. Submit the form.
3. Right-click the page and choose **Inspect**.
4. Open **Application** → **Local Storage**.
5. Select the site URL and check `rosewoodReservations`.

## Connecting to a real email endpoint

For production, replace the localStorage-only submission with one of these options:

### Option 1: Formspree

1. Create a form on Formspree.
2. Copy your endpoint URL.
3. Add this to the form tag in `index.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

4. Update `script.js` to use `fetch()` or allow native form posting.

### Option 2: Netlify Forms

1. Deploy the project on Netlify.
2. Add `data-netlify="true"` to the form.
3. Include a hidden input for the form name.

### Option 3: EmailJS

Use EmailJS when you want JavaScript-based email delivery without a backend.

## GitHub Pages deployment steps

1. Create a new public GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js` and `README.md`.
3. Open repository **Settings**.
4. Go to **Pages**.
5. Under **Build and deployment**, select:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. Save and wait for GitHub to publish the live URL.

## Asset credits

Images are loaded from Unsplash using remote URLs. Replace these images with final client-approved café/menu photos before production delivery.

## Suggested client handoff

Deliver:

- Public GitHub repository link
- Live GitHub Pages URL
- This README explaining setup, image credits and form behavior
