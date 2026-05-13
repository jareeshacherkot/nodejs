const userModel = require("../Model/user.js");
const usemodel = require("../Model/user.js");
const argon2 = require("argon2");
const jwt = require("jsonwebtoken");

const JWT_SECRECT = "secret123";

// const SECRET_KEY = "jaressha123"
// console.log("keyy",SECRET_KEY);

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
      age,
    });

    res.json({ data: userDetails, message: "successfully updated" });
  } catch (error) {
    res.status(500).json("register failed.......");
  }
};

const login = async (req, res) => {
  const { Email, Password } = req.body;

  var user = await userModel.findOne({ Email });
  console.log("userrrrr : ", user);

  if (!user) {
    return res.status(400).json({ message: "invalid" });
  }

  const valid = await argon2.verify(user.Password, Password);
  console.log("userPasswordcorrect? : ", valid);

  if (!valid) {
    return res.status(400).json({ message: "INvalid" });
  }

  const token = jwt.sign(
    { userId: user._id, Email, Password },
    // process.env.JWT_SECRECT,
    JWT_SECRECT,
    { expiresIn: "2d" },
  );
  res.json({ token: token, userid: user._id });
};

const getUser = async (req, res) => {
  console.log("jdsahkfjajsfd");
  try {
    console.log("something working");
    console.log(req);
    const fetchUser = await userModel.find();
    res.json(fetchUser);
  } catch (e) {
    res.json("currently some error ", e);
  }
};
const getUserbyid = async (req, res) => {
  const userid = await userModel.findById(req.params.id);
  res.json(userid);
};
const deleteuserbyid = async (req, res) => {
  const userdelete = await userModel.findByIdAndDelete(req.params.id);
  res.json({ data: userdelete, message: "suuccessfully deleted..." });
};

const edituserbyid = async (req, res) => {
  try {
    const { Name, email, Password, place, age } = req.body;
    const userId = req.params.id;
    const edittt = await userModel.findByIdAndUpdate(userId, {
      Name,
      email,
      Password,
      place,
      age,
    });
    res.json({ data: edittt, message: "settttt" });
  } catch (error) {
    console.log("edit error:", error);
  }
};

const uploadProfilePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await userModel
      .findByIdAndUpdate(
        req.user.userId,
        { profilephoto: `/uploads/profiles/${req.file.filename}` },
        { new: true },
      )
      .select("-password");

    console.log("this is a userrr : ", user);

    res.json({
      message: "Profile photo uploaded successfully",
      user,
    });
  } catch (error) {
    4;
    console.error("Upload error:", error);
    res.status(500).json({ message: "Failed to upload profile photo" });
  }
};

module.exports = {
  createUser,
  getUser,
  getUserbyid,
  deleteuserbyid,
  edituserbyid,
  login,
  uploadProfilePhoto,
};
