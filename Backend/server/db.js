const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: "db.eipvcewiknqsqhekpsdm.supabase.co",
  port: 5432,
  user: "postgres",
  password: "Neymar2549!",
  database: "postgres",
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 30000,
  idleTimeoutMillis: 30000,
});

module.exports = pool;

