# Dynamic Image Gallery

A simple React gallery. Open it with **Go Live** in VS Code (Live Server). You do not need Node or `npm`.

## How to open the project

1. Install the **Live Server** extension in VS Code (by Ritwick Dey).
2. In VS Code choose **File → Open Folder** and select this `Dynamic-image-gallery` folder (not a parent folder).
3. Open `index.html`.
4. Click **Go Live** in the bottom-right corner.

The gallery should open in your browser at http://localhost:5500.

Do not double-click `index.html` to open it as a file. The browser blocks the React files that way. Always use Go Live.

## Live site (Vercel)

This repo is a static site (`index.html` + `src/`). Deploy it on Vercel from GitHub:

1. Open [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project**.
3. Import `philbertcatherine06/Dynamic-image-gallery`.
4. Leave the framework as **Other** (no build command, no `npm`).
5. Click **Deploy**.

Vercel will give a public `*.vercel.app` link. Later pushes to `main` update that link automatically.

## How the files fit together

- `src/data.js` — list of images (url, title, description)
- `src/App.jsx` — parent: uses `map()` and passes data as props
- `src/ImageCard.jsx` — child: shows one image card
- `src/App.css` — layout and styling
- `src/main.jsx` — starts the React app
- `index.html` — loads React from the internet, then loads our files

To add a new image, add another object to the array in `src/data.js`. You do not need to change the other files.
