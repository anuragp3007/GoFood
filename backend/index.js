const express = require('express')
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') })
const app = express()
const port = process.env.PORT || 5000;
const mongoDB = require('./db')

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
})

app.use(express.json()) // Middleware to parse JSON bodies

// JSON parse error handler (returns 400 for invalid JSON)
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        console.error('Invalid JSON received:', err.message);
        return res.status(400).json({ error: 'Invalid JSON' });
    }
    next();
});

app.use('/api', require("./Routes/CreatUser"));
app.use('/api', require("./Routes/DisplayData"));
app.use('/api', require("./Routes/OrderData"));
// Start server only after successful DB connection
const start = async () => {
    try {
        await mongoDB();
        app.listen(process.env.PORT, () => {
            console.log(`Example app listening on port ${port}`)
        })
    } catch (err) {
        console.error('Failed to start server due to DB connection error:', err);
        process.exit(1);
    }
}

start();
