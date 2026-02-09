const mongoose =  require('mongoose');


const UserSchema =  new mongoose.Schema({
    name: String,
    email: {
        type: String,
        unique : [true,"with this email user account already exits"]
    },
    password:String

})


const userModel  =  mongoose.model("user",UserSchema);

module.exports =  userModel;