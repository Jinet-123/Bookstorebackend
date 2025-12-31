const mongoose = require("mongoose")

const bookschema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    author : {
        type : String,
        required : true
    },
    noofpages : {
        type : Number,
        required : true
    },
    imageurl : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    disprice : {
        type : Number,
        required : true
    },
    abstract : {
        type : String,
        required : true
    },
    publisher : {
        type : String,
        required : true 
    },
    language : {
        type : String,
        required : true
    },
    isbn : {
        type : String,
        required : true
    },
    category : {
        type : String,
        required : true
    },
    uploadimages : {
        type : Array,
        required : true
    },
    usermail : {
        type : String,
        required : true
    },
    status : {
        type : String,
        default : "pending"
    },
    boughtby : {
        type : String,
        default : ""
    }

})

const books = mongoose.model("books",bookschema)  //books - collection  , bookschema - how to store ( structure )
module.exports = books