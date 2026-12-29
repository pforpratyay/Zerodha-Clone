const mongoose= require('mongoose');
const Schema= mongoose.Schema;

const WatchListSchema= new Schema({
    product: String,
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
    isLoss: Boolean,
})

module.exports={WatchListSchema}