import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { extractColors } from "extract-colors";
import Tilt from "react-parallax-tilt";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";
import Navbar from "../../components/Navbar";

// ASSETS
import bgLight from "../../assets/images/assets/qotd (9).png";
import memphisCircle from "../../assets/images/assets/eclipse.png";
import react1 from "../../assets/images/assets/react (1).png";
import react2 from "../../assets/images/assets/react (2).png";
import react3 from "../../assets/images/assets/react (3).png";
import react4 from "../../assets/images/assets/react (4).png";

export default function QotdDetil() {
    const [modalVisible, setModalVisible] = useState(false);
    const [textColor, setTextColor] = useState("#0E1111");
    const [bgColor, setBgColor] = useState("#FFFFFF");
    const [bgColorTransparent, setBgColorTransparent] = useState("#FFFFFF");

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Quotes of the day | QuraLearn";

        const options = {
            pixels: 64000,
            distance: 0.5,
            colorValidator: (red, green, blue, alpha = 255) => alpha > 250,
            saturationDistance: 0.2,
            lightnessDistance: 0.2,
            hueDistance: 0.083333333,
        };

        extractColors(bgLight, options)
            .then((res) => {
                const rgbaColor = `rgba(${res[0].red}, ${res[0].green}, ${res[0].blue}, 0.5)`;
                setBgColorTransparent(rgbaColor);
                setBgColor(res[0].hex);
                // console.log(res, rgbaColor);
            })
            .catch(console.error);

        if (bgColor) {
            const calculateBrightness = () => {
                const hex = bgColor.replace("#", "");
                const r = parseInt(hex.substring(0, 2), 16);
                const g = parseInt(hex.substring(2, 4), 16);
                const b = parseInt(hex.substring(4, 6), 16);
                const brightness = (r * 299 + g * 587 + b * 114) / 1000;
                return brightness;
            };

            const isDarkBackground = calculateBrightness() < 128;
            const textColor = isDarkBackground ? "#FFFFFF" : "#0E1111 ";
            setTextColor(textColor);
        }
    }, [bgColor]);

    return (
        <>
            <div className="bg-primary-dgreen min-h-screen z-0 overflow-hidden relative">
                <Navbar classAdds="bg-base-100" />

                <div className="absolute right-16 -top-8 -z-10">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div>
                <div className="absolute left-28 top-44 -z-10">
                    <div className="flex gap-1 mb-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                </div>
                <section className="container mx-auto p-2 z-10 sm:p-0">
                    <div className="flex justify-between items-center text-center text-white my-5">
                        <Link
                            to="/qotd"
                            className="btn bg-primary-ulgreen justify-center text-primary py-2 px-2 text-sm h-fit min-h-fit me-2 hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-4 h-4 text-primary-green dark:text-gray-300"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </Link>
                        <p className="font-poppins font-semibold text-lg sm:text-2xl">
                            Allah maha mengetahui dalam segala aspek
                        </p>
                        <div />
                    </div>
                    <div className="flex flex-col justify-center items-center gap-y-3">
                        <div
                            className="min-h-[500px] max-h-[550px] sm:min-w-[300px] max-w-[400px] backdrop-blur-md flex justify-center items-center rounded-2xl overflow-hidden"
                            style={{
                                backgroundColor: bgColorTransparent,
                            }}
                        >
                            <LazyLoadImage
                                src={bgLight}
                                alt="Preview image"
                                className="w-full"
                                draggable={false}
                            />
                            <div className="absolute text-center min-h-[500px] max-h-[550px] sm:min-w-[300px] max-w-[400px] flex justify-center !items-center">
                                <p className="font-semibold font-poppins text-center text-lg sm:text-2xl">
                                    <span
                                        className="backdrop-blur"
                                        style={{
                                            backgroundColor: bgColorTransparent,
                                            color: textColor,
                                        }}
                                    >
                                        Jangan lupa sholat asdsa dasdsa dsa dsad
                                        sad asd asd asd sad asdasd asd asd s
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="mb-3">
                            <p className="text-white text-center font-semibold font-poppins text-xl mb-2">
                                Reaksi
                            </p>
                            <div className="flex gap-3">
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react1}
                                        alt="Reaction 1"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white dark:bg-gray-800 rounded-full transition max-w-none duration-75 ease-in-out overflow-visible"
                                    />
                                </Tilt>
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react2}
                                        alt="Reaction 2"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white rounded-full max-w-none overflow-visible dark:bg-gray-800"
                                    />
                                </Tilt>
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react3}
                                        alt="Reaction 3"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white rounded-full max-w-none overflow-visible dark:bg-gray-800"
                                    />
                                </Tilt>
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react4}
                                        alt="Reaction 4"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white rounded-full max-w-none overflow-visible dark:bg-gray-800"
                                    />
                                </Tilt>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 pb-5 text-white">
                        <div className="flex justify-center items-center gap-2">
                            <p className="font-semibold">Bagikan</p>
                            <button
                                onClick={showModal}
                                className="btn bg-primary-ulgreen text-primary py-2 px-2 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-4 h-4 text-primary-green dark:text-gray-300"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                                    />
                                </svg>
                            </button>
                        </div>
                        <button className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit">
                            Selanjutnya
                        </button>
                    </div>
                </section>
                <div className="absolute right-14 bottom-24 -z-10">
                    <div className="flex gap-1 mb-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                </div>
                <div className="absolute left-24 bottom-16 -z-10">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div>
            </div>

            {modalVisible && <ShareModal hideModal={hideModal} />}
        </>
    );
}
