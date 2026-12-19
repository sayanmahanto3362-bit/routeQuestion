const express = require('express');
const app = express();

app.get('/orders',(req,res,next)=>{
    res.status(200).send(`<h1>Here is the list of all orders</h1>`);
    res.end();
});

app.post('/orders',(req,res,next)=>{
    res.status(201).send(`<h1>A new order has been created</h1>`);
    res.end();
});

app.get('/users',(req,res,next)=>{
    res.status(200).send(`<h1>Here is the list of all  users</h1>`);
    res.end();
});

app.post('/users',(req,res,next)=>{
    res.status(201).send(`<h1>A new users has been added</h1>`);
    res.end();
});

app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000");
});