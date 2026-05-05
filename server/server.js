const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("NextFood backend is running");
});

app.post("/api/search", (req, res) => {
  const { dish, city } = req.body;

  if (!dish || !city) {
    return res.status(400).json({
      error: "Dish and city are required",
    });
  }

  const mockResults = [
    {
      id: 1,
      restaurantName: "Bella Trattoria",
      city,
      rating: 4.6,
      reviewCount: 1240,
      address: "123 Market St, San Francisco, CA",
      dishMatchScore: 92,
      sentimentScore: 88,
      finalScore: 90,
      aiReason: `Recommended because reviews mention ${dish}, tomato sauce, fresh pasta, and Italian flavors positively.`,
      googleMapsUrl: "https://maps.google.com",
    },
    {
      id: 2,
      restaurantName: "North Beach Pasta House",
      city,
      rating: 4.4,
      reviewCount: 980,
      address: "456 Columbus Ave, San Francisco, CA",
      dishMatchScore: 85,
      sentimentScore: 82,
      finalScore: 84,
      aiReason:
        "Good match because customers often mention pasta dishes, sauce quality, and portion size.",
      googleMapsUrl: "https://maps.google.com",
    },
  ];

  res.json({
    dish,
    city,
    results: mockResults,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});