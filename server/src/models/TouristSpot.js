const mongoose = require('mongoose');

const touristSpotSchema = mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
    },
    tourists_spot_name: {
      type: String,
      required: true,
    },
    country_Name: {
      type: String,
      default: 'Bangladesh',
    },
    location: {
      type: String,
      required: true,
    },
    short_description: {
      type: String,
      required: true,
    },
    average_cost: {
      type: Number,
      required: true,
    },
    seasonality: {
      type: String,
      required: true,
    },
    travel_time: {
      type: String,
      required: true,
    },
    totalVisitorsPerYear: {
      type: Number,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const TouristSpot = mongoose.model('TouristSpot', touristSpotSchema);
module.exports = TouristSpot;
