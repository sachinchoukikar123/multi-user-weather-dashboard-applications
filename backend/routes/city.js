const express = require("express");
const router = express.Router();

const axios = require("axios");
const City = require("../models/City");
const auth = require("../middleware/auth");

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;


// GET ALL CITIES
router.get("/", auth, async (req, res) => {
  try {
    const cities = await City.find({ userId: req.user.id });
    res.json(cities);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/", auth, async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({ message: "City required" });
    }

    let temp = 0;
    let condition = "Unknown";

    try {
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: city,
            appid: WEATHER_API_KEY,
            units: "metric",
          },
        }
      );

      temp = response.data.main.temp;
      condition = response.data.weather[0].main;

    } catch (apiErr) {
      console.log("Weather API Error:", apiErr.response?.data || apiErr.message);
    }

    const newCity = new City({
      userId: req.user.id,
      city,
      temp,
      condition,
      favorite: false,
    });

    await newCity.save();

    res.status(201).json(newCity);

  } catch (err) {
    console.log("ADD CITY ERROR:", err.message);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// TOGGLE FAVORITE
router.patch("/:id", auth, async (req, res) => {
  try {
    const city = await City.findById(req.params.id);

    if (!city) {
      return res.status(404).json({ message: "City not found" });
    }

    city.favorite = !city.favorite;
    await city.save();

    res.json(city);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});


// DELETE CITY
router.delete("/:id", auth, async (req, res) => {
  try {
    await City.findByIdAndDelete(req.params.id);
    res.json({ message: "City deleted successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;