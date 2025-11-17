const express = require('express');
const cors = require('cors');
const route = require('./routes/routes');
const migration = require("./config/migration");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use("/api", route);
migration();

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
})