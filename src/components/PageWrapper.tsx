import ListContainer from "./ListContainer";
import PageTitle from "./PageTitle";
import EventsList from "./EventList";
import AttrationList from "./AttrationList"
import VenueList from "./VenueList";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ActivityType from "./ActivityType";

//import { Events, Attractions, Venues } from "./mockData";

export default function PageWrapper() {
  const [searching, setSearching] = useState("Events");
  function activityType() {

    if (searching === "Attractions") {
      return <AttrationList currentTrip={params.trip}/>;
    }

    if (searching === "Venues") {
      return <VenueList currentTrip={params.trip}/>;
    }

    return <EventsList currentTrip={params.trip}/>;
  }
  const [loading, setLoading] = useState(true);
  const [trip, setTrip] = useState<{
    tripId: number;
    userId: number;
    destination: string;
    countryCode: string;
    startDate: string;
    endDate: string;
    budget: number;
  }>();
  const params = useParams();

  useEffect(() => {
    const FetchTrip = async () => {
      try {
        const result = await fetch(`http://localhost:3000/trips/${params.id}`);
        //Will return a readable stream for the body which is a middle state because we can turn the body into json
        const resultBody = await result.json();
        setTrip(resultBody);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    FetchTrip();
  }, []);

  return (
    <div className="flex flex-col grow bg-[#F5E9D8]">
      <div className="flex flex-row grow bg-[#F5E9D8] p-[10px] gap-[10px]">
        <button
          className={`font-semibold self-center rounded border p-1 px-6 py-2 ${searching === "Events" ? "bg-[#D97955] underline" : "bg-[#F5E8D4]"}`}
          onClick={() => setSearching("Events")}
        >
          Events
        </button>
        <button
          className={`font-semibold self-center rounded border p-1 px-6 py-2 ${searching === "Attractions" ? "bg-[#D97955] underline" : "bg-[#F5E8D4]"}`}
          onClick={() => setSearching("Attractions")}
        >
          Attractions
        </button>
        <button
          className={`font-semibold self-center rounded border p-1 px-6 py-2 ${searching === "Venues" ? "bg-[#D97955] underline" : "bg-[#F5E8D4]"}`}
          onClick={() => setSearching("Venues")}
        >
          Venues
        </button>
      </div>
      <div>
        <ActivityType loading={loading} trip={trip} searching={searching} />
      </div>
    </div>
  );
}
