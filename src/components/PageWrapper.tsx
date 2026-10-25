import CarouselWrapper from "./CarouselWrapper";
import PageTitle from "./PageTitle";

export default function PageWrapper() {
    return ( 
        <div className="flex flex-col grow bg-[#F5E9D8] h-screen w-screen items-center">
            <PageTitle />
            <CarouselWrapper />
        </div>
    );
}