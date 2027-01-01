const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { nanoid } = require("nanoid");
require("dotenv").config();

const Url = require("./models/Url");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static("public"));

// Create shortened URL
app.post("/api/shorten", async (req, res) => {
    try {
        const { originalUrl, customCode } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: "Please enter a URL"
            });
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(originalUrl);
        } catch {
            return res.status(400).json({
                message: "Invalid URL"
            });
        }

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

        const shortCode = customCode || nanoid(7);

        if (!/^[a-zA-Z0-9_-]{3,20}$/.test(shortCode)) {
            return res.status(400).json({
                message: "Custom code must be 3-20 letters, numbers, hyphens or underscores"
            });
        }

        const existing = await Url.findOne({ shortCode });

        if (existing) {
            return res.status(409).json({
                message: "This short code is already taken"
            });
        }

        const newUrl = await Url.create({
            originalUrl,
            shortCode
        });

        res.status(201).json({
            message: "URL shortened successfully",
            shortUrl: `${req.protocol}://${req.get("host")}/${shortCode}`,
            data: newUrl
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// Get all shortened URLs
app.get("/api/urls", async (req, res) => {
    try {
        const urls = await Url.find().sort({ createdAt: -1 });
        res.json(urls);
    } catch (error) {
        res.status(500).json({
            message: "Could not fetch URLs"
        });
    }
});

// Redirect and count clicks
app.get("/:shortCode", async (req, res) => {
    try {
        const url = await Url.findOne({
            shortCode: req.params.shortCode
        });

        if (!url) {
            return res.status(404).send("Short URL not found");
        }

        url.clicks += 1;
        await url.save();

        res.redirect(url.originalUrl);

    } catch (error) {
        res.status(500).send("Server error");
    }
});

// Start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });