import Container from "../Container";
import Image from "../Image";
import bannerLogo from "../../assets/bannerLogo.png";
import Button from "../Button";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <section className="py-68 md:bg-[url('/src/assets/Banner.png')] md:py-[450px] bg-no-repeat bg-cover bg-center">
      <Container>
        <div className="md:mt-[150px] mt-15 absolute top-[50px]">
          <Image imgSrc={bannerLogo} className={"w-25 md:w-fit mb-4"} />
          <h1 className="md:text-[72px] text-4xl font-openSan font-extrabold md:leading-[98px] text-[#192239] md:w-[680px] w-[300px]">
            We Are Digital<span className="text-[#FF7628]"> Marketing </span>
            Agency
          </h1>
          <p className="md:text-xl text-sm font-papi md:leading-9 leading-6 text-[#6C7D93] pt-5 w-[280px] md:w-[600px]">
            Use customer data to build great and solid product experiences that
            convert. Digital marketing’s development has changed the way brands
            and businesses use technology for marketing.
          </p>
          <Link to={"/benifit"}>
            <Button className={"font-bold mt-7.5"} btnText={"Get Free Quoto"} />
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
