import CarouselItemInfo from "./CarouselItemInfo";

export default function CarouselItem () {
    return (
        <div className="flex flex-col rounded-md border-black border h-[280px] grow bg-mauve-200">
            <div className= "grow"></div> 
            <CarouselItemInfo />
        </div>
    )
}