import { useState } from "react";

export default function LocationConfirmation(props: {
  OnLocationClicked: (a: string, b: string) => void;
}) {
  const [destination, setDestination] = useState(""); // React state to hold the trip destination entered by the user.
  const [loading, setLoading] = useState(true);
  const [potentialLocations, setPotentialLocations] = useState<
    {
      name: string;
      admin1: string;
      country_code: string;
    }[]
  >([]); // React state to hold the location options provided by the external API.

  return (
    // Question above the user input field
    <div className="mt-4">
      <label htmlFor="destination" className="mb-2 block font-semibold">
        Where are you going?
      </label>

      {/* Input for the destination */}
      <input
        id="destination"
        name="destination"
        type="text"
        placeholder="e.g. London"
        value={destination}
        onChange={(event) => setDestination(event.target.value)}
        className="w-full rounded border border-gray-300 bg-white p-3"
      />

      {/* Button component that confirms location */}
      <button
        onClick={async () => {
          try {
            setLoading(true);
            const result = await fetch(
              `http://localhost:3000/country-code?destination=${destination}`,
            );
            //Will return a readable stream for the body which is a middle state because we can turn the body into json
            const resultBody = (await result.json()) as {
              results: {
                name: string;
                admin1: string;
                country_code: string;
              }[];
            };
            setPotentialLocations(resultBody.results || []);
          } catch (error) {
            console.error(error);
          } finally {
            setLoading(false);
          }
        }}
        type="button"
        // @ts-expect-error waiting for PR: https://github.com/DefinitelyTyped/DefinitelyTyped/issues/74664
        command="show-modal"
        commandFor="location-dialog"
        className="mt-6 w-40 rounded bg-[#176B8A] px-4 py-3 font-semibold text-white hover:bg-[#12556E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B8A]"
      >
        Confirm location
      </button>
      {/* Modal component that displays location options */}
      <dialog
        id="location-dialog"
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded"
      >
        <div className="flex flex-col gap-2 p-4">
          {potentialLocations.length === 0 && !loading ? (
            <div className="rounded-md border h-[45px] justify-center bg-[white] p-[10px] flex">
              Please enter the full name of the city
            </div>
          ) : (
            potentialLocations.map((item) => {
              return (
                <button
                  onClick={() => {
                    props.OnLocationClicked(item.name, item.country_code);
                  }}
                  className="rounded-md border h-[45px] justify-center bg-[white] p-[10px] flex"
                >
                  {item.name}, {item.admin1}, {item.country_code}
                </button>
              );
            })
          )}
          <div className="flex justify-center">
            <button
              className="h-10 w-20 center-self text-sm rounded border p-1 bg-[#176B8A] font-semibold text-white hover:bg-[#12556E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176B8A]"
              type="button"
              // @ts-expect-error waiting for PR: https://github.com/DefinitelyTyped/DefinitelyTyped/issues/74664
              commandfor="location-dialog"
              command="close"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
