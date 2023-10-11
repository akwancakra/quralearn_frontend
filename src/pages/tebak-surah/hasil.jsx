import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";

export default function TebakSurahHasil() {
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";
    }, []);

    return (
        <>
            <Navbar />

            <section className="container mx-auto mb-6 mt-14 p-2 sm:p-0">
                <div className="flex-col flex justify-between items-center sm:items-start sm:flex-row">
                    <div />
                    <div className="text-center flex flex-col items-center mb-2 sm:mb-5">
                        <p className="font-poppins font-semibold max-w-3xl text-2xl md:text-4xl">
                            Juz 1, Juz 29 &amp; Juz 30
                        </p>
                        <p className="text-primary-green">Selesai</p>
                    </div>
                    <Link
                        to="/tebak-surah"
                        className="btn btn-primary text-white py-2 px-3 mb-5 text-sm w-fit h-fit min-h-fit sm:mb-0"
                    >
                        Lewati
                    </Link>
                </div>
                <div>
                    <p className="font-poppins font-semibold text-xl mb-3">
                        Rangkuman
                    </p>
                    <div className="overflow-x-scroll overflow-hidden rounded-lg border border-gray-300 sm:overflow-x-hidden mb-5">
                        <table className="table sm:table-fixed">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th className="text-base">Juz</th>
                                    <th className="text-base">Kecepatan</th>
                                    <th className="text-base">Ketepatan</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* row 1 */}
                                <tr className="hover">
                                    <td className="min-w-[100px]">Juz 1</td>
                                    <td>Baik</td>
                                    <td>Cukup baik</td>
                                </tr>
                                {/* row 2 */}
                                <tr className="hover">
                                    <td className="min-w-[100px]">Juz 29</td>
                                    <td>Cukup</td>
                                    <td>Kurang</td>
                                </tr>
                                {/* row 3 */}
                                <tr className="hover">
                                    <td className="min-w-[100px]">Juz 30</td>
                                    <td>Baik</td>
                                    <td>Cukup</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="border border-gray-300 rounded-md px-6 py-4 mb-5">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs sm:text-sm">Akwan Cakra</p>
                            <p className="font-semibold font-poppins text-sm sm:text-lg">
                                Juz 1, Juz 29 &amp; Juz 30
                            </p>
                        </div>
                        <div>
                            <p className="text-xs sm:text-sm text-end">
                                27 Februari
                            </p>
                            <p className="font-semibold font-poppins text-sm sm:text-lg text-end">
                                Selesai
                            </p>
                        </div>
                    </div>
                    <div className="divider" />
                    <div>
                        <p>Rangkuman</p>
                        <div className="sm:flex justify-around items-center mb-3">
                            <div className="text-center my-5 sm:my-0">
                                <p className="text-sm">Kecepatan</p>
                                <p className="font-semibold font-poppins text-primary-green text-4xl">
                                    Baik
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm">Ketepatan</p>
                                <p className="font-semibold font-poppins text-primary-green text-4xl">
                                    Cukup Baik
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-2">
                    <p className="font-semibold">Bagikan</p>
                    <button
                        onClick={showModal}
                        className="btn bg-primary-ulgreen text-primary py-3 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 text-primary-green"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                            />
                        </svg>
                    </button>
                </div>
            </section>

            {modalVisible && <ShareModal hideModal={hideModal} />}

            <Footer />
        </>
    );
}
