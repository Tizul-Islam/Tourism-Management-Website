const express = require('express');
const router = express.Router();
const { getCountries, getSpotsByCountry } = require('../controllers/countryController');

router.get('/', getCountries);
router.get('/:name/spots', getSpotsByCountry);

module.exports = router;
