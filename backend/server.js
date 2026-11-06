const express = require("express");

const cors = require("cors");

const mysql = require("mysql2");
//route files
const eventsRoutes = require("./routes/events");
const attractionsRoutes = require("./routes/attractions");
const venuesRoutes = require("./routes/venues");
//.evn file
require("dotenv").config();

const session = require("express-session");

const app = express();

//.evn file
require("dotenv").config();

//sessionID
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    },
  }),
);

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

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

//getting route/events
app.use("/events", eventsRoutes);
app.use("/attractions", attractionsRoutes);
app.use("/venues", venuesRoutes);
//routes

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
        "SELECT id, fullName, email, password FROM users WHERE email = ? LIMIT 1",
        [email.trim()],
      );

    const user = rows[0];

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    req.session.userId = user.id;

    return res.status(200).json({
      message: "Login successful",
      user: {
        userId: user.id,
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

//API route for logging out
app.post("/api/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to log out",
      });
    }
    res.clearCookie("connect.sid");

    return res.json({
      message: "Logged out",
    });
  });
});

//API routes for buget page
app.post("/api/expenses", async (req, res) => {
  try {
    const user_id = req.session.userId;

    console.log(user_id);

    if (!user_id) {
      return res.status(401).json({
        message: "Please log in to add expenses",
      });
    }

    const { description, amount, category, trips_id } = req.body;

    if (
      //if any of the entries are missing or invalid

      //desc. must be text
      typeof description !== "string" ||
      //check if its empty or only has white text
      description.trim() === "" ||
      //if no category was selected
      !category ||
      //amount has no value
      amount === null ||
      //or if amount is empty
      amount === "" ||
      //not empty or a negative number
      Number(amount) <= 0 ||
      //check if the amount is a valid number
      !Number.isFinite(Number(amount)) ||
      //user and trip ID must be a whole number
      !Number.isInteger(user_id) ||
      !Number.isInteger(trips_id) ||
      user_id <= 0 ||
      trips_id <= 0
    ) {
      return res.status(400).json({
        message: "Please provide valid expense details",
      });
    }

    const [trips] = await pool
      .promise()
      .execute("SELECT id FROM trips WHERE id = ? AND userId = ?", [
        trips_id,
        user_id,
      ]);

    if (trips.length === 0) {
      return res.status(404).json({
        message: "Trip not found for this user",
      });
    }

    //SQL link
    const sql = `
INSERT INTO expenses (description, amount, category, user_id, trips_id)
VALUES (?,?,?,?,?)`;

    const [result] = await pool
      .promise()
      .execute(sql, [
        description.trim(),
        Number(amount),
        category,
        user_id,
        trips_id,
      ]);

    return res.status(201).json({
      message: "Expense added successfully",
      expenseId: result.insertId,
    });
  } catch (error) {
    console.log("Error adding expense: ", error);

    return res.status(500).json({
      message: "Unable to add expense",
    });
  }
});

app.get("/api/expenses", async (req, res) => {
  try {
    const user_id = req.session.userId;

    if (!user_id) {
      return res.status(401).json({
        message: "Please login to view expenses",
      });
    }
    const trips_id = Number(req.query.trips_id);

    if (!Number.isInteger(trips_id) || trips_id <= 0) {
      return res.status(400).json({
        message: "A valid trip ID is required",
      });
    }

    const [trips] = await pool
      .promise()
      .execute("SELECT id FROM trips WHERE id = ?  AND userId = ?", [
        trips_id,
        user_id,
      ]);

    if (trips.length === 0) {
      return res.status(404).json({
        message: "Trip not found for this user",
      });
    }

    const sql = `SELECT * FROM expenses WHERE user_id = ? AND trips_id = ?`;

    const [rows] = await pool.promise().execute(sql, [user_id, trips_id]);

    //return the expenses back to the frontend
    return res.status(200).json(rows);
  } catch (error) {
    console.log("Error getting expenses:", error);

    return res.status(500).json({
      message: "Unable to get expenses",
    });
  }
});

//get events
app.get("/events", async (req, res) => {
  console.log("event key:" + process.env.TICKETMASTER_API_KEY);

  const city = req.query.city || "Leeds";
  const country_code = req.query.country_code || "GB";

  //console.log("Selected city:", city);

  const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&countryCode=${country_code}`;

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
  console.log(req.query);
  console.log("attraction key:" + process.env.TICKETMASTER_API_KEY);
  const city = req.query.city || "Leeds";
  const country_code = req.query.country_code || "GB";

  //console.log("Selected city:", city);

  const url = `https://app.ticketmaster.com/discovery/v2/attractions.json?apikey=${process.env.TICKETMASTER_API_KEY}&keyword=${city}`;

  console.log(url);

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

// Save a new trip to the database
app.post("/api/trips", async (req, res) => {
  try {
    // Get the trip details sent to the server
    const { destination, countryCode, startDate, endDate, budget } =
      req.body ?? {};
    console.log("userId", req.session.userId);
    // Check that all required details were provided.
    // A budget of 0 is allowed.
    if (
      !destination ||
      !countryCode ||
      !startDate ||
      !endDate ||
      budget === "" ||
      budget === undefined ||
      budget === null
    ) {
      return res.status(400).json({
        message: "Please provide all trip details",
      });
    }

    // Each question mark is a placeholder for a value below.
    const sql = `
    INSERT INTO trips
      (userId, destination, countryCode, startDate, endDate, budget)
      VALUES (?, ?, ?, ?, ?, ?)
      `;

    // Save the values using our existing database connection.
    const [result] = await pool
      .promise()
      .execute(sql, [
        req.session.userId,
        destination,
        countryCode,
        startDate,
        endDate,
        budget,
      ]);

    // Return ID MySQL created for this trip.
    return res.status(201).json({
      message: "Trip saved successfully",
      tripId: result.insertId,
    });
  } catch (error) {
    // Record the error so we can investigate it.
    console.error("Save trip error:", error);

    return res.status(500).json({
      message: "Unable to save your trip. Please try again.",
    });
  }
}); // End of save trip route.

// Get trip from trip ID - used for locating budget and event information
app.get("/trips/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await pool
      .promise()
      .query("SELECT * FROM trips WHERE id = ?", [id]);

    if (rows.length === 0) {
      res.status(404).json({ error: "Information not found" });
    } else {
      res.send(rows[0]);
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Database error");
  }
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
//save activity into the database activity table
app.post("/api/AddActivity", async (req, res) => {
try {

  console.log("in post");
    // Get the trip details sent to the server
    
    const { trips_id, event_id , event_name, event_venue, event_date } =
      req.body;
    
    //console.log("Adding to database activitie");
    //console.log (req.body);
    // Each question mark is a placeholder for a value below.
    const sql = `
    INSERT INTO activities
      (trips_id, event_id, event_name,event_venue,event_date )
      VALUES (?, ?, ?, ?, ?)
      `;

    // Save the values using our existing database connection.
    const [result] = await pool
      .promise()
      .execute(sql, [
        trips_id,event_id,event_name,event_venue,event_date
      ]);

    // Return ID MySQL created for this trip.
   
  } catch (error) {
    // Record the error so we can investigate it.
    console.error("Save activity error:", error);

    return res.status(500).json({
      message: "Unable to save your activity. Please try again.",
    });
  }

});

if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
}

module.exports = app;
