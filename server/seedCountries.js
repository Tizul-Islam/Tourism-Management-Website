const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
const client = new MongoClient(uri);

const seedCountries = async () => {
  try {
    await client.connect();
    const database = client.db('explore_bangladesh');
    const countriesCollection = database.collection('countries');

    // Clear existing
    await countriesCollection.deleteMany({});

    const divisions = [
      {
        country_Name: "Dhaka",
        image: "https://images.unsplash.com/photo-1608928352885-3532c253b27b?q=80&w=800",
        short_description: "The capital city, heart of history and modern life."
      },
      {
        country_Name: "Chittagong",
        image: "https://images.unsplash.com/photo-1621508216398-a28a1c97a599?q=80&w=800",
        short_description: "Home to the longest sea beach and lush hill tracts."
      },
      {
        country_Name: "Sylhet",
        image: "https://images.unsplash.com/photo-1587222318667-31212ce2828d?q=80&w=800",
        short_description: "Land of tea gardens, clear rivers, and rolling hills."
      },
      {
        country_Name: "Khulna",
        image: "https://images.unsplash.com/photo-1596788062970-137a8930c239?q=80&w=800",
        short_description: "Gateway to the Sundarbans mangrove forest."
      },
      {
        country_Name: "Rajshahi",
        image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800",
        short_description: "The silk city, famous for mangoes and heritage."
      },
      {
        country_Name: "Barisal",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800",
        short_description: "The Venice of the East, surrounded by rivers."
      }
    ];

    const result = await countriesCollection.insertMany(divisions);
    console.log(`${result.insertedCount} countries/divisions inserted!`);
  } finally {
    await client.close();
  }
};

seedCountries().catch(console.dir);
