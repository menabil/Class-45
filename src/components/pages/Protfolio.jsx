import Container from "../Container";
import Image from "../Image";
import bannerLogo from "../../assets/bannerLogo.png";
import { useEffect, useRef } from "react";
import mixitup from "mixitup";

const Protfolio = () => {
  const containerRef = useRef(null);
  useEffect(() => {
    if (containerRef.current) {
      mixitup(containerRef.current, {
        animation: {
          duration: 400,
        },
        selectors: {
          target: ".mix",
        },
      });
    }
  }, []);
  return (
    <section className="pt-15">
      <Container>
        <header>
          <Image imgSrc={bannerLogo} className={"w-25 mx-auto mb-4"} />
          <h1 className="md:text-5xl text-4xl font-openSan font-extrabold text-[#192239] text-center">
            Work Showcase
          </h1>

          <div className="hidden md:flex justify-center gap-x-7 py-[45px] text-[#6C7D93] font-semibold text-lg">
            <button
              className="hover:text-[#FF7628] duration-300 cursor-pointer"
              data-filter="all"
            >
              All
            </button>
            <button
              className="hover:text-[#FF7628] duration-300 cursor-pointer"
              data-filter=".bOne"
            >
              Digital Mkt
            </button>
            <button
              className="hover:text-[#FF7628] duration-300 cursor-pointer"
              data-filter=".bTwo"
            >
              Branding
            </button>
            <button
              className="hover:text-[#FF7628] duration-300 cursor-pointer"
              data-filter=".bThr"
            >
              Content Mkt
            </button>
            <button
              className="hover:text-[#FF7628] duration-300 cursor-pointer"
              data-filter=".bFor"
            >
              Social Media Mkt
            </button>
          </div>
        </header>
        <div
          className="flex flex-wrap gap-5 md:flex-row pt-7 md:pt-0"
          ref={containerRef}
        >
          <div className="bg-[#C4C4C4] px-[138px] py-[172px] rounded-[20px] mix bOne"></div>
          <div className="bg-[#C4C4C4] px-[280px] py-[172px] rounded-[20px] hidden md:block mix bTwo"></div>
          <div className="bg-[#C4C4C4] px-[138px] py-[172px] rounded-[20px] mix bTwo"></div>
          <div className="bg-[#C4C4C4] px-[138px] py-[172px] rounded-[20px] md:hidden mix bThr"></div>
          <div className="bg-[#C4C4C4] px-[207px] py-[216px] rounded-[20px] hidden md:block mix bFor"></div>
          <div className="bg-[#C4C4C4] px-[164px] py-[216px] rounded-[20px] hidden md:block mix bThr"></div>
          <div className="bg-[#C4C4C4] px-[185px] py-[216px] rounded-[20px] hidden md:block mix bOne"></div>
        </div>
      </Container>
    </section>
  );
};

export default Protfolio;
