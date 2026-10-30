// import PageWrapper from "../components/PageWrapper";

// function ActivitySearch() {
//   return (
//     <div>
//       <PageWrapper />
//     </div>
//   );
// }

// export default ActivitySearch;

import EventsCard from "../components/EventsCard";
import EventsList from "../components/EventList";
function ActivitySearch() {
//     const events = [
//   {
//     id: "1",
//     name: "Leeds Music Festival",
//     date: "2026-11-14",
//     time: "18:00",
//     city: "Leeds",
//     venue: "Temple Newsam",
//     price: 35
    
//   },
//   {
//     id: "2",
//     name: "Comedy Night",
//     date: "2026-11-18",
//     time: "19:30",
//     city: "Leeds",
//     venue: "City Varieties Music Hall",
//     price: 20
   
//   },
//   {
//     id: "3",
//     name: "Live Theatre Show",
//     date: "2026-11-22",
//     time: "19:00",
//     city: "Leeds",
//     venue: "Leeds Grand Theatre",
//     price: 45
    
//   },
//   {
//     id: "4",
//     name: "Art and Culture Exhibition",
//     date: "2026-11-25",
//     time: "11:00",
//     city: "Leeds",
//     venue: "Leeds Art Gallery",
//     price: 10
//   },
// ];
    return (
        // <EventsCard event={events} />
        <EventsList />
        // //events.map(event => (
        //       <EventsCard event={event} />
        //     ))
    );
}

export default ActivitySearch;

