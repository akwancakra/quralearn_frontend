import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useReactiveVar } from "@apollo/client";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";
import { selectedDataVar } from "../../selectedDataState";
import quranMain from "../../L_quran.json";

export default function TebakSurahHasil() {
    const [modalVisible, setModalVisible] = useState(false);
    const [title, setTitle] = useState("");
    const [resultDatas, setResultDatas] = useState([]);
    const location = useLocation();

    const selectedDatas = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const receivedData = location.state;

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    // Fungsi untuk menghapus seluruh data selectedDatas pada useReactiveVar dan localStorage
    const lewatHandler = () => {
        localStorage.removeItem("selectedData");
        selectedDataVar(null);

        navigate("/tebak-surah");
    };

    // Fungsi untuk mengelompokkan data resultDatas
    const groupAyatBySurahRange = () => {
        const groupedAyat = [];

        selectedDatas.data.forEach((range) => {
            const { surahStart, surahEnd } = range;
            const group = resultDatas.filter(
                (ayat) => ayat.surahId >= surahStart && ayat.surahId <= surahEnd
            );

            // Menghitung jumlah ayat yang benar (correct) dan salah (incorrect)
            const correctAyat = group.filter((ayat) => ayat.correct).length;
            const wrongAyat = group.filter((ayat) => !ayat.correct).length;

            const juzLabel = range.id; // Menggunakan range.id sebagai label nomor juz

            groupedAyat.push({
                juz: juzLabel,
                correctAyat, // Menambahkan jumlah ayat benar
                wrongAyat, // Menambahkan jumlah ayat salah
                data: group,
            });
        });

        // Ayat yang tidak termasuk dalam range tertentu (surahStart - surahEnd)
        const ungroupedAyat = resultDatas.filter((ayat) => {
            return !selectedDatas.data.some(
                (range) =>
                    ayat.surahId >= range.surahStart &&
                    ayat.surahId <= range.surahEnd
            );
        });

        // Menambahkan data yang tidak termasuk dalam range
        if (ungroupedAyat.length > 0) {
            groupedAyat.push(ungroupedAyat);
        }

        return groupedAyat;
    };

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";

        if (receivedData) {
            console.log(receivedData.currentAyat, selectedDatas);
            setResultDatas(receivedData.currentAyat);
            setTitle(receivedData.title);
        }
    }, []);

    useEffect(() => {
        if (receivedData) {
            const groupedAyatByJuz = groupAyatBySurahRange();
            console.log(groupedAyatByJuz);
        }
    }, [resultDatas]);

    return (
        <>
            <Navbar />

            <section className="container mx-auto mb-6 mt-14 p-2 sm:p-0">
                <div className="flex-col flex justify-between items-center sm:items-start sm:flex-row">
                    <div />
                    <div className="text-center flex flex-col items-center mb-2 sm:mb-5">
                        <p className="font-poppins font-semibold max-w-3xl text-2xl md:text-4xl">
                            {title}
                        </p>
                        <p className="text-primary-green dark:text-primary-lgreen">
                            Selesai
                        </p>
                    </div>
                    <button
                        className="btn btn-primary text-white py-2 px-3 mb-5 text-sm w-fit h-fit min-h-fit sm:mb-0"
                        type="button"
                        onClick={lewatHandler}
                    >
                        Lewati
                    </button>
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
                            <p className="text-xs sm:text-sm">Pengguna</p>
                            <p className="font-semibold font-poppins text-sm sm:text-lg">
                                {title}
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
                                <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                    Baik
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm">Ketepatan</p>
                                <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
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
                        className="btn bg-primary-ulgreen text-primary py-3 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 text-primary-green dark:text-gray-300"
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
