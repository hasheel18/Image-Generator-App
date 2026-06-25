# 📸 PicSearch - Image Search Engine

PicSearch is a responsive image search web app built with **HTML, CSS and JavaScript**.  
It uses the **Unsplash API** to search and display high-quality images based on the user's keyword.

## 🌐 Live Demo
👉 [View PicSearch Live](https://stupendous-dusk-596d3e.netlify.app/)

## Features
- Search for any image by keyword
- Displays results in a responsive grid layout
- Loads more images with the **Show More** button
- Shows a message when no images are found
- Handles invalid input and API errors gracefully
- Attractive modern UI with hover effects and animations

## Technologies Used
- HTML
- CSS
- JavaScript
- Unsplash API

## How It Works
1. User enters a search term.
2. The app sends a request to the Unsplash API.
3. Images related to the keyword are fetched.
4. Results are displayed on the page.
5. Clicking **Show More** loads the next set of images.

## Project Structure
```bash
picsearch/
│── index.html
│── style.css
│── script.js
└── README.md
```

## Setup
1. Clone the repository.
2. Open the project folder in VS Code or your preferred editor.
3. Add your Unsplash API access key in `script.js`.
4. Open `index.html` in a browser.

## Notes
- You need an Unsplash API access key for the app to work.
- Keep the access key safe and replace it with your own if needed.
- The search results appear instantly without page reload.
