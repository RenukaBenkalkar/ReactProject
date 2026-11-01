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

//get events
app.get("/events", async (req, res) => {
  console.log("event key:" + process.env.TICKETMASTER_API_KEY);

  const city = req.query.city || "Leeds";
  const country_code = req.query.country_code || "GB";

  //console.log("Selected city:", city);

  const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&${country_code}`;

  // console.log ("path: "+url)

  //const url='https://app.ticketmaster.com/discovery/v2/events.json?apikey=knuMOf2BuBrVDgH9pmQaeh0KUT16ZJuY&city=Leeds&countryCode=GB';
  const response = await fetch(url);
  const data = await response.json();
  const events = (data._embedded?.events ?? []).map((event) => ({
    id: event.id,
    name: event.name,
    image:
      event.images?.find((img) => img.width >= 500)?.url ||
      event.images?.[0]?.url,
    date: event.dates?.start?.localDate ?? "Date unavailable",
    time: event.dates?.start?.localTime ?? "Time unavailable",
    venue: event.venues?.[0]?.name ?? "Venue unavailable",
    priceMin: event.priceRanges?.[0]?.min ?? null,
    priceMax: event.priceRanges?.[0]?.max ?? null,
    url: event.url,
  }));
  res.json(events);
});
//get attractions
app.get("/attractions", async (req, res) => {
  console.log("attraction key:" + process.env.TICKETMASTER_API_KEY);
  const city = req.query.city || "Leeds";
  const country_code = req.query.country_code || "GB";

  //console.log("Selected city:", city);

  const url = `https://app.ticketmaster.com/discovery/v2/attractions.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&${country_code}`;

  //const url='https://app.ticketmaster.com/discovery/v2/attractions.json?city=London&countryCode=GB&apikey=knuMOf2BuBrVDgH9pmQaeh0KUT16ZJuY';
  const response = await fetch(url);
  const data = await response.json();
  const events = (data._embedded?.attractions ?? []).map((event) => ({
    id: event.id,
    name: event.name,
    image:
      event.images?.find((img) => img.width >= 500)?.url ||
      event.images?.[0]?.url,
    date: event.dates?.start?.localDate ?? "Date unavailable",
    time: event.dates?.start?.localTime ?? "Time unavailable",
    venue: event.venues?.[0]?.name ?? "Venue unavailable",
    priceMin: event.priceRanges?.[0]?.min ?? null,
    priceMax: event.priceRanges?.[0]?.max ?? null,
    url: event.url,
  }));
  res.json(events);
});
//get venues
app.get("/venues", async (req, res) => {
  console.log("venues key:" + process.env.TICKETMASTER_API_KEY);
  const city = req.query.city || "Leeds";
  const country_code = req.query.country_code || "GB";

  //console.log("Selected city:", city);

  const url = `https://app.ticketmaster.com/discovery/v2/venues.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&countryCode=${country_code}`;
  //const url='https://app.ticketmaster.com/discovery/v2/venues.json?city=London&countryCode=GB&apikey=knuMOf2BuBrVDgH9pmQaeh0KUT16ZJuY';
  const response = await fetch(url);
  const data = await response.json();
  const events = (data._embedded?.venues ?? []).map((event) => ({
    id: event.id,
    name: event.name,
    image:
      event.images?.find((img) => img.width >= 500)?.url ||
      event.images?.[0]?.url,
    date: event.dates?.start?.localDate ?? "Date unavailable",
    time: event.dates?.start?.localTime ?? "Time unavailable",
    venue: event.venues?.[0]?.name ?? "Venue unavailable",
    priceMin: event.priceRanges?.[0]?.min ?? null,
    priceMax: event.priceRanges?.[0]?.max ?? null,
    url: event.url,
  }));

  res.json(events);
});

// Call to external API to get country code
app.get("/country-code", async (req, res) => {
  try {
    const destination = req.query.destination;
    const result = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${destination}&count=10&language=en&format=json`,
    );
    const data = await result.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
