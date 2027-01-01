# Portfolio guide

## Files

- `index.html` contains the page sections and contact information.
- `css/style.css` controls layouts, color, backgrounds and animation.
- `js/script.js` builds project cards and the certificate showcase.
- `assets/projects/` holds project artwork and photographs.

## Projects

The `projects` array in `js/script.js` holds titles, descriptions, tags and links.
The matching `projectArtwork` array supplies each image, color and SVG symbol.
Keep both arrays in the same order. Set `custom: true` for supplied artwork to show it without cropping.

## Learning showcase

The `certificates` array contains each certificate title, image and issuer.
The showcase displays one certificate at a time. Select an entry or use Previous and Next.
Open the preview for zoom controls.

## Background and motion

CSS section 11 layers IoT, coding and network photographs with a custom SVG trace overlay.
The scene layers live inside `photo-backdrop` in `index.html`.
The scroll handler updates parallax and the progress bar. Pointer movement lights sections and tilts cards.
Reduced-motion preferences disable decorative movement.

## Assets

The Career Advisor, Medical Hub and Expense Tracker artwork was supplied for this portfolio.
The résumé is linked as `assets/Appala-Kushwanth-Sai-Kumar-Resume.pdf`.
Photograph credits and license links appear below the project section and beneath the internship photos.
