import { useEffect, useState } from "react";
import EventsCard from "./EventsCard";

function EventsList(props: {
  currentTrip: {
    tripId: number;
    userId: number;
    destination: string;
    countryCode: string;
    startDate: string;
    endDate: string;
    budget: number;
  };
}) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  console.log(props);
  useEffect(() => {
    async function fetchEvents() {
      try {
        console.log("In Event list");
        setLoading(true);
        const response = await fetch(
          `http://localhost:3000/events?city=${props.currentTrip.destination}&country_code=${props.currentTrip.countryCode}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }
        const data = await response.json();

        setEvents(data);
      } catch (error) {
        setError(error.message);
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  return (
    //  events.map(event => (
    //           <EventsCard event={event} />
    //         ))
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventsCard
            //key={event.id}
            event={event}
          />
        ))}
      </div>
    </>
  );
}

export default EventsList;
