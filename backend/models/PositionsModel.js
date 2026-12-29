const {model}=require('mongoose');
const {PositionsSchema}=require('../scehema/PositionsSchema');

const PositionsModel=model('positions',PositionsSchema);

module.exports={PositionsModel};