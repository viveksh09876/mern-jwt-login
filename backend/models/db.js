const mongoose = require('mongoose');
const mongo_url = process.env.MONGO_URL;

mongoose.connect(mongo_url)
    .then(() => {
        console.log("Connected to mongoDB successfully");
    }).catch((err) => {
        console.log("Error connecting to mongoDB", err);
    });