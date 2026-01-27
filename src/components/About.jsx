import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Welcome to ARCANE
        </p>

        <AnimatedTitle
          title="Enter the <b>A</b>rcane Realm <br /> Where legends are <b>b</b>orn"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>
            ARCANE is more than a collection — it’s a curated anime universe
            where iconic characters, unforgettable stories, and personal taste
            come together.
          </p>
          <p className="text-gray-500">
            Explore legendary heroes, dark anti-heroes, and rare characters
            across worlds, all handpicked to reflect the anime that shaped you.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/about.jpg"
            alt="Arcane World Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
