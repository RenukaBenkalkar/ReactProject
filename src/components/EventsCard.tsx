import { useState } from "react";
import Budget from "./budget";
export default function EventsCard({ event, onAddToTrip }) {
  const [isAdded, setIsAdded] = useState(false);
  const [budget, setBudget] = useState(500);
    function handleAdd() {
      console.log("Add");
      onAddToTrip();
      
      setIsAdded(true);
        //const [budget, setBudget] = useState(500);
        
    }
  return (
    <>
      
      <article
        key={event.id}
        className="mb-4 overflow-hidden rounded-lg border-2 border-black"
      >
        <div className="bg-[#f5e9d8] border-b-2 border-black p-4">
          <h2 className="text-xl font-bold text-black">{event.name}</h2>
        </div>
        <div className="w-full h-48 object-cover">
          {event.image && (
            <img
              src={event.image}
              alt={event.name}
              className="w-full h-48 object-cover"
            />
          )}
        </div>
        <div className="bg-[#d97b56] p-5 text-white">
          <ul className="list-decimal pl-6">
            <li className="border-b border-black py-3">Venue: {event.venue}</li>

            <li className="border-b border-black py-3">
              Date/Time: {event.date} / {event.time}
            </li>

            <li className="border-b border-black py-3">
              Price: £{event.priceMin} /{event.priceMax}
            </li>

             <li className="py-3 flex items-center justify-between gap-4">

                        <a
                            href={event.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 text-center bg-[#f5e9d8] text-black border-2 border-black rounded-lg px-3 py-2 font-semibold hover:bg-white transition"
                        >
                            View Details
                        </a>

                        <button
                            type="button"
                            onClick={handleAdd}
                            disabled={isAdded}
                            className={`flex-1 border-2 border-black rounded-lg px-3 py-2 font-semibold transition
                                ${isAdded
                                    ? "bg-[#f5e9d8] text-black cursor-not-allowed"
                                    : "bg-black text-white hover:bg-[#f5e9d8] hover:text-black"
                                }`}
                        >
                            {isAdded ? "Added to Trip" : "Add To Trip"}
                        </button>

                    </li>
          </ul>
        </div>
      </article>
    </>
  );
}
