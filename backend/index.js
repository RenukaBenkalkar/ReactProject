const express = require("express");
const cors = require("cors");
const app = express();

require('dotenv').config();

const PORT = 3000;
app.use(cors());
app.use(express.json());

app.get("/events", async(req,res) =>{
    console.log("key:"+ process.env.TICKETMASTER_API_KEY);

    const url='https://app.ticketmaster.com/discovery/v2/events.json?city=London&countryCode=GB&apikey=knuMOf2BuBrVDgH9pmQaeh0KUT16ZJuY';
    const response = await fetch(url);
    const data = await response.json();
    const events = (data._embedded?.events ?? []).map((event) => ({
      id: event.id,
      name: event.name,
      date: event.dates?.start?.localDate ?? "Date unavailable",
      time: event.dates?.start?.localTime ?? "Time unavailable",
      venue:event.venues?.[0]?.name ?? "Venue unavailable",
      priceMin: event.priceRanges?.[0]?.min ?? null,
      priceMax: event.priceRanges?.[0]?.max ?? null,
      url:event.url
    }));

    res.json(events);

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
 });