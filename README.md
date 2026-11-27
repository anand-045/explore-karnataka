# Explore Karnataka

A premium, responsive tourism discovery website built with HTML, CSS and vanilla JavaScript. Created as CodeNova Cloud Computing Internship — Project 1.

## Features
- Responsive editorial-style travel website
- Twelve destination cards with short historical and cultural descriptions
- Search and category filters
- Destination detail dialog
- Google Maps search links for each destination (no Maps API key required)
- Karnataka district map displayed beside the homepage hero headline
- No backend or database required

## Technology
HTML5, CSS3, vanilla JavaScript, Google Maps URLs, Azure Static Web Apps.

## Run locally
Open this folder in Visual Studio Code and launch `index.html` using Live Server, or open the file directly in a browser.

## Project structure
```text
Explore-Karnataka/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    └── karnataka-district-map.png
```

## Azure Static Web Apps deployment
For a plain HTML/CSS/JavaScript project:
- Build preset: Custom
- App location: `/`
- API location: leave blank
- Output location: leave blank

Connect the GitHub repository to Azure Static Web Apps and use the generated GitHub Actions workflow.

## Map source and accuracy note
The district map image was supplied by the project owner and is displayed as a reference image in the homepage hero. Its district names and boundaries may reflect an older administrative map; do not treat it as a current official district-boundary dataset. The supplied Pinterest image URL returned HTTP 403 when checked, so the provided uploaded image is included locally in this project.

## Image notes
Other destination photographs currently use remote Unsplash image URLs as visual placeholders. Replace them with images you have permission to publish and include credits where required.
