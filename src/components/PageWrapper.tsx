import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ActivityType from "./ActivityType";
import PageTitle from "../components/PageTitle";

//import { Events, Attractions, Venues } from "./mockData";

export default function PageWrapper() {
  const [searching, setSearching] = useState("Events");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [trip, setTrip] = useState<{
    tripId: number;
    userId: number;
    destination: string;
    countryCode: string;
    startDate: string;
    endDate: string;
    budget: number;
    error?: string;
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

  console.log(trip);
  if (trip === undefined || trip.error === "Information not found") {
    return (
      <h2 className="flex flex-row grow p-[10px] gap-[10px] justify-between">
        No results found. Please ensure you are logged in and have planned a
        trip.
      </h2>
    );
  }

  return (
    <>
      <PageTitle destination={trip.destination} />
      <div className="flex flex-col grow bg-[#F5E9D8]">
        <div className="flex flex-row grow bg-[#F5E9D8] p-[10px] gap-[10px] justify-between">
          <div className="flex flex-row grow gap-[10px]">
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
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              navigate(`/BudgetTracker/${params.id}`);
            }}
            className="rounded bg-[#176B8A] px-4 py-3 font-semibold text-white hover:bg-[#12556E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B8A]"
          >
            Track your Budget
          </button>
        </div>
        <div>
          <ActivityType loading={loading} trip={trip} searching={searching} />
        </div>
        <div></div>
      </div>
    </>
  );
}
