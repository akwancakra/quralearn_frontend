import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";

// ASSETS
import memphisCircle from "../../assets/images/assets/eclipse.png";

export default function QotdCreate() {
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Quotes of the day | QuraLearn";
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
                        <div className="min-h-[500px] max-h-[550px] w-full max-w-[400px] flex justify-center items-center bg-white rounded-2xl overflow-hidden" />
                    </div>
                    <div className="flex justify-center gap-2 mt-5 pb-5 text-white">
                        <Link
                            to="/qotd"
                            className="btn bg-primary-ulgreen text-primary py-2 px-3 h-fit min-h-fit text-sm hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        >
                            Batalkan
                        </Link>
                        <button
                            onClick={showModal}
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Bagikan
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
