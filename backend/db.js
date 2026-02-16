const mongoose = require('mongoose');
const mongoURI = process.env.mongoURI;
const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log('MongoDB connected');


        const db = mongoose.connection.db;
        if (!db) {
            console.log('mongoose.connection.db is not available');
            return;
        }

        // list collections to verify the collection exists and permissions
        const collections = await db.listCollections().toArray();


        // fetch all documents from `food_items` using async/await
        const fetched_data = db.collection('food_items');
        try {
            const data = await fetched_data.find().toArray();
            // global.food_items=data;
            const catData = await db.collection('foodCategory').find().toArray();
            global.food_items = data;
            global.foodCategory = catData;
        } catch (fetchErr) {
            console.log('Error fetching documents from food_items:', fetchErr);
        }
    } catch (err) {
        console.log('MongoDB connection error:', err);
    }
}
module.exports = mongoDB;