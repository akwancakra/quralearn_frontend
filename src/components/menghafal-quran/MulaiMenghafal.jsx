import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// ASSETS
import memphisCircle from "../../assets/images/assets/eclipse.png";
import quranMain from "../../L_quran.json";
import SettingsModal from "../modals/SettingsModal";

export default function MulaiMenghafal({
    currentData,
    nextSurahHandler,
    type,
    setDoneAll,
    getNextUnfinishedSurahByJuz,
    getNextUnfinishedAyat,
    currentAyat,
    setCurrentAyat,
    setCurrentSurahName,
    getSurahName,
}) {
    // const [currentAyat, setCurrentAyat] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingButton, setLoadingButton] = useState(true);
    const [ayatDatas, setAyatDatas] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioUrl, setAudioUrl] = useState("");
    const [currentAyatId, setCurrentAyatId] = useState(0);
    const [repeats, setRepeats] = useState(0);
    const [showAyatPerPage, setShowAyatPerPage] = useState(1);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const nextAyatHandler = () => {
        setIsLoading(true);
        setLoadingButton(true);

        try {
            nextSurahHandler(currentAyatId);

            // DAPETIN SURAH PERTAMA PADA JUZ
            // console.log("=====================", nextUnfinishedAyat);

            // if (type == "juz") {
            //     const nextUnfinishedAyat = getNextAyat();

            //     if (nextUnfinishedAyat) {
            //         const surah = getNextUnfinishedSurahByJuz();
            //         const nextAyat = getNextUnfinishedAyat(surah.ayats);

            //         // LANGSUNG DAPETIN
            //         const currAyat = getSurahAndAyatById(
            //             surah?.surahId,
            //             nextAyat?.number
            //         );

            //         // console.log(surah, nextAyat, currAyat);

            //         if (currAyat) {
            //             setAudioUrl(currAyat.audio.primary);
            //             setCurrentAyatId(currAyat.number.inSurah);
            //             setAyatDatas(currAyat);
            //             setIsLoading(false);
            //             setLoadingButton(false);
            //         }
            //     }
            // } else if (type == "surah") {
            //     const nextAyat = getNextUnfinishedAyat(currentAyat);

            //     // LANGSUNG DAPETIN
            //     const currAyat = getSurahAndAyatById(
            //         currentData?.id,
            //         nextAyat?.number
            //     );

            //     // console.log(currAyat);
            //     if (currAyat) {
            //         setAudioUrl(currAyat.audio.primary);
            //         setAyatDatas(currAyat);
            //         setIsLoading(false);
            //         setLoadingButton(false);
            //     }
            // }
        } catch (error) {
            // Handle error jika terjadi kesalahan pada nextSurahHandler
            console.error("Error in nextSurahHandler:", error);
        } finally {
            // Matikan isLoading setelah 3 detik
            setTimeout(() => {
                setLoadingButton(false);
            }, 500);

            setIsLoading(false);
        }
    };

    // BUAT DAPETIN AYAT PADA SURAH TERTENTU
    const getSurahAndAyatById = (surahId, ayatId) => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        // Temukan surah dengan surahId yang sesuai
        const surah = quranMain.data.find((item) => item.number === surahId);

        if (!surah) {
            return null; // Surah tidak ditemukan
        }

        // Temukan ayat dengan ayatId yang sesuai dalam surah tersebut
        const ayat = surah.verses.find(
            (verse) => verse.number.inSurah === ayatId
        );
        ayat.quizStart = formattedDate;

        if (!ayat) {
            return null; // Ayat tidak ditemukan dalam surah
        }

        return ayat;
    };

    useEffect(() => {
        if (type == "surah") {
            // Pastikan currentAyat tidak kosong dan currentSurah berubah

            // NGECEK DULU ADA DATA DI DALEM CURRENTAYAT GA
            if (currentAyat && currentAyat.length >= 0) {
                const nextAyat = getNextUnfinishedAyat(currentAyat);

                // LANGSUNG DAPETIN
                const currAyat = getSurahAndAyatById(
                    currentData?.id,
                    nextAyat?.number
                );

                // console.log(currAyat);
                if (currAyat) {
                    setAudioUrl(currAyat.audio.primary);
                    setAyatDatas(currAyat);
                    setIsLoading(false);
                    setLoadingButton(false);
                }
            }
        } else {
            // NGECEK DULU ADA DATA DI DALEM CURRENTAYAT GA
            if (currentAyat && currentAyat.length >= 0) {
                // DAPETIN SURAH PERTAMA PADA JUZ
                const surah = getNextUnfinishedSurahByJuz();
                const nextAyat = getNextUnfinishedAyat(surah.ayats);
                setCurrentSurahName(getSurahName());

                // LANGSUNG DAPETIN
                const currAyat = getSurahAndAyatById(
                    surah?.surahId,
                    nextAyat?.number
                );

                if (currAyat) {
                    setAudioUrl(currAyat.audio.primary);
                    setCurrentAyatId(currAyat.number.inSurah);
                    setAyatDatas(currAyat);
                    setIsLoading(false);
                    setLoadingButton(false);
                }
            }
        }
    }, [currentAyat, currentData]);
    // currentAyat, currentData

    // AUDIO AYATS
    const playSound = (audio, numberOfTimes = 1) => {
        let playCount = 0;
        setIsPlaying(true);

        const handleAudioEnded = () => {
            playCount++;
            if (playCount < numberOfTimes) {
                audio.play();
            } else {
                audio.removeEventListener("ended", handleAudioEnded);
                setIsPlaying(false);
            }
        };

        audio.addEventListener("ended", handleAudioEnded);

        // Mulai pemutaran audio pertama
        audio.play();
    };

    const playingSound = (repeatTimes = 1) => {
        // const audio = new Audio(audioUrl);
        const audio = document.getElementById("audioPlayer");
        console.log(audio);

        playSound(audio, repeatTimes);
    };

    const stopSound = () => {
        const audio = document.getElementById("audioPlayer");

        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            setIsPlaying(false);
        }
    };

    return (
        <section className="container mx-auto my-10 p-2 sm:p-0">
            {/* NAVIGASI */}
            <div className="flex justify-between items-center mb-5">
                <button
                    className={`btn${
                        loadingButton || isLoading || isPlaying
                            ? " btn-accent disabled cursor-not-allowed"
                            : " bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                    } py-2 px-3 h-fit min-h-fit text-sm`}
                    disabled={loadingButton || isLoading || isPlaying}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className={`w-5 h-5${
                            loadingButton || isLoading || isPlaying
                                ? ""
                                : " text-primary-green dark:text-white"
                        }`}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
                        />
                    </svg>
                    Kembali
                </button>
                <p className="font-poppins font-semibold text-sm text-center sm:text-base">
                    Hafalkan ayat berikut
                </p>
                <button
                    className={`btn${
                        loadingButton || isLoading || isPlaying
                            ? " btn-accent disabled cursor-not-allowed"
                            : " btn-primary"
                    } py-2 px-3 h-fit min-h-fit text-sm`}
                    disabled={loadingButton || isLoading || isPlaying}
                    onClick={() => nextAyatHandler()}
                >
                    Lanjut
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                        />
                    </svg>
                </button>
            </div>

            {/* TEXT AYATNYA */}
            <div className="flex justify-end sm:items-start mb-5 max-w-4xl mx-auto">
                <div>
                    {!isLoading ? (
                        <p className={`text-3xl text-end sm:text-4xl`}>
                            {ayatDatas?.text?.arab}
                        </p>
                    ) : (
                        <div className="flex flex-col justify-end w-60 sm:w-96">
                            <Skeleton height={24} />
                        </div>
                    )}
                </div>
            </div>

            {/* TOMBOL PLAY DAN SETTINGS  */}
            <div className="flex justify-center items-start">
                <div className="w-fit">
                    <button
                        className={`btn btn-primary text-white py-4 px-4 mx-2 text-md h-fit min-h-fit rounded-lg`}
                        type="button"
                        onClick={() =>
                            loadingButton || isLoading || isPlaying
                                ? stopSound()
                                : playingSound()
                        }
                        // disabled={loadingButton || isLoading || isPlaying}
                    >
                        {loadingButton || isLoading || isPlaying ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="bi bi-stop-circle w-6 h-6 text-primary-green dark:text-white"
                                viewBox="0 0 16 16"
                            >
                                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                                <path d="M5 6.5A1.5 1.5 0 0 1 6.5 5h3A1.5 1.5 0 0 1 11 6.5v3A1.5 1.5 0 0 1 9.5 11h-3A1.5 1.5 0 0 1 5 9.5v-3z" />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className={`w-6 h-6 text-white`}
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm14.024-.983a1.125 1.125 0 010 1.966l-5.603 3.113A1.125 1.125 0 019 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        )}
                    </button>
                    <button
                        className={`btn ${
                            loadingButton || isLoading || isPlaying
                                ? "btn-accent bg-gray-400 cursor-not-allowed"
                                : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        } py-2 px-2 text-sm h-fit min-h-fit me-2`}
                        type="button"
                        disabled={loadingButton || isLoading || isPlaying}
                        onClick={showModal}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className={`bi bi-repeat w-5 h-5 ${
                                loadingButton || isLoading || isPlaying
                                    ? "text-gray-500"
                                    : "text-primary-green dark:text-white"
                            }`}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {/* AUDIO HERE */}
            <audio
                id="audioPlayer"
                className="hidden"
                onCanPlay={() => setIsLoading(false)}
                src={audioUrl}
                preload="auto"
            />

            <div className="my-3 flex justify-center">
                <button
                    className="btn btn-outline"
                    onClick={() => setDoneAll()}
                >
                    Selesai
                </button>
            </div>

            {modalVisible && (
                <SettingsModal
                    {...{ hideModal, setRepeats, setShowAyatPerPage }}
                />
            )}
        </section>
    );
}
