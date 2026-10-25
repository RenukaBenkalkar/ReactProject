import ListItemInfo from "./ListItemInfo";

export default function ListItem () {
    return (
        <div className="flex flex-col rounded-md border-black border h-[280px] grow bg-mauve-200">
            <div className= "grow"></div> 
            <ListItemInfo />
        </div>
    )
}