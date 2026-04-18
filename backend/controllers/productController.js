const Product =
require('../models/product');

exports.addProduct =
async(req,res)=>{

try{

const {
title,
description,
price
} = req.body;

const product =
await Product.create({

title,
description,
price,
seller_id:
req.user.id

});

res.json(product);

}catch(err){

res.status(500)
.json(err);

}

};


exports.getProducts =
async(req,res)=>{

try{

const products =
await Product.find()

.populate(
"seller_id",
"name email"
);

res.json(products);

}catch(err){

res.status(500)
.json(err);

}

};