import { useState } from "react";

export default function LocationConfirmation() {
  const [destination, setDestination] = useState(""); // React state to hold the trip destination entered by the user.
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
      <button command="show-modal" commandfor="my-dialog">
        Open dialog
      </button>

      <dialog id="my-dialog">
        <p>This dialog was opened using an invoker command.</p>
        <button commandfor="my-dialog" command="close">
          Close
        </button>
      </dialog>
    </div>
  );
}
