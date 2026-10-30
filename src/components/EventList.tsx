import { useEffect, useState } from "react";
import EventsCard from "./EventsCard";
import PageTitle from "./PageTitle";
import PageWrapper from "./PageWrapper";
function EventsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    async function fetchEvents() {
      const response = await fetch(
        "http://localhost:3000/events"
      );

      const data = await response.json();

      setEvents(data);
    }

    fetchEvents();
  }, []);

  return (
    //  events.map(event => (
    //           <EventsCard event={event} />
    //         ))
    <>
    <PageTitle />
    <PageWrapper/>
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