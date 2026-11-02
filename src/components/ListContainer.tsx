import ListItem from "./ListItem";

export default function ListContainer(props: {
  items: {
    name: string;
    date: string;
    time: string;
    cost: string;
    location: string;
    image: string;
  }[];
}) {
  return (
    <div className="flex flex-col items-start align-start p-[10px]">
      <ul className="grid grid-cols-5 gap-5 h-full w-full grow gap-x-[10px]">
        {props.items.map((item) => {
          return (
            <ListItem
              name={item.name}
              date={item.date}
              time={item.time}
              cost={item.cost}
              location={item.location}
              image={item.image}
            />
          );
        })}
      </ul>
    </div>
  );
}
