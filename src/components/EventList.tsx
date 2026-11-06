import { useEffect, useState } from "react";
import EventsCard from "./EventsCard";
import Budget from "../unusedComponents/Budget";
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

  //budget
  const [budget, setBudget] = useState(props.currentTrip.budget);
  // Deduct £25 when an event is added
  async function handleAddToTrip(data) {
    //   setBudget((prevBudget) => {
    //  return prevBudget - 25;
    //   });
    //console.log("budget function with id" +props.currentTrip.tripId);
    // console.log(data);
    const result = await fetch(`http://localhost:3000/api/AddActivity`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        trips_id: props.currentTrip.tripId || 1,
        event_id: data.id,
        event_name: data.name,
        event_venue: data.vevue || "Not Available",
        event_date: data.date,
      }),
    });
  }
  //

  //console.log(props);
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
    //<Budget budget= {budget} />
    //         ))
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {events.length === 0 && !loading ? (
          <h2 className="flex flex-row grow p-[10px] gap-[10px] justify-between">
            No results found. Please try the other categories.
          </h2>
        ) : (
          events.map((event) => (
            <EventsCard
              key={event.id}
              event={event}
              onAddToTrip={handleAddToTrip}
            />
          ))
        )}
      </div>
    </>
  );
}

export default EventsList;
