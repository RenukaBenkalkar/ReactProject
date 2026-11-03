import AttrationList from "./AttrationList";
import EventsList from "./EventList";
import VenueList from "./VenueList";

export default function ActivityType(props) {
  if (props.loading === true) {
    return <div>Loading...</div>;
  }
  if (props.searching === "Attractions") {
    return <AttrationList currentTrip={props.trip} />;
  }

  if (props.searching === "Venues") {
    return <VenueList currentTrip={props.trip} />;
  }

  return <EventsList currentTrip={props.trip} />;
}
