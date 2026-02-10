const express = require('express');
const bodyParser = require('body-parser');
const courseRouter = require('./course');
const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/course', courseRouter);

app.get('/', (req, res) => {
    res.send('Online Course Management System API is running.');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});