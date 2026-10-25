import CarouselItem from "./CarouselItem";

export default function CarouselContainer () {
    return (
        <div className="flex flex-col items-start align-start p-[10px]"> 
            <div className="grid grid-cols-5 gap-5 h-full w-full grow gap-x-[10px]">
            <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem />
            <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem />
            <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem />
            <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem /> <CarouselItem />
            </div>
        </div>
    )
}