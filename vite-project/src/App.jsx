import React from "react";
import Nav from "./Components/nav";
import Sectoin1 from "./Components/Sectoin1";
import Partners from "./Components/Partners";
import Section2 from "./Components/section2";
import Card from "./Components/section3";

import Lesson from "./assets/Lesson.png";
import Webinar from "./assets/Webinar.png";
import Online from "./assets/Online.png";
import Shared from "./assets/Shared.png";
import Typ from "./assets/Typ.png";
import House from "./assets/House.png";
import Podcast from "./assets/Podcast.png";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div>
      <Nav />
      <Sectoin1 />
      <section className="py-10 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Partners 
            image={Shared}
            title="Speaking"
            description={
              <>
                Improve your English skills and confidence. <br />
                Live classes and interactive lessons online. <br />
                20% extra free for a limited time only
                <br />
                <br />
                Learn English online and improve your <br />
                skills through our high-quality courses <br />
                and resources – all designed for adult <br />
                language learners.
              </>
            }
            button="Learn more"
            className="bg-[#F9F9F9]"
          />

          <Partners
            image={Typ}
            title="Writing"
            description={
              <>
                One of the most important and extensive <br />
                areas of natural science, the science that <br />
                studies substances, also their composition
              </>
            }
            button="Learn more"
            className="bg-[#F9F9F9]"
          />

          <Partners
            image={House}
            title="Reading"
            description={
              <>
                Perception and response actions of the user <br />
                resulting from the use and/or upcoming use <br />
                of the product, system or service
              </>
            }
            button="Learn more"
            className="bg-[#F9F9F9]"
          />
          <div className="flex-row-reverse">
          <Partners 
            image={Podcast}
            title="Listening"
            description={
              <>
                Here you can find activities to practise <br />
                your listening skills. Listening will help <br />
                you to improve your understanding
              </>
            }
            button="Learn more"
            className="bg-[#F9F9F9]"
          />
          </div>
        </div>
      </section>
      <Section2 />
  <section className="py-12 px-4 max-w-7xl mx-auto">
  <h2 className="text-3xl font-bold text-center mb-10">Pricing</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    <Card
      image={Online}
      title="Self-study online course"
      description={
        <>
          Start learning English online in live classes <br />
          with qualified EC teachers and students <br />
          from all over the world.
        </>
      }
      price="£5.99"
    />
    <Card
      image={Lesson}
      title="Live online classes"
      description={
        <>
          Interactive group classes with expert <br />
          teachers. Free 7-day trial
        </>
      }
      price="£12.99"
    />
    <Card
      image={Webinar}
      title="Personal Tuition"
      description={
        <>
          Online one-to-one English tutoring – enjoy <br />
          our first session for only $1
        </>
      }
      price="£20.99"
    />
  </div>
</section>
      <Footer />
    </div>
  );
};

export default App;
