const express = require('express');
const app = express();
//const pool = require('./db'); // Import the database connection pool

app.get("/api", (req, res) => {
    res.json({ message: ["user1", "user2", "user3"] });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});

//for database testing
/*app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});?*/

//login/signup routes(JSON middleware)
app.use(express.json());

// Import auth routes
const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

