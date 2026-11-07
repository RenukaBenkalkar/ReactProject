import { useState } from "react";
import notLoaded from "../assets/image-not-found-right.png";
export default function EventsCard({
  event,
  onAddToTrip,
}: {
  event: {
    id: number;
    name: string;
    venue: string;
    date: string;
    image: string;
    time: string;
    priceMin: string;
    priceMax: string;
    url: string;
  };
  onAddToTrip: (data: {
    id: number;
    name: string;
    venue: string;
    date: string;
  }) => Promise<void>;
}) {
  const [isAdded, setIsAdded] = useState(false);
  const [budget, setBudget] = useState(500);
  function handleAdd() {
    onAddToTrip(event);

    setIsAdded(true);
    //const [budget, setBudget] = useState(500);
  }
  return (
    <>
      <article className="mb-4 overflow-hidden rounded-lg border-2 border-black">
        <div className="bg-[#f5e9d8] border-b-2 border-black p-4">
          <h2 className="text-xl font-bold text-black">{event.name}</h2>
        </div>
        <div>
          {event.image === undefined ? (
            <div
              style={{ backgroundImage: `url(${notLoaded})` }}
              title={event.name}
              className="w-full h-80 bg-contain bg-no-repeat bg-center object-cover bg-white"
            ></div>
          ) : (
            <div
              style={{ backgroundImage: `url(${event.image})` }}
              title={event.name}
              className="w-full h-80 bg-center bg-no-repeat bg-cover"
            ></div>
          )}
        </div>
        <div className="bg-[#d97b56] p-5 text-white grow">
          <ul className="list-decimal pl-6">
            {event.venue === "Venue unavailable" ? (
              <li className="border-b border-black py-3">
                Venue: Check listing for more information
              </li>
            ) : (
              <li className="border-b border-black py-3">
                Venue: {event.venue}
              </li>
            )}

            {event.date === "Date unavailable" &&
            event.time === "Time unavailable" ? (
              <li className="border-b border-black py-3">
                Date/Time: Check listing for more information
              </li>
            ) : (
              <li className="border-b border-black py-3">
                Date/Time: {event.date} / {event.time}
              </li>
            )}

            {event.priceMin === null && event.priceMax === null ? (
              <li className="border-b border-black py-3">
                Price: Check listing for more information
              </li>
            ) : (
              <li className="border-b border-black py-3">
                Price: £{event.priceMin} /{event.priceMax}
              </li>
            )}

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
                                ${
                                  isAdded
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
