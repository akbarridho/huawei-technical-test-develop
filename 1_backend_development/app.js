const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;
const indexRoutes = require('./routes/index');

app.use(express.json());
app.use(cors());
app.use('/', indexRoutes);

app.listen(PORT, () => {
    console.log(`Listening at http://localhost:${PORT}`);
});