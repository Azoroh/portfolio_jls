# Single-Page Portfolio Website

This is a clean, responsive, single-page portfolio website built with only HTML, CSS, and vanilla JavaScript. It's designed to be lightweight, fast, and easily customizable.

## Features

- **No Frameworks**: Built with pure HTML, CSS, and JavaScript. No dependencies.
- **Responsive Design**: Looks great on mobile, tablet, and desktop devices.
- **Loading Screen**: A full-page preloader that waits for all images to be ready before revealing the content.
- **Scroll Animations**: Subtle fade-in animations for sections as you scroll, powered by the `IntersectionObserver` API for performance.
- **Accessibility**: Mindful of semantic HTML, ARIA roles, keyboard navigation, and `prefers-reduced-motion`.
- **Theming**: Easily customizable colors via CSS variables. A dark mode toggle can be implemented with minimal effort.
- **Client-Side Validation**: Simple and effective validation for the contact form.

## How to Use

1.  **Download/Clone**: Get the files onto your local machine.
2.  **Open `index.html`**: Simply open the `index.html` file in your web browser. That's it!

## Customization

### 1. Content

-   **Text**: Open `index.html` and edit the text directly. Change the name, tagline, bio, project descriptions, etc.
-   **Images**:
    -   Replace `assets/profile.jpg` with your own profile picture.
    -   Replace the placeholder project images in the "Projects" section. Make sure to update the `src` attributes in the `<img>` tags.

### 2. Styling (Colors & Fonts)

-   **Colors**: Open `styles.css`. The colors are defined in the `:root` block at the top. You can change these CSS variables to match your personal brand.

    ```css
    :root {
        --primary-color: #3498db;
        --background-color: #ecf0f1;
        --text-color: #34495e;
        /* ... and so on */
    }
    ```

-   **Fonts**: The site uses a system font stack for performance. To use a custom font (e.g., from Google Fonts), you would:
    1.  Import the font at the top of `styles.css`.
    2.  Update the `font-family` property for the `body` selector.

### 3. Projects

The project cards are not yet in the `index.html`. You can add them like this inside the `.project-grid` div:

```html
<article class="project-card reveal">
    <img src="assets/project1.jpg" alt="Description of Project 1">
    <h3>Project Title 1</h3>
    <p>A short description of the project.</p>
    <div class="tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>JS</span>
    </div>
</article>
```

## Running Locally

No server is needed. Just open `index.html` directly in a modern web browser like Chrome, Firefox, or Safari.
