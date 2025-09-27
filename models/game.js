const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
    title: String,
    console: String,
    completeInBox: Boolean,
});

const Game = mongoose.model('Game', gameSchema);

module.exports = Game;