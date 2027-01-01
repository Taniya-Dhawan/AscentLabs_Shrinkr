# Shrinkr — URL Shortener

Shrinkr is a simple and modern URL shortener built using Node.js, Express.js and MongoDB. It converts long URLs into short, shareable links and tracks the number of clicks on each link.

## Live Demo

**Live Website:** https://shrinkr-k92b.onrender.com/

**GitHub Repository:** https://github.com/Taniya-Dhawan/AscentLabs_Shrinkr

## Features

- Shorten long URLs instantly.
- Generate unique short codes automatically.
- Create custom short codes.
- Redirect short links to their original URLs.
- Track clicks on shortened URLs.
- View all shortened links in one dashboard.
- Display total links and total clicks.
- Store URL information using MongoDB.
- Responsive and user-friendly interface.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Nano ID

## Project Structure

```text
Shrinkr/
├── models/
│   └── Url.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── screenshots/
│   ├── shrinkr-homepage.png
│   ├── shrinkr-dashboard.png
│   └── shrinkr-result.png
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Screenshots

### Homepage
![Shrinkr Homepage](screenshots/shrinkr-homepage.png)

### Dashboard and Click Tracking
![Shrinkr Dashboard](screenshots/shrinkr-dashboard.png)

### Shortened URL Result
![Shrinkr Result](screenshots/shrinkr-result.png)



## How to Run Locally

1. Clone this repository:

   git clone https://github.com/Taniya-Dhawan/AscentLabs_Shrinkr.git

2. Open the project folder:

   cd AscentLabs_Shrinkr

3. Install dependencies:

   npm install

4. Create a .env file in the root folder:

   PORT=5000
   MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

5. Start the application:

   npm start

6. Open your browser:

   http://localhost:5000

## Database

MongoDB Atlas is used to store original URLs, short codes, click counts and creation dates.

## Deployment

The application is deployed using Render, with MongoDB Atlas as the database.

## Author

**Taniya Dhawan**

**Project:** Ascent Labs Internship — Shrinkr
