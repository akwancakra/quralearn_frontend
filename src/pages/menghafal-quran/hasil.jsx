import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";

export default function MenghafalQuranHasil() {
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Menghafal Qur'an | QuraLearn";
    }, []);

    return (
        <>
            <Navbar />

            <section className="container mx-auto mb-4 mt-14 p-2 sm:mb-6 sm:p-0">
                <div className="flex-col flex justify-between items-center sm:items-start sm:flex-row">
                    <div />
                    <div className="text-center flex flex-col items-center mb-2 sm:mb-5">
                        <p className="font-poppins font-semibold max-w-3xl text-2xl md:text-4xl">
                            Menghafal 4 Surah
                        </p>
                        <p className="text-primary-green">Selesai</p>
                    </div>
                    <Link
                        to="/menghafal-quran"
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
                            <thead className="text-center">
                                <tr>
                                    <th className="text-base">Surah</th>
                                    <th className="text-base">Durasi</th>
                                </tr>
                            </thead>
                            <tbody className="text-center">
                                {/* row 1 */}
                                <tr className="hover">
                                    <td className="min-w-[100px]">
                                        Al-Ma'idah
                                    </td>
                                    <td>1 Jam 12 Menit</td>
                                </tr>
                                {/* row 2 */}
                                <tr className="hover">
                                    <td className="min-w-[100px]">
                                        Ali-'Imran
                                    </td>
                                    <td>59 menit 23 Detik</td>
                                </tr>
                                {/* row 3 */}
                                <tr className="hover">
                                    <td className="min-w-[100px]">An-Nisa'</td>
                                    <td>1 Jam 2 Menit</td>
                                </tr>
                                <tr className="hover">
                                    <td className="min-w-[100px]">An-An'am</td>
                                    <td>1 Jam 2 Menit</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="border border-gray-300 rounded-md px-6 py-4 mb-3 sm:mb-5">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs sm:text-sm">Akwan Cakra</p>
                            <p className="font-semibold font-poppins text-sm sm:text-lg">
                                4 Surah
                            </p>
                        </div>
                        <div>
                            <p className="text-xs sm:text-sm text-end">
                                27 Februari
                            </p>
                        </div>
                    </div>
                    <div className="divider" />
                    <div>
                        <p>Rangkuman</p>
                        <div className="sm:flex justify-around items-center mb-3">
                            <div className="text-center my-5 sm:my-0">
                                <p className="text-sm">Durasi</p>
                                <p className="font-semibold font-poppins text-primary-green text-4xl">
                                    3 Jam 1 Menit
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
