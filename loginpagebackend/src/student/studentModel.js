var mongoose = require('mongoose');
var Schema = mongoose.Schema;
 
// var studentSchema = new Schema({
 
//     firstname: {
//         type: String,
//         required: true
//     },
//     lastname: {
//         type: String,
//         required: true
//     },
//     email: {
//         type: String,
//         required: true
//     },
//     password: {
//         type: String,
//         required: true
//     }
 
// });

var studentSchema = new Schema({
    user_id: {
        type: Number,
        description: "auto-generated user id"
    },
    firstname: {
        type: String,
        required: true
    },
    lastname:{
      type: String,
      required: true
    },
      email: {
        type: String,
        required: true
    },
      password: {
        type: String,
        required: true
    },
      
 
});
 
module.exports = mongoose.model('student', studentSchema);