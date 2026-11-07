export default function Budget({ budget }) {
  return (
 
    <div className="bg-[#f5e9d8] border-2 border-black rounded-lg p-4 mb-6">
        <p className="text-lg font-semibold mt-2">
            Remaining Budget: £{budget}
      </p>

    </div>
  );
}