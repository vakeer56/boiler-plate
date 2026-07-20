const express = require('express');
const mongoose = require('mongoose');

const app = express();

require('dotenv').config();

const PORT=process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then( () => console.log('MongoDB connected...'))
    .catch ( err => console.log(err.message));

app.get('/helth', (req, res) => {
    res.send('server health is good');
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}...`);
})