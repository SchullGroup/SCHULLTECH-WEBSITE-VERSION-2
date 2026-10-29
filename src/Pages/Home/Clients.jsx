import nnpc from "../../assets/nnpc.png";
import crfn from "../../assets/crfn.png";
import coat from "../../assets/coat.png";
import klover from "../../assets/klover.png";
import Accelerex from "../../assets/Accelerex.png";
import Vomoz from "../../assets/Vomoz.png";
import navy from "../../assets/navy.png";
import Itex from "../../assets/Itex.png";
import Quest from "../../assets/Quest.png";
import marine from "../../assets/marine.png";
import grant from "../../assets/grant.png";
import Kwerty from "../../assets/Kwerty.png";
import regent from "../../assets/regent.png";
import sabre from "../../assets/sabre.png";
import Marquee from "../../components/anim/Marquee";
import RevealText from "../../components/anim/RevealText";

export default function Clients() {
  const clients = [
    nnpc,
    crfn,
    marine,
    klover,
    Accelerex,
    Vomoz,
    navy,
    Itex,
    Quest,
    coat,
    grant,
    Kwerty,
    regent,
    sabre,
  ];

  return (
    <div className="py-[97px] bg-white">
      <RevealText
        as="p"
        className="text-center lg:text-[38px] text-[24px] text-[#373737] font-semibold mb-12"
      >
        Some of Our Clients
      </RevealText>

      <div className="relative overflow-hidden w-full max-w-7xl mx-auto">
        <div className="absolute left-0 top-0 h-full w-16 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-16 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        <Marquee duration={30}>
          {clients.map((logo, index) => (
            <div
              key={index}
              className="lg:h-[110px] h-[70px] lg:w-[150px] w-[50px] mr-10 flex items-center justify-center"
            >
              <img
                src={logo}
                alt={`client-${index}`}
                className="h-full object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
