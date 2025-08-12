const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ApplicationSchema = new Schema({
  jobId:{type:Schema.Types.ObjectId, ref:'Job', required:true},
  userId:{type:Schema.Types.ObjectId, ref:'User'},
  name:{type:String, required:true},
  email:{type:String, required:true},
  phone:{type:String},
  cover:{type:String},
  resumeUrl:{type:String},
  resumeKey:{type:String}
},{ timestamps: true });
module.exports = mongoose.model('Application', ApplicationSchema);
