export default function ListItem(props: {
  name: string;
  date: string;
  time: string;
  cost: string;
  location: string;
  image: string;
}) {
  return (
    <div className="flex flex-col rounded-md border-black border h-[280px] grow bg-mauve-200">
      <div
        style={{ backgroundImage: `url(${props.image})` }}
        className={`grow bg-contain rounded-md `}
      ></div>
      <div className="rounded-b-md border-black border-t h-[30px] justify-center bg-[#D97955] p-[2px] flex">
        {props.name} | {props.date}
      </div>
    </div>
  );
}
