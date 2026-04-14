const jwt=require("jsonwebtoken");
const SECRET_KEY = "jaressha123"

const verifyToken=(req,res,next)=>{
    const authHeader=req.headers.authorization;



    if(!authHeader){
        return res.status(403).json({message:"token requied"});
    }

    const token = authHeader.split(" ")[1];


     try{
        const decoded=jwt.verify(token,SECRET_KEY);
        req.user=decoded;
        next();
     }catch(error){
        res.status(401).json({message:"invalid"});
     }
     };

     module.exports={verifyToken}

     