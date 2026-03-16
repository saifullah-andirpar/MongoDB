const express = require ('express')
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const contactRoute = require ('./api/route/route.js')
app.use('/api/contacts',contactRoute)

const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/contacts-db');

PORT = process.env.PORT || 3000

app.get('/',(req,res)=>{
    res.send ('Noa')
})

app.listen(PORT,()=>{
    console.log ('running')
})