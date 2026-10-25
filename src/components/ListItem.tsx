import ListItemInfo from "./ListItemInfo";

export default function ListItem(props: {
  name: "string";
  date: "sting";
  time: "string";
  cost: "string";
  location: "string";
}) {
  return (
    <div className="flex flex-col rounded-md border-black border h-[280px] grow bg-mauve-200">
      <div className="grow"></div>
      <div className="rounded-b-md border-black border-t h-[30px] justify-center bg-[#D97955] p-[2px] flex">
        {props.name} | {props.date}
      </div>
    </div>
  );
}
