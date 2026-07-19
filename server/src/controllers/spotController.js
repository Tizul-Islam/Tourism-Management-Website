const TouristSpot = require('../models/TouristSpot');

// @desc    Get all tourist spots
// @route   GET /api/spots
// @access  Public
const getSpots = async (req, res) => {
  try {
    const { sort } = req.query;
    let sortOptions = {};

    if (sort === 'asc') {
      sortOptions.average_cost = 1;
    } else if (sort === 'desc') {
      sortOptions.average_cost = -1;
    }

    const spots = await TouristSpot.find({}).sort(sortOptions);
    res.status(200).json(spots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single tourist spot by ID
// @route   GET /api/spots/:id
// @access  Public
const getSpotById = async (req, res) => {
  try {
    const spot = await TouristSpot.findById(req.params.id);
    if (spot) {
      res.status(200).json(spot);
    } else {
      res.status(404).json({ message: 'Spot not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get tourist spots by user email
// @route   GET /api/spots/my-list/:email
// @access  Public (Will be Private later with JWT)
const getSpotsByEmail = async (req, res) => {
  try {
    const spots = await TouristSpot.find({ userEmail: req.params.email });
    res.status(200).json(spots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a tourist spot
// @route   POST /api/spots
// @access  Public (Will be Private later with JWT)
const createSpot = async (req, res) => {
  try {
    const spot = new TouristSpot(req.body);
    const createdSpot = await spot.save();
    res.status(201).json(createdSpot);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a tourist spot
// @route   PUT /api/spots/:id
// @access  Public (Will be Private later with JWT)
const updateSpot = async (req, res) => {
  try {
    const spot = await TouristSpot.findById(req.params.id);

    if (spot) {
      Object.assign(spot, req.body);
      const updatedSpot = await spot.save();
      res.status(200).json(updatedSpot);
    } else {
      res.status(404).json({ message: 'Spot not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a tourist spot
// @route   DELETE /api/spots/:id
// @access  Public (Will be Private later with JWT)
const deleteSpot = async (req, res) => {
  try {
    const spot = await TouristSpot.findByIdAndDelete(req.params.id);

    if (spot) {
      res.status(200).json({ message: 'Spot removed' });
    } else {
      res.status(404).json({ message: 'Spot not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get tourist spots by country name
// @route   GET /api/spots/country/:country_name
// @access  Public
const getSpotsByCountry = async (req, res) => {
  try {
    const spots = await TouristSpot.find({ country_Name: req.params.country_name });
    res.status(200).json(spots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSpots,
  getSpotById,
  getSpotsByEmail,
  getSpotsByCountry,
  createSpot,
  updateSpot,
  deleteSpot,
};
