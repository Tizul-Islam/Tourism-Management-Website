const express = require('express');
const router = express.Router();
const {
  getSpots,
  getSpotById,
  getSpotsByEmail,
  getSpotsByCountry,
  createSpot,
  updateSpot,
  deleteSpot,
} = require('../controllers/spotController');

router.route('/').get(getSpots).post(createSpot);
router.route('/my-list/:email').get(getSpotsByEmail);
router.route('/country/:country_name').get(getSpotsByCountry);
router.route('/:id').get(getSpotById).put(updateSpot).delete(deleteSpot);

module.exports = router;
