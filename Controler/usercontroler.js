const { json } = require("express");
const userModel = require("../Model/user.js");
const usemodel = require("../Model/user.js");
const argon2 = require("argon2");
const jwt =require("jsonwebtoken");


const SECRET_KEY = "jaressha123"
console.log("keyy",SECRET_KEY);



const createUser = async (req, res) => {

  try {
    const { Name, Email, Password, place, age } = req.body;

    const userExist = await userModel.findOne({ Email });
    if (userExist) {
      return res.status(400).json({ message: "user already exist...." });
    }

    const hashedPassword = await argon2.hash(Password);

    const userDetails = await userModel.create({
      Name,
      Email,
      Password: hashedPassword,
      place,
      age
    });

    res.json({ data: userDetails, message: "successfully updated" });


  } catch (error) {
    res.status(500).json("register failed.......")
  }
};




const login = async (req,res) => {
  const {Email,Password} = req.body

  var user =  await userModel.findOne({Email})
  if(!user){
    return res.status(400).json({message:"invalid"});
  }

  const valid=await argon2.verify(user.Password,Password);
  if(!valid){
    return res.status(400).json({message:"valid"});
  }

  const token=jwt.sign(
    {userId:user.Name,Email,Password},
    SECRET_KEY,
    {expiresIn:"2h"}
  );
  res.json({token});

} 








const getUser = async (req, res) => {
  console.log("jdsahkfjajsfd")
  try{
 console.log("something working")
  console.log(req)
  const fetchUser = await userModel.find();
  res.json(fetchUser);
  }catch(e){
res.json("currently some error ",e)
  }
 
};
const getUserbyid = async (req, res) => {
  const userid = await userModel.findById(req.params.id);
  res.json(userid);
};
const deleteuserbyid = async (req, res) => {
  const userdelete = await userModel.findByIdAndUpdate(req.params.id);
  res.json(userdelete);
};
const edituserbyid = async (req, res) => {
  try {
    const { Name, email, Password, place,age } = req.body;
    const userId = req.params.id;
    const edittt = await userModel.findByIdAndUpdate(userId, {
      Name,
      email,
      Password,
      place,
      age
    });
    res.json({ data: edittt, message: "settttt" });
  } catch (error) {
    console.log("edit error:", error);
  }
};

module.exports = {
  createUser,
  getUser,
  getUserbyid,
  deleteuserbyid,
  edituserbyid,
  login,
};
