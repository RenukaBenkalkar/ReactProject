import ListContainer from "./ListContainer";
import PageTitle from "./PageTitle";
import EventsList from "./EventList";
import AttrationList from "./AttrationList";
import VenueList from "./VenueList";
import { useState } from "react";
import { useParams } from "react-router";

//import { Events, Attractions, Venues } from "./mockData";

export default function PageWrapper() {
  const [searching, setSearching] = useState("Events");
  <PageTitle />;
  function activityType() {
    if (searching === "Attractions") {
      return <AttrationList />;
    }

    if (searching === "Venues") {
      return <VenueList />;
    }

    return <EventsList />;
  }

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
      <div>{activityType()}</div>
    </div>
  );
}
