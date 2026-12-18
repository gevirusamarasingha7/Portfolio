# GS. — Geviru Samarasinghe Portfolio

A single-page portfolio built with HTML, CSS, and vanilla JavaScript. No framework, build tools, API key, or internet connection is required for the current version.

## Open the website

1. Extract the project ZIP to a folder.
2. Open `index.html` in Chrome, Edge, or Firefox. Keep the other files and folders beside it.
3. For editing, open the entire `GS-Portfolio` folder in VS Code. You may optionally use a local web server (for example `python -m http.server 8000`) and open `http://localhost:8000`.

## Project structure

- `index.html`: section structure, text, navigation and accessibility.
- `style.css`: responsive layout, dark cyan theme, glow, transitions and animations.
- `script.js`: scroll reveals, navigation, neural signals, project filtering, hover tilt, certificate carousel, contact sphere and dialogs.
- `neural-background.js`: cursor-following neural network, overlapping synthetic pulses, and the portrait protection mask.
- `data.js`: your editable skills, project details, certificates, CV and contact URLs.
- `icons.js`: local lightweight icon definitions.
- `assets/`: homepage portrait artwork, approved brain artwork and technology-logo strips.
- `licenses/`: license for the bundled Lucide icons.

## Add your details

Open `data.js`. Replace placeholder project entries with your real projects. Provide a title, category, description, technologies, screenshot path, GitHub URL and optional demo URL; set `placeholder: false`. Put project images in `assets/`.

For certificates, provide the real title and issuer; put the certificate image or PDF in `assets/`. Set `image` to a preview image if available, `file` to the original download, and `placeholder: false`. Do not publish credentials you do not possess.

Set `cv` to a local PDF path, and update `contacts` with your actual GitHub, LinkedIn and `mailto:` email links. Your GitHub and LinkedIn links are already configured. The CV, email address, remaining projects and certificates are still awaiting your content.

## Design and animations

The homepage uses a text-free version of the approved color portrait composition, with real HTML headings and navigation. The Skills section preserves the approved detailed brain artwork and animates it with a perspective tilt, double heartbeat glow, particle assembly, sequential skill reveal and moving neural signals. The brain uses the approved embossed blend and is not a true 360-degree model, because the approved artwork is a single image. The background responds to the cursor and clicks, with the moving effects masked away from the portrait. The projects use perspective tilt, scanning reveals and category filters. Certificates use a holographic 3D-perspective carousel. The contact portal has a real rotating 3D-projected particle sphere. The website honors the system reduced-motion preference.

## Publishing later

Once your content is complete, you can put all files in the root of a GitHub repository and enable GitHub Pages. The site uses relative paths so it works under a repository subpath. This export matches the latest deployed portfolio source. You can publish your own copy, for example with GitHub Pages.

## Validation

The JavaScript files were syntax-checked and package references verified. The latest portrait protection effect was tested in a desktop browser, and the neural animation was stress-tested with repeated clicks. Please check appearance and performance on your own desktop and phone before publishing.
