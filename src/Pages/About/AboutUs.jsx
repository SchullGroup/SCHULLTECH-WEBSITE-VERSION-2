import AboutUsImage from "../../assets/Rectangle53.png";
import MobileImage from "../../assets/Rectangle7x.png";
import { MdOutlineOpenInNew } from "react-icons/md";
import RevealText from "../../components/anim/RevealText";
import RevealImage from "../../components/anim/RevealImage";
import MagneticButton from "../../components/anim/MagneticButton";

function AboutUs() {
  return (
    <>
      <section className="w-full px-4 py-20">
        <div className="max-w-[800px] mx-auto">
          <div className="flex flex-col justify-center  mx-auto  text-center">
            <RevealText className="font-bold lg:text-4xl text-2xl text-[#373737]">
              About Us
            </RevealText>
            <RevealText as="p" delay={0.2} className="pt-8  text-[#01071DB2]">
              We pride ourselves in being the digital business transformation
              partner of choice, utilizing human-centered design and
              customer-focused approach to bring about the disruptive power of
              technology that will help our partners improve their operational
              effectiveness through digital transformation.
            </RevealText>
            <MagneticButton className="flex justify-center w-fit mx-auto">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://drive.google.com/file/d/144OkevuhybBDzN-Tt5QMaxjYUItZ-zab/view?usp=sharing"
                className="w-full mx-auto my-[24px] px-[18px] py-[8px] justify-evenly bg-[#03228F] text-white rounded-[8px] gap-2 flex items-center"
              >
                <p className="whitespace-nowrap">View our Brochure</p>
                <MdOutlineOpenInNew size={20} />
              </a>
            </MagneticButton>
          </div>
        </div>
        <div className="max-w-[1100px] mx-auto pt-16 w-full item-center hidden sm:block">
          <RevealImage src={AboutUsImage} alt="schulltech" imgClassName="w-full" />
        </div>
        <div className="sm:hidden mx-auto pt-8">
          <img className="mx-auto" src={MobileImage} alt="schulltech" />
        </div>
      </section>
    </>
  );
}

export default AboutUs;
