const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const courseRouter = require('./course');


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/course', courseRouter);


app.get('/', (req, res) => {
    res.send('Online Course Management System API is running.');
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});


module.exports = app;