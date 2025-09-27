
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Link } from "react-router-dom";
import companies from "../data/companies.json";
import Autoplay from "embla-carousel-autoplay";
import faq from "../data/faq.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Home() {
  return (


    <>    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white px-4 ">
      <h1 className="text-7xl font-extrabold mb-9 mt-20 drop-shadow-lg  bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent">
        Find Your Dream Job
        <br />
        <span className="flex justify-center">And Get Hierd</span>
      </h1>
      <p className="mb-8 text-3xl  max-w-md text-shadow-md  font-bold tracking-tighter whitespace-nowrap mr-19">
        Find your dream job or post your openings.
      </p>

      <div className="space-x-6">
        <Link
          to="/jobs"
          className="px-8 py-3 bg-green-600 rounded-lg shadow-lg hover:bg-green-700 transition"
        >
          Iam Candidate
        </Link>

        <Link
          to="/post-job"
          className="px-8 py-3 bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition"
        >
          Iam Recruiter
        </Link>
      </div>

      <Carousel
        className="w-full py-10 my-10"
        plugins={[Autoplay({ delay: 2000 })]}
      >
        <CarouselContent className="flex gap-5 sm:gap-20 items-center">
          {companies.map(({ name, id, path }) => {
            return (
              <CarouselItem key={id} className="basis-1/3 sm: basis-1/6">
                <img src={path} alt="" className="h-9 sm:h14 object-contain" />
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>

      <div className="w-full mb-20 mt-4">
        <img src="banner.jpeg" alt="" className="w-full  rounded-sm  " />
      </div>



<h3 className="text-black font-bold text-4xl">FAQ'S</h3>
<p className="mb-10">Here You can find your answer </p>

 <div className="rounded-sm p-4 bg-gradient-to-br from-slate-900 via-zinc-800 to-gray-700 text-white shadow-lg mb-40">


      <Accordion type="multiple" className="w-full">
        {faq.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

</div>
    </div>


   
    </>

  );
}
