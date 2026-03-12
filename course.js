const express = require('express');
const router = express.Router();
const db = require('./mysql'); 

router.get('/', (req, res) => {
    db.query('SELECT * FROM courses', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        
        
        const mappedResults = results.map(row => ({
            ...row,
            promote: row.promote === 1
        }));
        res.json(mappedResults);
    });
});


router.post('/', (req, res) => {
    const { title, description, duration, lecturer, category, promote, courselmage } = req.body;
    const query = 'INSERT INTO courses (title, description, duration, lecturer, category, promote, courselmage) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(query, [title, description, duration, lecturer, category, promote ? 1 : 0, courselmage], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Course added successfully', id: results.insertId });
    });
});


router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, duration, lecturer, category, promote, courselmage } = req.body;
    const query = 'UPDATE courses SET title=?, description=?, duration=?, lecturer=?, category=?, promote=?, courselmage=? WHERE courseld=?';
    db.query(query, [title, description, duration, lecturer, category, promote ? 1 : 0, courselmage, id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Course updated successfully' });
    });
});


router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM courses WHERE courseld=?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Course deleted successfully' });
    });
});

module.exports = router;