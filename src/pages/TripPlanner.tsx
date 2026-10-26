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
        </main>
    );
}

export default TripPlanner;