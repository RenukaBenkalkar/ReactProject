const express = require("express");

const cors = require("cors");

const mysql = require("mysql2");

//.evn file
require("dotenv").config();

//sql connection pool
const pool = mysql.createPool({
  host: process.env.host,
  user: process.env.user,
  password: process.env.password,
  database: process.env.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

app.post("/api/users", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const sql =
      "INSERT INTO users (fullName, email, password) VALUES (?, ?, ?)";

    const [result] = await pool
      .promise()
      .execute(sql, [fullName, email, password]);

    res.status(201).json({
      message: "Signup successful!",
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    console.error("Signup error:", error);

    res.status(500).json({
      message: "Unable to create account",
    });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    //find user by email and check the password matches
    const [rows] = await pool
      .promise()
      .execute(
        "SELECT fullName, email, password FROM users WHERE email = ? LIMIT 1",
        [email.trim()],
      );

    const user = rows[0];

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      message: "Login successful",
      user: {
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error", error);

    return res.status(500).json({
      message: "Unable to log in",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
