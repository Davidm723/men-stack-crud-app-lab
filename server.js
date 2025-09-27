const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

const app = express();

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}`);
});

const Game = require('./models/game');

app.use(express.urlencoded({extended: false}));

app.get('/', async (req, res) => {
    res.render('index.ejs');
});

app.get('/games/new', (req, res) => {
    res.render('games/new.ejs');
});

app.post('/games', async (req, res) => {
    console.log(req.body);
    res.redirect('/games/new');
});

app.listen(3000, () => {
    console.log('Listening on port 3000');
});