const express=require("express");
const router=express.Router()
const  {createUser, getUser, getUserbyid, deleteuserbyid, edituserbyid, login} = require("../Controler/usercontroler");
const { verifyToken } = require("./Middilewere/authverify");


router.post('/reg',createUser)
router.get('/getUser',verifyToken,getUser)
router.get('/getuser/:id',getUserbyid)
router.delete('/delete/:id',deleteuserbyid)
router.put('/edit/:id',edituserbyid)
router.post('/login',login)


module.exports = router;