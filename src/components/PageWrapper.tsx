import ListContainer from "./ListContainer";
import PageTitle from "./PageTitle";
import { useState } from "react";
import { Events, Activities } from "./mockData";

export default function PageWrapper() {
  const [searching, setSearching] = useState("Events");
  return (
    <div className="flex flex-col grow bg-[#F5E9D8]">
      <PageTitle />
      <div className="flex flex-row grow bg-[#F5E9D8] p-[10px] gap-[10px]">
        <button
          className={`font-semibold self-center rounded border p-1 px-6 py-2 ${searching === "Events" ? "bg-[#D97955] underline" : "bg-[#F5E8D4]"}`}
          onClick={() => setSearching("Events")}
        >
          Events
        </button>
        <button
          className={`font-semibold self-center rounded border p-1 px-6 py-2 ${searching === "Activities" ? "bg-[#D97955] underline" : "bg-[#F5E8D4]"}`}
          onClick={() => setSearching("Activities")}
        >
          Activities
        </button>
      </div>
      <ListContainer items={searching === "Events" ? Events : Activities} />
    </div>
  );
}
