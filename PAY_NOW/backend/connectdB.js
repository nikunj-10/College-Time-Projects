const mongoose = require('mongoose');
const connectionSrt = process.env.MONGODB_URI; // set this before starting the server

async function connectDb() {
    await mongoose.connect(connectionSrt);
    console.log("mongodB is connected....");
}

connectDb();

module.exports = { connectDb };