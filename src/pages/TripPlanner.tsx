function TripPlanner() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-10 text-[#26343a]">
            {/* Introduces the page before the trip details form. */}
            <header className="rounded-lg bg-[#F5E9DB] p-6">
                <h1 className="text-3xl font-bold">
                    Plan your next adventure
                </h1>

                <p className="mt-2 text-lg">
                    Tell us where you're going and how much you'd like to spend.
                </p>
            </header>
            {/*Trip destination. */}
            <section className="mt-6 rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="text-xl font-bold">Your trip details</h2>

                <div className="mt-4">
                    <label 
                    htmlFor="destination"
                    className="mb-2 block font-semibold"
                    >
                        Where are you going?
                    </label>

                    <input
                    id="destination"
                    name="destination"
                    type="text"
                    placeholder="e.g. London"
                    className="w-full rounded border border-gray-300 bg-white p-3"
                    />

                </div>

            {/*Trip dates. */}
            <div className="mt-4">
                <label 
                htmlFor="startDate"
                className="mb-2 block font-semibold"
                >
                    Start date
                </label>

                <input
                id="startDate"
                name="startDate"
                type="date"
                className="w-full rounded border border-gray-300 bg-white p-3"
                />
            </div>  
            <div className="mt-4">
                <label 
                htmlFor="endDate"
                className="mb-2 block font-semibold"
                >
                    End date
                </label>
                <input
                id="endDate"
                name="endDate"
                type="date"
                className="w-full rounded border border-gray-300 bg-white p-3"
                />
            </div>

            {/*Trip budget. */}
            <div className="mt-4">
                <label
                htmlFor="budget"
                className="mb-2 block font-semibold"
                >
                    How much would you like to spend?
                </label>

                <input
                id="budget"
                name="budget"
                type="number"
                min="0"
                step="0.01"
                placeholder="e.g. 500"
                className="w-full rounded border border-gray-300 bg-white p-3"
                />

            </div>  
            </section>
        </main>
    );
}

export default TripPlanner;