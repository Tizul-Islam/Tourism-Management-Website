const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
const client = new MongoClient(uri);

const getCountries = async (req, res) => {
  try {
    const database = client.db('explore_bangladesh');
    const countriesCollection = database.collection('countries');
    const countries = await countriesCollection.find().toArray();
    res.json(countries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch countries' });
  }
};

const getSpotsByCountry = async (req, res) => {
  try {
    const database = client.db('explore_bangladesh');
    const spotsCollection = database.collection('spots');
    const countryName = req.params.name;
    const spots = await spotsCollection.find({ country_Name: countryName }).toArray();
    res.json(spots);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch spots for this country' });
  }
};

module.exports = { getCountries, getSpotsByCountry };
