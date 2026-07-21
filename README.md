# NovaCart – E-Commerce Product Catalog

## Overview
NovaCart is a professional, responsive e-commerce catalog application built as a full-stack-style frontend capstone project. It demonstrates modern web development practices including modular JavaScript, client-side routing, responsive UI, local storage persistence, accessibility, and deployment preparation.

## Features
- Responsive navigation and hero section
- Dynamic product catalog with search, filtering, and sorting
- Product detail view
- Shopping cart with quantity controls and persistence via localStorage
- Accessibility-conscious markup and keyboard-friendly interactions
- Modern deployment-ready structure

## Folder Structure
```text
project/
│── index.html
│── css/
│     ├── style.css
│     ├── responsive.css
│── js/
│     ├── app.js
│     ├── router.js
│     ├── api.js
│     ├── products.js
│     ├── cart.js
│     ├── utils.js
│── assets/
│     ├── images/
│     ├── icons/
│── pages/
│     ├── home.html
│     ├── products.html
│     ├── product-details.html
│     ├── cart.html
│     ├── about.html
│     ├── contact.html
│── README.md
```

## Technologies Used
- HTML5
- CSS3
- JavaScript ES6+
- Local Storage
- Fetch API
- History API

## Running Locally
1. Open the project folder in a browser directly, or use a simple local server.
2. If you prefer a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000

## Deployment
### Vercel
1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Set the project root to the repository folder.
4. Publish.

### Netlify
1. Create a new site from Git.
2. Choose the project repository.
3. Publish the site from the root directory.

### Render
1. Create a new Static Site on Render.
2. Connect the GitHub repository.
3. Set the publish directory to the project root.

## Future Enhancements
- Backend API integration
- User authentication and checkout flow
- Wishlist persistence and order history
- CMS-driven product data
- Advanced analytics and recommendation engine

## License
This project is for educational and portfolio purposes.
