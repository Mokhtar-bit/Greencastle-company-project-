# Greencastle Company — Premium Olive Oil Website

A high-quality, single-page website to showcase Greencastle Company's olive oil and brand story. Built with pure HTML, CSS, and JavaScript — no frameworks, easy to customize in VS Code.

## Quick Start

1. Open the folder in **VS Code**
2. Open `index.html` in your browser (right-click > "Open with Live Server" or just double-click)
3. Replace the placeholder images with your own photos (see below)

## Customization Guide

### 1. Adding Your Photos

Place your images in `assets/images/`, then update `index.html`:

**Hero background** — In `css/styles.css`, find the `.hero__placeholder` rule and uncomment/replace:
```css
.hero__placeholder {
    background: url('../assets/images/your-hero-image.jpg') center/cover no-repeat;
}
```

**Story image** — Find the `.img-placeholder` inside `#story` and replace with:
```html
<img src="assets/images/your-story-photo.jpg" alt="Our olive groves">
```

**Oil product photo** — Find the `.oil__product-placeholder` section and replace the placeholder with:
```html
<img src="assets/images/your-product-photo.jpg" alt="Greencastle Premium Olive Oil" style="width:100%; border-radius:12px;">
```

**Gallery photos** — Each `.gallery__item .img-placeholder` can be replaced with:
```html
<img src="assets/images/your-photo.jpg" alt="Description" style="width:100%;height:100%;object-fit:cover;">
```

### 2. Adding a Video

Add your video file to `assets/videos/`, then replace the gallery video placeholder:
```html
<video controls style="width:100%;height:100%;object-fit:cover;">
    <source src="assets/videos/your-video.mp4" type="video/mp4">
</video>
```

### 3. Changing Colors

Open `css/styles.css` and edit the CSS variables at the top:

```css
:root {
    --color-primary: #2D5016;    /* Main green */
    --color-secondary: #5A7D3C;  /* Sage green */
    --color-gold: #C4A24E;       /* Gold accent */
    --color-cream: #F7F3E8;      /* Background */
    --color-dark: #1C1C1C;       /* Text color */
    --color-earth: #8B6F47;      /* Earth accent */
}
```

### 4. Changing Text Content

All text is in `index.html`. Look for the section you want to edit:

- **Hero**: Find `class="hero__title"`, `class="hero__desc"`
- **Our Story**: Find `id="story"` section
- **The Oil**: Find `id="oil"` section
- **Contact**: Find `id="contact"` section — update address, phone, email

### 5. Updating Social Media Links

In `index.html`, find the `contact__social` section and update the `href="#"` on each social link:

```html
<a href="https://instagram.com/your-profile" class="social-link" aria-label="Instagram">
```

Also update the links in the `footer__social` section.

### 6. Changing Fonts

In `index.html`, update the Google Fonts link in `<head>`. Then update the CSS variables:

```css
--font-serif: 'Playfair Display', Georgia, serif;
--font-sans: 'Inter', -apple-system, sans-serif;
```

### 7. Adding New Sections

Copy the pattern of an existing section:

```html
<section class="section" id="your-id">
    <div class="container">
        <div class="section__header fade-section">
            <span class="section__label">Label</span>
            <h2 class="section__title">Your <span class="text-gold">Title</span></h2>
            <div class="section__divider"></div>
        </div>
        <!-- Your content -->
    </div>
</section>
```

Add the matching `#your-id` link to the navigation.

## File Structure

```
Greencastle-Company/
├── index.html         # Main page (all sections)
├── css/
│   └── styles.css     # All styles with CSS variables
├── js/
│   └── scripts.js     # Animations, form, navigation
├── assets/
│   ├── images/        # Your photos go here
│   ├── videos/        # Your videos go here
│   └── icons/         # SVG icons
└── README.md          # This guide
```

## Features

- Responsive design (mobile, tablet, desktop)
- Custom button effects (gold shimmer on hover)
- Scroll-triggered fade-in animations
- Animated stat counters
- Smooth scroll navigation
- Mobile hamburger menu
- Contact form with validation
- Back-to-top button
- Nature-themed color palette
- Dark footer with social icons

## Browser Support

Chrome, Firefox, Safari, Edge — latest versions.