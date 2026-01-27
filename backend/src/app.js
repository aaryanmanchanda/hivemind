const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const app = express();
const authRoutes = require("./routes/auth.routes");
const notesRoutes = require("./routes/notes.routes");
const graphRoutes = require("./routes/graph.routes");

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/notes", notesRoutes);
app.use("/graph", graphRoutes);

app.get("/health",  async(req, res) => {
    const result = await pool.query("SELECT 1");
    res.json({ status: "ok", db: result.rows[0] });
});

module.exports = app;

