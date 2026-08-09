import {useState} from "react";


export default function Carousel() {
    const images = [
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    ];

    const [current, setCurrent] = useState(0);

    const next = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const getPosition = (index) => {
        const offset =
            (index - current + images.length) % images.length;

        if (offset === 0) {
            return `
        z-30
        scale-100
        translate-x-0
        opacity-100
      `;
        }

        if (offset === 1) {
            return `
        z-20
        scale-90
        translate-x-[110px]
        sm:translate-x-[150px]
        md:translate-x-[260px]
        opacity-80
      `;
        }

        if (offset === images.length - 1) {
            return `
        z-20
        scale-90
        -translate-x-[110px]
        sm:-translate-x-[150px]
        md:-translate-x-[260px]
        opacity-80
      `;
        }

        return `
      z-10
      scale-75
      opacity-0
      pointer-events-none
    `;
    };

    return (
        <section
            className="relative flex items-center justify-center w-full h-[280px] sm:h-[350px] md:h-[400px] overflow-hidden">
            {/* Glow */}
            <div className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full bg-purple-600/20 blur-3xl"/>

            {images.map((image, index) => (
                <div
                    key={index}
                    onClick={next}
                    className={`
            absolute
            cursor-pointer
            transition-all
            duration-700
            ease-in-out
            ${getPosition(index)}
          `}
                >
                    <div
                        className={`
              overflow-hidden
              rounded-2xl
              sm:rounded-3xl
              border
              backdrop-blur-xl
              bg-[#050816]/60
              ${
                            current === index
                                ? "border-purple-500/40 shadow-[0_0_50px_rgba(168,85,247,0.35)]"
                                : "border-purple-500/10"
                        }
            `}
                    >
                        <img
                            src={image}
                            alt={`Imagen ${index + 1}`}
                            className="
                w-[140px]
                h-[200px]
                sm:w-[180px]
                sm:h-[260px]
                md:w-[240px]
                md:h-[320px]
                object-cover
              "
                        />
                    </div>
                </div>
            ))}
        </section>
    );


}
