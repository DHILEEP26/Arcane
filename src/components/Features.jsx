import { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({
  src,
  title,
  description,
  image,
  isVideo = true,
}) => {
  return (
    <div className="relative size-full">
      {isVideo ? (
        <video
          src={src}
          loop
          muted
          autoPlay
          className="absolute left-0 top-0 size-full object-cover object-center"
        />
      ) : (
        <img
          src={src}
          alt="Background"
          className="absolute left-0 top-0 size-full object-cover object-center"
        />
      )}
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>

        {image && (
          <div className="mt-4 flex justify-end">
            <img
              src={image}
              alt={typeof title === "string" ? title : "Feature"}
              className="max-h-24 md:max-h-32 w-auto object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
};

const Features = () => (
  <section className="bg-black pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-32">
        <p className="font-circular-web text-lg text-blue-50">
          Icons of the Arcane
        </p>
        <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
          From legendary heroes to feared anti-heroes, each character is chosen
          for their power, story, and the mark they left on the anime universe.
        </p>
      </div>

      <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
        <BentoCard
          src="videos/feature-1.mp4"
          title={
            <>
              radia<b>n</b>t
            </>
          }
          description="A convergence of iconic anime heroes and villains, united across worlds in a single curated universe."
        />
      </BentoTilt>
      <div className="grid h-[200vh] w-full grid-cols-2 grid-rows-3 gap-7">
        <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
          <BentoCard
            src="videos/feature-2.mp4"
            title={
              <>
                zen<b>i</b>tsu
              </>
            }
            description="A lightning-born swordsman who masks overwhelming power behind fear—awakening true strength when instinct takes over."
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
          <BentoCard
            src="videos/feature-3.mp4"
            title={
              <>
                ber<b>u</b>
              </>
            }
            description="Born as a ruthless predator, reborn as absolute loyalty—Beru is raw power shaped by devotion and dominance."
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
          <BentoCard
            src="videos/feature-4.mp4"
            title={
              <>
                er<b>e</b>n
              </>
            }
            description="From hopeful hero to feared villain, Eren&#39;s pursuit of freedom reshaped the world through destruction."
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <BentoCard
            src="videos/feature-6.jpeg"
            isVideo={false}
            title={
              <>
                E<b>R</b>win
              </>
            }
            description="Through resolve and sacrifice, Erwin turned fear into courage and soldiers into legends."
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <BentoCard
            src="videos/feature-5.mp4"
            title={
              <>
                su<b>k</b>una
              </>
            }
            description="The King of Curses—Sukuna rules through fear, brutality, and absolute power with no loyalty but himself."
          />
        </BentoTilt>
      </div>
    </div>
  </section>
);

export default Features;
