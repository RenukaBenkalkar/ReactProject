import CarouselItem from "./CarouselItem";
import CarouselTitle from "./CarouselTitle";

export default function CarouselContainer () {
    return (
        <div>
        <div className="flex flex-col items-start align-start bg-white w-screen min-h-80 m-10"> 
            <CarouselTitle />
            <CarouselItem />
        </div>
        <div className="flex flex-col items-start align-start bg-white w-screen min-h-80 m-10"> 
            <CarouselTitle />
            <CarouselItem />
        </div>
        </div>
    )
}