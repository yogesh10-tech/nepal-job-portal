const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const JobSchema = new Schema({
  title:{type:String, required:true},
  company:{type:String, required:true},
  location:{type:String, required:true}, // Kathmandu or Pokhara
  description:{type:String},
  deadline:{type:Date},
  contact:{type:String},
  postedBy:{type:Schema.Types.ObjectId, ref:'User'}
},{ timestamps: true });
module.exports = mongoose.model('Job', JobSchema);
