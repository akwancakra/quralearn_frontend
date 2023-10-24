import { useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import PropTypes from "prop-types";

// ASSETS
// import memphisCircle from "../../assets/images/assets/eclipse.png";
import SettingsModal from "../modals/SettingsModal";
import { fetchData } from "../../assets/js/quranApi";
import HelpModal from "../modals/HelpModal";
import HelpButton from "../HelpButton";

export default function MulaiMenghafal({
    currentData,
    nextSurahHandler,
    type,
    getNextUnfinishedSurahByJuz,
    getNextUnfinishedAyat,
    currentAyat,
    setCurrentSurahName,
    getSurahName,
    repeats,
    setRepeats,
    showAyatPerPage,
    setShowAyatPerPage,
    setIsProcess,
}) {
    const [isErrorFetch, setIsErrorFetch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingButton, setLoadingButton] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [disableButton, setDisableButton] = useState(true);

    const [modalVisible, setModalVisible] = useState(false);
    const [modalHelpVisible, setModalHelpVisible] = useState(false);

    const [ayatDatas, setAyatDatas] = useState([]);
    const [currentAyatId, setCurrentAyatId] = useState(0);

    const [audioUrl, setAudioUrl] = useState("");
    const [oldAudioUrl, setOldAudioUrl] = useState("");
    const audioRef = useRef(null);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const showHelpModal = () => {
        setModalHelpVisible(true);
    };

    const hideHelpModal = () => {
        setModalHelpVisible(false);
    };

    const nextAyatHandler = () => {
        setIsLoading(true);
        setLoadingButton(true);
        setIsProcess(true);

        try {
            nextSurahHandler(currentAyatId);
        } catch (error) {
            // Handle error jika terjadi kesalahan pada nextSurahHandler
            console.error("Error in nextSurahHandler:", error);
        } finally {
            // Matikan isLoading setelah 3 detik
            setTimeout(() => {
                setLoadingButton(false);
            }, 500);

            setIsLoading(false);
            setIsProcess(false);
        }
    };

    // BUAT DAPETIN AYAT PADA SURAH TERTENTU
    const getSurahAndAyatById = async (surahId, ayatId) => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        // Temukan surah dengan surahId yang sesuai
        // const surah = quranMain.data.find((item) => item.number === surahId);
        let ayat;
        try {
            const { data } = await fetchData(surahId, ayatId); // DATA === AYAT
            ayat = data;
        } catch (error) {
            setIsErrorFetch(true);
        }

        if (!ayat) {
            return null; // ayat tidak ditemukan
        }
        ayat.quizStart = formattedDate;

        return ayat;
    };

    const refetchIfError = async (surahId, ayatId) => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();
        setIsLoading(true);
        setLoadingButton(true);

        let ayat;
        try {
            const { data } = await fetchData(surahId, ayatId); // DATA === AYAT
            ayat = data;
            setIsErrorFetch(false);
        } catch (error) {
            // Menunggu 3 detik sebelum mengatur isErrorFetch menjadi false
            await new Promise((resolve) => setTimeout(resolve, 3000));
            setIsErrorFetch(false);
        }

        if (!ayat) {
            return null; // Surah tidak ditemukan
        }
        ayat.quizStart = formattedDate;

        if (ayat) {
            setAudioUrl(currentAyat.audio);
            setAyatDatas(ayat);
            setIsLoading(false);
            setLoadingButton(false);
        }
    };

    useEffect(() => {
        setLoadingButton(true);
        setIsLoading(true);
        const fetchDataAndSetData = async () => {
            console.log(currentAyat);

            if (type === "surah") {
                if (currentAyat && currentAyat.length >= 0) {
                    const nextAyat = getNextUnfinishedAyat(currentAyat);
                    const currAyat = await getSurahAndAyatById(
                        currentData?.id,
                        nextAyat?.number
                    );

                    if (currAyat) {
                        setAudioUrl(currAyat.audio.primary);
                        setAyatDatas(currAyat);
                        setIsLoading(false);
                        setLoadingButton(false);
                    }
                }
            } else {
                if (currentAyat && currentAyat.length >= 0) {
                    const surah = getNextUnfinishedSurahByJuz();
                    const nextAyat = getNextUnfinishedAyat(surah.ayats);
                    console.log(surah, currentData, currentAyat, nextAyat);

                    setCurrentSurahName(getSurahName());

                    const currAyat = await getSurahAndAyatById(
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
        };

        fetchDataAndSetData();
    }, [currentAyat, currentData]);

    useEffect(() => {
        // Nonaktifkan tombol selama 10 detik setiap kali ayatDatas berubah
        if (currentAyat.length > 0) {
            setDisableButton(true);
            const disableTimer = setTimeout(() => {
                setDisableButton(false);
            }, 10000); // 10 detik

            // Hentikan timer jika komponen dibongkar
            return () => {
                clearTimeout(disableTimer);
            };
        }
    }, [currentAyat]);

    useEffect(() => {
        // Hentikan audio ketika komponen tidak terlihat
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, []);

    const playAudio = (repeatNow) => {
        if (!audioRef.current || audioUrl !== oldAudioUrl) {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }

            audioRef.current = new Audio(audioUrl);
            setOldAudioUrl(audioUrl);
        }

        setTimeout(() => {
            audioRef.current.play();

            audioRef.current.onended = () => {
                if (repeatNow > 1) {
                    playAudio(repeatNow - 1);
                    console.log("Play " + repeatNow);
                } else {
                    setIsPlaying(false);
                }
            };
        }, 500); // Delay 0.5 detik sebelum memulai pemutaran audio
    };

    const handlePlay = (repeatNow = 1) => {
        if (audioRef.current && isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            playAudio(repeatNow);
        }
    };

    const stopSound = () => {
        console.log(audioRef.current);
        if (audioRef.current) {
            console.log("Pause stop nih");
            audioRef.current.pause();
            // audioPlayer.currentTime = 0;
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section className="container mx-auto my-10 p-2 max-w-4xl sm:p-2">
            {/* HELP BUTTON */}
            <HelpButton {...{ isErrorFetch, showHelpModal }} />

            {/* NAVIGASI */}
            <div className="flex justify-between items-center mb-5">
                <div className="invisible"></div>

                <p className="font-poppins font-semibold text-sm text-center sm:text-base">
                    Hafalkan ayat berikut
                </p>
                <button
                    className={`btn${
                        loadingButton || isLoading || isPlaying
                            ? " btn-accent disabled cursor-not-allowed"
                            : " btn-primary"
                    } py-2 px-3 h-fit min-h-fit text-sm`}
                    disabled={
                        disableButton || loadingButton || isLoading || isPlaying
                    }
                    onClick={() => !disableButton && nextAyatHandler()}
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
                        <p
                            className={`text-3xl text-end font-uthman !leading-[50px] sm:!leading-[60px] sm:text-4xl`}
                        >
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
                        className={`btn ${
                            isPlaying
                                ? "bg-primary-ulgreen hover:bg-primary-lgreen text-primary"
                                : loadingButton || isLoading
                                ? "btn-accent"
                                : "btn-primary"
                        } text-white py-4 px-4 mx-2 text-md h-fit min-h-fit rounded-lg`}
                        type="button"
                        disabled={loadingButton || isLoading}
                        onClick={() =>
                            !isLoading && isPlaying
                                ? stopSound()
                                : handlePlay(repeats)
                        }
                    >
                        {isPlaying ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className={`bi bi-stop-circle w-6 h-6 ${
                                    isPlaying
                                        ? "animate-pulse text-red-500"
                                        : "text-primary-green dark:text-white"
                                }`}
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

            {isErrorFetch && (
                <div className="fixed bottom-3 right-3 shadow-md">
                    <button
                        className={`btn ${
                            isLoading || loadingButton
                                ? "btn-accent"
                                : "btn-primary"
                        } rounded-md dark:bg-primary-ulgreen dark:text-primary dark:hover:bg-primary-lgreen`}
                        disabled={isLoading || loadingButton}
                        onClick={async () => await refetchIfError()}
                    >
                        Refresh data
                    </button>
                </div>
            )}

            {modalVisible && (
                <SettingsModal
                    {...{
                        hideModal,
                        repeats,
                        setRepeats,
                        showAyatPerPage,
                        setShowAyatPerPage,
                    }}
                />
            )}

            {modalHelpVisible && <HelpModal hideModal={hideHelpModal} />}
        </section>
    );
}

MulaiMenghafal.propTypes = {
    currentData: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
        .isRequired,
    nextSurahHandler: PropTypes.func.isRequired,
    type: PropTypes.string.isRequired,
    setDoneAll: PropTypes.func.isRequired,
    getNextUnfinishedSurahByJuz: PropTypes.func.isRequired,
    getNextUnfinishedAyat: PropTypes.func.isRequired,
    currentAyat: PropTypes.array.isRequired, // Ganti dengan tipe data yang sesuai
    setCurrentSurahName: PropTypes.func.isRequired,
    getSurahName: PropTypes.func.isRequired,
    repeats: PropTypes.number.isRequired,
    setRepeats: PropTypes.func.isRequired,
    showAyatPerPage: PropTypes.number.isRequired,
    setShowAyatPerPage: PropTypes.func.isRequired,
    setIsProcess: PropTypes.func.isRequired,
};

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

// ===========================================================================
// BUTTON BACK
{
    /* <button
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
</button> */
}

// ===========================================================================
// AUDIO

// // AUDIO AYATS
// const handlePlay = () => {
//     setIsPlaying(true);

//     setTimeout(() => {
//         const audioPlayer = document.getElementById("audioPlayer");

//         if (audioPlayer.paused) {
//             audioPlayer.play();
//         }
//     }, 500); // Delay 0.5 detik sebelum memulai pemutaran audio
// };

// const stopSound = () => {
//     const audio = document.getElementById("audioPlayer");

//     if (audio) {
//         audio.pause();
//         audio.currentTime = 0;
//         setIsPlaying(false);
//     }
// };
