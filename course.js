const express = require('express');
const router = express.Router();
const connection = require('./mysql');


router.get('/list', (req, res) => {
   
    const sql = 'SELECT * FROM online_course';
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.status(200).json(results);
    });
});


router.get('/search/id', (req, res) => {
    const id = req.query.courseld; 
    const sql = 'SELECT * FROM online_course WHERE course_id = ?';
    connection.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(200).json(result);
    });
});


router.get('/promote', (req, res) => {
    const sql = 'SELECT * FROM online_course WHERE promote = 1';
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.status(200).json(results);
    });
});


router.post('/create', (req, res) => {
    const data = req.body;
    const sql = 'INSERT INTO online_course (course_id, title, description, duration, lecturer, category, promote, course_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [data.course_id, data.title, data.description, data.duration, data.lecturer, data.category, data.promote, data.course_image];
    
    connection.query(sql, values, (err, result) => {
        if (err) return res.status(200).json({ result: 0 }); 
        res.status(201).json({ result: 1 }); 
    });
});


router.put('/update', (req, res) => {
    const data = req.body;
    const sql = 'UPDATE online_course SET title=?, description=?, duration=?, lecturer=?, category=?, promote=?, course_image=? WHERE course_id=?';
    const values = [data.title, data.description, data.duration, data.lecturer, data.category, data.promote, data.course_image, data.course_id];
    
    connection.query(sql, values, (err, result) => {
        if (err || result.affectedRows === 0) return res.status(200).json({ result: 0 });
        res.status(200).json({ result: 1 });
    });
});


router.delete('/delete', (req, res) => {
    const id = req.body.courseld;
    const sql = 'DELETE FROM online_course WHERE course_id = ?';
    connection.query(sql, [id], (err, result) => {
        if (err || result.affectedRows === 0) return res.status(200).json({ result: 0 });
        res.status(200).json({ result: 1 });
    });
});

module.exports = router;