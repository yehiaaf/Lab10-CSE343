const express = require('express');
const courseRouter = require('./routes/courseRouter');

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/courses', courseRouter);

module.exports = app;
