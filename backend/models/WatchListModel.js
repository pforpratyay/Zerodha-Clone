const {model}=require('mongoose');
const {WatchListSchema}=require('../scehema/WatchListSchema');

const WatchListSchema=model('positions',WatchListSchema);

module.exports={WatchListModel};