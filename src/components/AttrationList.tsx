import { useEffect, useState } from "react";
import EventsCard from "./EventsCard";
import Budget from "./budget";
function AttrationList(props: {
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
  const [budget, setBudget] = useState(
    props.currentTrip.budget
  );
  // Deduct £25 when an event is added
  function handleAddToTrip() {
  //console.log("budget function");

  setBudget((prevBudget) => {
   return prevBudget - 25;
  });
  }
  //


  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:3000/attractions?city=${props.currentTrip.destination}&country_code=${props.currentTrip.countryCode}`,
        );
        //   const response = await fetch(
        //   "http://localhost:3000/attractions"
        // );
        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }
        const data = await response.json();

        setEvents(data);
      } catch (error) {
        setError(error.message);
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
        <Budget budget= {budget} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventsCard
                  //key={event.id}
                  event={event}
                  onAddToTrip={handleAddToTrip}
                />
              ))}
            </div>
    </>
  );
}

export default AttrationList;
