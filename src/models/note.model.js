const mongoose = require('mongoose')

const gitnoteSchema = new mongoose.Schema({
    title:String,
    description:String
})

const gitnoteModel = mongoose.model('gitnote', gitnoteSchema)

module.exports= gitnoteModel