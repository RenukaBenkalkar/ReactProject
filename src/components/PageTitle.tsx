export default function PageTitle(props: { destination: string }) {
  return (
    <h6 className="text-3xl self-center font-bold p-[10px] bg-[#F5E9D8]">
      While you're visiting {props.destination}...
    </h6>
  );
}
