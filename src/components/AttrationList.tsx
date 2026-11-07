import { useEffect, useState } from "react";
import EventsCard from "./EventsCard";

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
  const [events, setEvents] = useState<
    {
      id: number;
      name: string;
      venue: string;
      date: string;
      image: string;
      time: string;
      priceMin: string;
      priceMax: string;
      url: string;
    }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // //budget
  // const [budget, setBudget] = useState(
  //   props.currentTrip.budget
  // );
  // Deduct £25 when an event is added
  async function handleAddToTrip(data: {
    id: number;
    name: string;
    venue: string;
    date: string;
  }) {
    //  setBudget((prevBudget) => {
    //  return prevBudget - 25;
    // });
    const result = await fetch(`http://localhost:3000/api/AddActivity`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        trips_id: props.currentTrip.tripId || 1,
        event_id: data.id,
        event_name: data.name,
        event_venue: data.venue || "Not Available",
        event_date: data.date,
      }),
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
      } catch (error: unknown) {
        setError((error as { message: string }).message);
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

export default AttrationList;
