//appel du package :mongoose
const { type } = require('express/lib/response')
const mongoose =require('mongoose')
const ContactShema=new mongoose.Schema({
    nom:{
        type:String,
        required:true
    },
    numero:{
        type:String,
        required:true
    }
}, {timestamps:true})

module.exports= mongoose.model('contacts',ContactShema)