import express from "express";
import shortid from "shortid";
import Url from "../models/Url.js";

const router = express.Router();

// POST /shorten → Generate short URL
router.post("/shorten", async (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({ error: "Please provide a URL to shorten." });
  }

  const shortCode = shortid.generate();
  const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

  try {
    const newUrl = await Url.create({ longUrl, shortCode, shortUrl });
    return res.json({ message: "Short URL created successfully!", data: newUrl });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
});

// GET /:shortCode → Redirect to original URL
router.get("/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).json({ error: "URL not found" });

    url.clicks++;
    await url.save();
    return res.redirect(url.longUrl);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;
