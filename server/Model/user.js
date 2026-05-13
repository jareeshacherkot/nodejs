
const mongoose=require("mongoose");


const schemass=mongoose.Schema({
    Name:{type:String},
    Email:{type:String},
    Password:{type:String},
    place:{type:String},
    age:{type:String},
    profilephoto:{type:String}

})

const usemodel=mongoose.model("user",schemass)


module.exports=usemodel;