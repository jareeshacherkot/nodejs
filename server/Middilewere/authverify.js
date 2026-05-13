
const jwt = require("jsonwebtoken");
const JWT_SECRECT = "secret123";

const verifyToken = (req, res, next) => {
  console.log("is starting")
  const authHeader = req.headers.authorization; //bearer token
  console.log(authHeader)
  console.log(req.headers)

  // console.log("authHeder ::: ",authHeader);

  if (!authHeader) {
    return res.status(403).json({ message: "token requied" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRECT);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "invalid" });
  }
};


    
 
module.exports = { verifyToken };
