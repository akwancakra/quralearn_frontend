import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LazyLoadImage } from "react-lazy-load-image-component";

// ASSETS
import backgroundCta from "../../assets/images/mosque_bg.jpg";

// LOCAL ASSETS
import { selectedDataVar } from "../../assets/js/selectedDataState";
import MethodModal from "../../components/modals/MethodModal";
import juzLists from "../../assets/json/L_juzList.json";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import CustomOverlay from "../../components/CustomOverlay";

export default function TebakSurah() {
    const [isProcess, setIsProcess] = useState(false);

    const [modalVisible, setModalVisible] = useState(false);
    const [visibleSurahCount, setVisibleSurahCount] = useState(12);
    const [optionDatas, setOptionDatas] = useState([]);
    const [optionTexts, setOptionTexts] = useState("");

    const navigate = useNavigate();
    const formRef = useRef();

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";
    }, []);

    const showMoreSurahs = () => {
        // Tambah 15 surah pada setiap klik "Lihat Lainnya"
        setVisibleSurahCount((prevCount) => prevCount + 12);
    };

    const getJuzDataById = (juzId) => {
        return juzLists.find((juz) => juz.id === juzId);
    };

    const truncateAndJoin = (data, maxItems) => {
        if (data.length <= maxItems) {
            return data.map((item) => "Juz " + item.id).join(", ");
        } else {
            let truncatedNames;
            const truncatedData = data.slice(0, maxItems);
            truncatedNames = truncatedData.map((item) => item.id).join(", ");
            return truncatedNames + " ...";
        }
    };

    const handleStart = (e) => {
        e.preventDefault();

        // Dapatkan semua checkbox yang dicentang
        const checkedCheckboxes = Array.from(
            formRef.current.querySelectorAll('input[type="checkbox"]:checked')
        );

        const dataSelected = checkedCheckboxes.map((checkbox) => {
            const checkboxId = checkbox.id;

            const juzId = parseInt(checkboxId, 10);
            const juzData = getJuzDataById(juzId);

            return {
                id: juzId,
                surahCount: juzData.surahCount,
                surahStart: juzData.surahStart,
                ayatStart: juzData.ayatStart,
                surahEnd: juzData.surahEnd,
                ayatEnd: juzData.ayatEnd,
                finished: false,
            };
        });

        const optionText =
            dataSelected.length > 0
                ? truncateAndJoin(
                      dataSelected,
                      8 // MAKSIMAL YANG DITAMPILIN DI TOASTER
                  )
                : "Belum memilih";

        const optionData = {
            type: "juz",
            data: dataSelected,
        };

        if (dataSelected.length > 0) {
            setOptionDatas(optionData);
            setOptionTexts(optionText);
            showModal();
        } else {
            showToast();
        }
    };

    const handleMethodChoice = (data) => {
        setIsProcess(true);
        hideModal();

        if (optionDatas?.data?.length > 0) {
            if (data) {
                const currentDate = new Date();
                const formattedDate = currentDate.toISOString();

                const optionData = {
                    ...optionDatas,
                    method: data,
                    quizStart: formattedDate,
                    quizEnd: null,
                    page: "tebak-surah",
                };

                localStorage.setItem(
                    "selectedData",
                    JSON.stringify(optionData)
                );
                selectedDataVar(optionData);

                setIsProcess(false);
                navigate("/tebak-surah/mulai", { state: { accessible: true } });
            }
        }

        setIsProcess(false);
        showToast(optionTexts);
    };

    const showToast = (options = "tidak ada") => {
        toast("Anda memilih", {
            description: options,
            duration: 2500,
        });
    };

    return (
        <>
            <CustomOverlay visible={isProcess} />
            <Navbar />

            <section className="relative h-screen max-h-[600px]">
                <div className="flex justify-center absolute inset-0 -z-10">
                    <LazyLoadImage
                        src={backgroundCta}
                        alt="Al-qur'an background"
                        className="h-full w-full max-w-[2000px] object-cover"
                    />
                </div>
                <div className="text-center absolute inset-0 flex flex-col justify-end items-center bg-gradient-to-t from-gray-800 to-transparent">
                    <div className="mb-10">
                        <p className="text-white font-poppins font-semibold text-2xl md:text-4xl">
                            Tebak Surah
                        </p>
                        <p className="text-gray-300 mb-3">
                            Permainan mengasyikan dengan berdasarkan
                            Al-Qur&apos;an.
                        </p>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-5 mt-10 p-2 max-w-4xl">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Menebak surah
                    </p>
                </div>
                <p className="font-poppins font-semibold text-lg mb-3">
                    Pilih juz
                </p>
                <form ref={formRef} onSubmit={handleStart}>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-5">
                        {juzLists.slice(0, visibleSurahCount).map((juz) => (
                            <div key={juz.id}>
                                <input
                                    id={juz.id}
                                    type="checkbox"
                                    className="hidden peer"
                                />
                                <label
                                    htmlFor={juz.id}
                                    className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                                >
                                    <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base dark:group-hover:text-green-500">
                                        {juz.name}
                                    </p>
                                    <p className="text-sm sm:text-base">
                                        {juz.surahCount} surah
                                    </p>
                                </label>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center gap-2">
                        {visibleSurahCount <= 30 && (
                            <button
                                className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                onClick={showMoreSurahs}
                                type="button"
                            >
                                Tampilkan lebih
                            </button>
                        )}
                        <button className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit">
                            Mulai
                        </button>
                        {/* <Link
                            to="/tebak-surah/mulai"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Mulai
                        </Link> */}
                    </div>
                </form>
            </section>

            <section className="container mx-auto mb-5 mt-10 p-2 max-w-4xl">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Cara bermain
                    </p>
                    <div className="grid col-auto justify-center items-start gap-3 mb-3 container px-2 sm:px-0 sm:grid-cols-3">
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">1</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Pilih Juz yang kamu ingin lakukan tebak surah
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">2</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Klik &quot;Mulai&quot; untuk memulai permainan
                                tebak surah
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">3</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Didalam kamu bisa disajikan teks ayat quran dan
                                inputan jawaban kamu.
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">4</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Tebak surah siap dimainkan, pilihlah jawaban
                                yang menurut kamu benar
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">5</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Setelah selsai kamu akan ditampilkan hasil tebak
                                surah kamu
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">6</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Kamu dapat membagikan hasil menebak surahmu ke
                                sosial media ataupun ke teman-teman mu
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center items-start gap-3 px-3" />
                </div>
            </section>

            {modalVisible && (
                <MethodModal {...{ hideModal, handleMethodChoice }} />
            )}

            <Footer />
        </>
    );
}
