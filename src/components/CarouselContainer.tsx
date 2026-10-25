import CarouselItem from "./CarouselItem";
import CarouselTitle from "./CarouselTitle";

export default function CarouselContainer () {
    return (
        <>
        <div className="flex flex-col items-start align-start bg-white min-h-[300px] border rounded-md p-[10px]" > 
            <CarouselTitle />
            <div className="flex flex-row min-h-[300px] w-full gap-x-[10px]"><CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /></div>
        </div>
        <div className="flex flex-col items-start align-start bg-white min-h-[300px] border rounded-md p-[10px]" > 
            <CarouselTitle />
            <div className="flex flex-row min-h-[300px] w-full gap-x-[10px]"><CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /></div>
        </div>
        </>
    )
}