const mongoose = require('mongoose');

const gatinhoSchema = new mongoose.Schema({
    name: String,
    age: Number
});

gatinhoSchema.methods.meow = function() {
    const greeting =  `meow name is ${this.name}`;
    return greeting;
}

const GatinhoModel = mongoose.model('Gatinho', gatinhoSchema);

module.exports = GatinhoModel;