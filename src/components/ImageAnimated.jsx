import { useRef } from "react";
import { TweenMax, Power2 } from "gsap";
import PropTypes from "prop-types";
import Tilt from "react-parallax-tilt";

export default function ImageAnimated({ image }) {
    const imageRef = useRef(null);

    // buat fungsi untuk animasi gambar
    const animateImage = () => {
        // panggil TweenMax dengan parameter target, durasi, nilai akhir, easing, dan callback
        TweenMax.to(imageRef.current, 1.5, {
            y: -400,
            opacity: 0,
            ease: Power2.easeOut,
            onComplete: () => {
                // reset nilai properti gambar setelah animasi selesai
                TweenMax.set(imageRef.current, {
                    y: 0,
                    opacity: 1,
                });
            },
        });
    };

    return (
        <Tilt scale={1.2} tiltMaxAngleX={25} tiltMaxAngleY={25}>
            <img
                src={image}
                ref={imageRef}
                alt="Reaction 1"
                className="w-12 sm:w-16 p-2 cursor-pointer bg-white dark:bg-gray-800 rounded-full transition max-w-none duration-75 ease-in-out overflow-visible"
                onClick={animateImage}
            />
        </Tilt>
    );
}

ImageAnimated.propTypes = {
    image: PropTypes.string.isRequired,
};
