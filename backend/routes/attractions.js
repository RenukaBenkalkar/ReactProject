const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        //const { city, countryCode, startDateTime, endDateTime } = req.query;
        //console.log("In events");
       const today = new Date().toISOString().slice(0, 19) + "Z";
        

        const city = req.query.city || "Leeds";
        const country_code = req.query.country_code || "GB";
        const givendate=req.query.startdate ||today;
        
        //const url = `https://app.ticketmaster.com/discovery/v2/attractions.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&countryCode=${country_code}&startDateTime=${givendate}`;
        const url = `https://app.ticketmaster.com/discovery/v2/attractions.json?apikey=${process.env.TICKETMASTER_API_KEY}&city=${city}&startDateTime=${givendate}`;

        console.log(url);
        //const url = `https://app.ticketmaster.com/discovery/v2/events.json?${params}`;

        const response = await fetch(url);

        if (!response.ok) {
            return res.status(response.status).json({
                message: "Unable to fetch attractions from Ticketmaster"
            });
        }

        const data = await response.json();
      
         const events = (data._embedded?.attractions ?? []).map((event) => ({
            id: event.id,
            name: event.name,
            image: event.images?.find(img => img.width >= 500)?.url|| event.images?.[0]?.url,
            date: event.dates?.start?.localDate ?? "Date unavailable",
            time: event.dates?.start?.localTime ?? "Time unavailable",
            venue: event._embedded?.venues?.[0]?.name ?? "Venue unavailable",
            priceMin: event.priceRanges?.[0]?.min ?? null,
            priceMax: event.priceRanges?.[0]?.max ?? null,
            url: event.url
        }));
        
            res.json(events);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching attractions",
            error: error.message
        });
    }
});

module.exports = router;