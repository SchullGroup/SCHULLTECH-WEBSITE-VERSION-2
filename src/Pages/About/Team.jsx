import Kenny from "../../images/kenny.jpeg";
import Barakat from "../../images/Barakat.png";
import Miracle from "../../images/Miracle.png";
import mike from "../../images/michael-og.png";
import seye from "../../images/Seye.png";
import sampson from "../../images/Sampson.png";
import Olamide from "../../images/Olamide.png";
import uyanna from "../../images/uyanna.png";
import ebun from "../../images/Ebun.png";
import funmi from "../../images/funmi.png";
import defaultDp from "../../images/default.png";

function Team() {
    const teamInfo = [
    {
      img: Kenny,
      name: "Kenny Oseni",
      position: "Executive Director",
      color: "",
    },
    // {
    //   img: defaultDp,
    //   name: "Jide Ogunjobi",
    //   position: "Chief Technology Officer",
    //   color: "#CABDDB",
    // },
    {
      img: ebun,
      name: "Ebunoluwa Akinola",
      position: "Business Operations Manager",
      color: "#B2DBFA",
    },
    {
      img: seye,
      name: "Oluseye Onigbinde",
      position: "Lead Project Manager",
      color: "#CABDDB",
    },
    // {
    //   img: defaultDp,
    //   name: "Joseph Braide",
    //   position: "Software Development Lead",
    //   color: "#CABDCB",
    // },
    {
      img: mike,
      name: "Michael Ukpong",
      position: "Frontend Engineer",
      color: "#D5BBB1",
    },
    {
      img: uyanna,
      name: "Michael Uyanna",
      position: "Frontend Engineer",
      color: "#CABDDB",
    },
    {
      img: sampson,
      name: "Sampson Ilenikhena",
      position: "Lead Backend Engineer",
      color: "#B2DBFA",
    },
    {
      img: Barakat,
      name: "Barakat Oyebamiji",
      position: "Backend Engineer",
      color: "#CABDDB",
    },
    // {
    //   img: defaultDp,
    //   name: "Abdullah Jamiu",
    //   position: "Backend Engineer",
    //   color: "#CABDDB",
    // },
    {
      img: Olamide,
      name: "Olamide Samuel",
      position: "Product Designer Lead",
      color: "#F4A97B",
    },
    // {
    //   img: defaultDp,
    //   name: "Joy Elias",
    //   position: "Product Designer",
    //   color: "#CABDDB",
    // },
    {
      img: Miracle,
      name: "Miracle Ebalukhota",
      position: "Business Development Officer",
      color: "#D5BBB1",
    },
    {
      img: funmi,
      name: "Oluwafunmilayo Ajao",
      position: "Administrative Assistant",
      color: "#D5BBB1",
    },
  ];

  return (
    <>
      <section className="w-full px-4 py-8">
        <div className="max-w-[800px] mx-auto pb-8">
          <div className="flex flex-col justify-center  mx-auto pt-8 text-center">
            <h2 className="font-bold lg:text-4xl text-2xl text-[##373737]">
              Our Team Members
            </h2>
            <p className="pt-6 text-gray-600 ">
              At Schulltech, we believe that a solid team is made of
              well-rounded individuals. We can only provide top-notch services
              for you without initial self investment. This is why we cultivate
              a collaborative and stimulating work culture of diligence,
              respect, integrity and quality. Every member of our team is
              committed to doing what is right for the client.
            </p>
            <p className="pt-2 text-gray-600">
              We are confident in our capacity to bridge the gap between our
              clients’ present state and their potential.
            </p>
            <p className="pt-2 text-gray-600">
              A Sneak Peek at some of our people…
            </p>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto ">
          <div className="grid md:grid-cols-4 gap-8 pt-4">
            {teamInfo.map((info, index) => {
              const { img, name, position, color } = info;
              return (
                <div
                  key={index}
                  style={{ background: `${color}` }}
                  className="lg:w-[235px] lg:h-[305px] h-[450px] relative overflow-hidden"
                >
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="grid place-items-center absolute pt-[65px] bottom-0 right-1/2 w-full translate-x-1/2 bg-gradient-to-b from-[#61616100] via-[#2727276f] to-[#272727]">
                    <div className=" w-full text-center grid place-items-center backdrop-blur-sm pb-[17px] pt-2">
                      <p className="font-bold text-lg leading-6 text-white mb-1">
                        {name}
                      </p>
                      <div className="bg-[#0EA3BA] text-white rounded py-[5px] px-3 text-center text-xs w-fit font-medium">
                        <p className="">{position}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;
