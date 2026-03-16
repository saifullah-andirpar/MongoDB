const express = require('express')
const router = express.Router()
const contactModel = require('../model/contact.js')

router.get('/',(req,res)=>{
    res.send('contact root working')
})

module.exports = router