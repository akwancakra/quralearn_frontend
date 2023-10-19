import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";
import Navbar from "../../components/Navbar";

// ASSETS
import imgPreview from "../../assets/images/quran-landing.jpg";
import memphisCircle from "../../assets/images/assets/eclipse.png";
import react1 from "../../assets/images/assets/react (1).png";
import react2 from "../../assets/images/assets/react (2).png";
import react3 from "../../assets/images/assets/react (3).png";
import react4 from "../../assets/images/assets/react (4).png";

export default function FunFactsDetil() {
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Fun facts | QuraLearn";
    }, []);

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
                <section className="container mx-auto p-2 z-10 sm:p-0">
                    <div className="flex justify-between items-center text-center text-white my-5">
                        <Link
                            to="/fun-facts"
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
                            Tahukah kamu
                        </p>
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
                    </div>
                    <div className="flex flex-col justify-center items-center gap-y-3">
                        <img
                            src={imgPreview}
                            alt="Preview image"
                            className="sm:max-w-lg max-h-80 object-cover rounded-lg"
                        />
                        <p className="text-white text-center sm:max-w-2xl">
                            Salah satu hal yang menakjubkan tentang Mekkah
                            adalah bahwa kota ini memiliki ruang sholat yang
                            berada di ketinggian tertinggi di dunia. Bayangkan,
                            kamu bisa beribadah di lantai 120 gedung Abraj Al
                            Bait Towers, yang menjulang hingga 601 meter di atas
                            tanah. Gedung ini juga memiliki jam raksasa yang
                            bisa dilihat dari jarak 25 kilometer. Jam ini
                            memiliki diameter 43 meter dan menunjukkan waktu
                            sholat bagi jamaah. Subhanallah, betapa indahnya
                            pemandangan dari ruang sholat ini.
                        </p>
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
                    <div className="flex justify-end gap-2 pb-5">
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
                <div className="absolute left-16 -bottom-8 -z-10">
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
