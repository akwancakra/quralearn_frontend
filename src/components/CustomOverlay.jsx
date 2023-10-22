import PropTypes from "prop-types";
import { useRef, useState } from "react";

export default function CustomOverlay({ visible = false }) {
    const dotsRef = useRef(null);
    const [dots, setDots] = useState("...");

    // useEffect(() => {
    //     const dotsElement = dotsRef.current;
    //     if (dotsElement) {
    //         // Mengatur interval untuk menambah dan menghapus titik-titik
    //         const interval = setInterval(() => {
    //             if (dots.length < 3) {
    //                 setDots(dots + ".");
    //             } else {
    //                 setDots(".");
    //             }
    //         }, 2500); // Atur interval sesuai keinginan Anda

    //         dotsElement.addEventListener("animationiteration", () => {
    //             // Jika animasi selesai, hentikan interval
    //             clearInterval(interval);
    //             dotsElement.style.animation = "none";
    //         });
    //     }
    // }, [dots]);

    return (
        <div
            className={`${
                !visible ? "hidden invisible " : ""
            }fixed top-0 left-0 w-full h-full bg-transparent z-[100]`}
        >
            <div className="w-full h-full bg-gray-900 bg-opacity-50 flex justify-center items-center">
                <div className="text-white text-center flex flex-col justify-center items-center">
                    <div className="loading loading-ring loading-md"></div>
                    <p className="mt-2 animated-text">
                        Tunggu sebentar
                        <span ref={dotsRef}>{dots}</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

CustomOverlay.propTypes = {
    visible: PropTypes.bool.isRequired,
};
