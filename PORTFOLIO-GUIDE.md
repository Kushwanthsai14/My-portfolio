# Understanding the portfolio

## The three main files

- `index.html` contains the page content and sections, including your name and introduction.
- `css/style.css` controls colors, layout, spacing and visual effects.
- `js/script.js` creates project and certificate cards and handles the interactive effects.

Open `index.html` in a browser to preview changes. Refresh after saving.

## Change the colors

At the top of `css/style.css`, edit the values inside `:root`.

```css
--bg: #080f16;
--accent: #bbfa72;
--cyan: #64e6cf;
```

These are CSS variables. Other rules use them through `var(--accent)` and similar expressions.

## Add or edit a project

Find the `projects` array at the top of `js/script.js`. Each object represents one card.

```js
{
  title: "My Project",
  description: "A short explanation of what it does.",
  tags: ["Python", "Flask"],
  url: "https://github.com/your-name/your-project"
}
```

Keep commas between objects. Add `featured: true` to give a card the wider layout. The card itself is an HTML link, so its entire surface opens the URL. Keyboard users can focus it with Tab and open it with Enter.

## Understand the effects

- CSS sections 2 and 3 style the navigation and portrait. The `spin`, `float` and `pulse` keyframes define their animations.
- CSS section 4 styles the shared cards. Section 5 controls project cards.
- CSS section 7 styles the cursor, hover lighting, scroll progress and entrance animations.
- In JavaScript, `IntersectionObserver` detects when a section enters the screen. The reveal code adds a `visible` class.
- The scroll code calculates how far down the page you are and updates the progress bar.
- The pointer code updates CSS variables for the card lighting and tilt. It also moves the glow and creates short-lived sparks.
- Section 8 of the CSS adapts the layout for smaller screens and respects reduced-motion preferences.

Try changing one value at a time, saving, and refreshing the browser to see its effect.
