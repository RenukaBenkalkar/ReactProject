const express = require("express");
const cors = require("cors");
const app = express();

require("dotenv").config();

const PORT = 3000;
app.use(cors());
app.use(express.json());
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
  console.log("attraction key:" + process.env.TICKETMASTER_API_KEY);
  const city = req.query.city || "Leeds";
  const country_code = req.query.country_code || "GB";

  //console.log("Selected city:", city);

  const url = `https://app.ticketmaster.com/discovery/v2/attractions.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&countryCode=${country_code}`;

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

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
