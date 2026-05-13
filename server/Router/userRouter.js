const express=require("express");
const router=express.Router()
const  {createUser, getUser, getUserbyid, deleteuserbyid, edituserbyid, login, uploadprofilephoto, uploadProfilePhoto} = require("../Controler/usercontroler");
const { verifyToken } = require("../Middilewere/authverify");
const upload = require("../Mongodb/multer");


router.post('/reg',createUser)
router.get('/getUser',getUser)
router.get('/getuser/:id',getUserbyid)
router.delete('/delete/:id',deleteuserbyid)
router.put('/edit/:id',verifyToken,edituserbyid)
router.post('/login',login)
router.post('/uploadprofilephoto',verifyToken, upload.single("profilephoto"),  uploadProfilePhoto)


module.exports = router;