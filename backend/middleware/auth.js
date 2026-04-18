import jwt from "jsonwebtoken";

export const verifyToken = (req,res,next)=>{

try{

const authHeader = req.headers.authorization;

if(!authHeader){

return res.status(401).json("Access denied");

}

// Remove "Bearer "
const token = authHeader.split(" ")[1];

if(!token){

return res.status(401).json("No token");

}

const verified = jwt.verify(
token,
"secretkey123"
);

req.user = verified;

next();

}catch(err){

res.status(400).json("Invalid token");

}

};