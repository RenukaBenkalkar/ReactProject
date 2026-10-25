import CarouselContainer from "./CarouselContainer";
import PageTitle from "./PageTitle";


export default function PageWrapper() {
    return ( 
        <div className="flex flex-col grow bg-[#F5E9D8]">
            <PageTitle />
            <div className="flex flex-row grow bg-[#F5E9D8] p-[10px] gap-[10px]">
             <button className = " font-semibold self-center rounded border p-1 px-6 py-2 bg-[#F5E8D4]">Events</button>
             <button className = " font-semibold self-center rounded border p-1 px-6 py-2 bg-[#F5E8D4]">Activities</button>
            </div>
            <CarouselContainer />
        </div>
    );
}