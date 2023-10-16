import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { AudioRecorder, useAudioRecorder } from "react-audio-voice-recorder";
import stringSimilarity from "string-similarity";
import axios from "axios";

// ASSETS
import memphisCircle from "../../assets/images/assets/eclipse.png";
import { fetchData } from "../../assets/js/quranApi";

export default function MulaiSambung({
    currentSurahId,
    getNextRandomAyat,
    nextSurahHandler,
    type,
    setDoneAll,
    setIsProcess,
}) {
    const [isErrorFetch, setIsErrorFetch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingButton, setLoadingButton] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);

    const [showText, setShowText] = useState(true);
    const [ayatDatas, setAyatDatas] = useState([]);
    const [currentAyat, setCurrentAyat] = useState([]);
    const [audioUrl, setAudioUrl] = useState("");

    const nextAyatHandler = () => {
        setIsLoading(true);
        setLoadingButton(true);
        setIsProcess(true);

        try {
            nextSurahHandler();

            const nextUnfinishedAyat = getNextRandomAyat();
            console.log("=====================", nextUnfinishedAyat);

            if (nextUnfinishedAyat) {
                setCurrentAyat(nextUnfinishedAyat);
                setAudioUrl(nextUnfinishedAyat.audio);
            }
        } catch (error) {
            // Handle error jika terjadi kesalahan pada nextSurahHandler
            console.error("Error in nextSurahHandler:", error);
        } finally {
            // Matikan isLoading setelah 3 detik
            setTimeout(() => {
                setLoadingButton(false);
            }, 4000);

            setIsLoading(false);
            setIsProcess(false);
        }
    };

    useEffect(() => {
        setLoadingButton(true);
        setIsLoading(true);
        const fetchDataAsync = async () => {
            if (!currentAyat || currentAyat?.length <= 0) {
                const nextAyat = getNextRandomAyat();
                setCurrentAyat(nextAyat);
            }

            // NGECEK DULU ADA DATA DI DALEM CURRENTAYAT GA
            if (
                currentAyat &&
                typeof currentAyat === "object" &&
                "number" in currentAyat
            ) {
                let ayat;
                try {
                    const { data } = await fetchData(
                        type === "surah"
                            ? currentSurahId
                            : currentAyat?.surahId,
                        currentAyat?.number
                    ); // DATA === AYAT
                    ayat = data;
                } catch (error) {
                    setIsErrorFetch(true);
                }

                console.log(ayat);
                if (ayat) {
                    setAudioUrl(ayat?.audio?.primary);
                    setAyatDatas(ayat);
                    setIsLoading(false);
                    setLoadingButton(false);
                }
            }
        };

        fetchDataAsync();
    }, [currentAyat, currentSurahId]);

    const refetchIfError = async () => {
        setIsLoading(true);
        setLoadingButton(true);

        let ayat;
        try {
            const { data } = await fetchData(
                type === "surah" ? currentSurahId : currentAyat?.surahId,
                currentAyat?.number
            ); // DATA === AYAT
            ayat = data;
            setIsErrorFetch(false);
        } catch (error) {
            await new Promise((resolve) => setTimeout(resolve, 3000));
            setIsErrorFetch(false);
        }

        if (ayat) {
            setAudioUrl(ayat?.audio?.primary);
            setAyatDatas(ayat);
            setIsLoading(false);
            setLoadingButton(false);
        }
    };

    // AUDIO AYATS
    const handlePlay = () => {
        setIsPlaying(true);

        setTimeout(() => {
            const audioPlayer = document.getElementById("audioPlayer");

            if (audioPlayer.paused) {
                audioPlayer.play();
            }
        }, 500); // Delay 0.5 detik sebelum memulai pemutaran audio
    };

    const stopSound = () => {
        const audio = document.getElementById("audioPlayer");

        if (audio) {
            audio.pause();
            audio.currentTime = 0;
            setIsPlaying(false);
        }
    };

    const recorderControls = useAudioRecorder();

    const handleRecordingComplete = (audioBlob) => {
        // Mengirim file audio ke API
        setIsProcess(true);
        sendAudioToAPI(audioBlob);
    };

    const sendAudioToAPI = (audioBlob) => {
        const formData = new FormData();
        formData.append("sounds", audioBlob, "audio.wav");

        console.log(audioBlob, formData);

        axios
            .post(
                "https://7741-125-164-17-152.ngrok-free.app/api/v1/quran/recognizer",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            )
            .then((response) => {
                if (response.status === 200) {
                    console.log("File audio berhasil terkirim");
                    // Tambahkan logika lainnya jika diperlukan

                    const text = response.data; // Ambil teks dari respons
                    console.log(text);

                    // Lakukan apa pun yang perlu Anda lakukan dengan teks respons di sini
                    const sim = stringSimilarity.compareTwoStrings(
                        text?.message,
                        ayatDatas?.text?.arab
                    );

                    console.log("Kesamaan", sim);
                } else {
                    console.error("Gagal mengirim file audio");
                    // Tambahkan logika lainnya jika diperlukan
                }
            })
            .catch((error) => {
                console.error("Terjadi kesalahan:", error);
            })
            .finally(() => {
                setIsProcess(false);
            });
    };

    // const handleRecordingComplete = (audioBlob) => {
    //     // Di sini Anda dapat mengunduh audio saat rekaman selesai
    //     downloadAudio(audioBlob, "audio.wav");
    // };

    const downloadAudio = (audioBlob, fileName) => {
        const url = URL.createObjectURL(audioBlob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
    };

    useEffect(() => {
        const audioPlayer = document.getElementById("audioPlayer");

        // Set the audio source when audioUrl changes
        audioPlayer.src = audioUrl;

        // Create a named function for the event handler
        const handleAudioEnded = () => {
            setIsPlaying(false);
        };

        // Add the event listener for audio ending
        audioPlayer.addEventListener("ended", handleAudioEnded);

        // Remove the event listeners when the component unmounts
        return () => {
            audioPlayer.removeEventListener("ended", handleAudioEnded);
        };
    }, [audioUrl]);

    return (
        <section className="container mx-auto my-10 p-2 sm:p-0">
            <div className="flex justify-between items-center mb-5">
                <button
                    className={`btn${
                        loadingButton || isLoading || isPlaying
                            ? " btn-accent disabled cursor-not-allowed"
                            : " bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400"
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
                                : " text-primary-green dark:text-gray-300"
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
                    Lanjutkan ayat berikut
                </p>
                <button
                    className={`btn${
                        loadingButton || isLoading || isPlaying || isErrorFetch
                            ? " btn-accent disabled cursor-not-allowed"
                            : " btn-primary"
                    } py-2 px-3 h-fit min-h-fit text-sm`}
                    disabled={
                        loadingButton || isLoading || isPlaying || isErrorFetch
                    }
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
                {/* <Link
                    to="/sambung-ayat/fun-facts"
                    className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                >
                    Lewati
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                        />
                    </svg>
                </Link> */}
            </div>
            <div className="flex justify-end sm:justify-between sm:items-start mb-5">
                <button
                    className="btn hidden py-2 px-2 text-sm h-fit min-h-fit me-2 bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400 sm:block"
                    type="button"
                    onClick={() => setShowText(!showText)}
                >
                    {showText ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-6 h-6 dark:text-gray-300"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6 dark:text-gray-300"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                    )}
                </button>
                <div>
                    {showText ? (
                        isLoading ? (
                            <div className="flex flex-col justify-end w-60 sm:w-96">
                                <Skeleton className="h-10" />
                            </div>
                        ) : (
                            <p
                                className={`text-3xl text-end sm:text-4xl ${
                                    showText ? "" : "skeleton-text"
                                }`}
                            >
                                {ayatDatas?.text?.arab}
                            </p>
                        )
                    ) : (
                        <div className="flex flex-col justify-end w-60 sm:w-96">
                            <Skeleton className="h-10" />
                        </div>
                    )}
                </div>
            </div>
            <div></div>
            <p className="text-center font-poppins font-semibold">Jawab</p>
            <div className="flex justify-center items-start">
                <div className="w-fit">
                    <button
                        className="btn py-2 px-2 text-sm h-fit min-h-fit bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400 sm:hidden"
                        type="button"
                        onClick={() => setShowText(!showText)}
                    >
                        {showText ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-6 h-6 dark:text-gray-300"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                                />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6 dark:text-gray-300"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                            </svg>
                        )}
                    </button>

                    <div className="hidden invisible">
                        <form encType="mutlipart/form-data">
                            <AudioRecorder
                                audioTrackConstraints={{
                                    noiseSuppression: true,
                                    echoCancellation: true,
                                }}
                                onRecordingComplete={(blob) =>
                                    handleRecordingComplete(blob)
                                }
                                recorderControls={recorderControls}
                            />
                        </form>
                    </div>

                    <button
                        className={`btn ${
                            isPlaying
                                ? "btn-accent disabled cursor-not-allowed"
                                : recorderControls.isRecording
                                ? "bg-primary-ulgreen hover:bg-primary-lgreen text-primary"
                                : "btn-primary text-white"
                        } py-4 px-4 mx-2 text-md h-fit min-h-fit`}
                        type="button"
                        disabled={isPlaying}
                        onClick={
                            recorderControls.isRecording
                                ? recorderControls.stopRecording
                                : recorderControls.startRecording
                        }
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className={`w-6 h-6 ${
                                isPlaying ? "text-gray-500" : "text-white"
                            }${
                                recorderControls.isRecording &&
                                " animate-pulse text-red-600"
                            }`}
                        >
                            <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                            <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" />
                        </svg>
                    </button>
                    <button
                        className={`btn ${
                            isLoading
                                ? "btn-accent bg-gray-400 cursor-not-allowed"
                                : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        } py-2 px-2 text-sm h-fit min-h-fit me-2`}
                        type="button"
                        disabled={loadingButton || isLoading}
                        onClick={() =>
                            !isLoading && isPlaying ? stopSound() : handlePlay()
                        }
                    >
                        {isPlaying ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className={`bi bi-stop-circle w-6 h-6 ${
                                    isLoading
                                        ? "text-gray-500"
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
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className={`w-6 h-6 ${
                                    isLoading
                                        ? "text-gray-500"
                                        : "text-primary-green dark:text-white"
                                }`}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                                />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            <audio id="audioPlayer" className="hidden">
                <source src={audioUrl} type="audio/mp3" />
            </audio>

            <div className="my-3 flex justify-center">
                <button
                    className="btn btn-outline"
                    onClick={() => setDoneAll()}
                >
                    Selesai
                </button>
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
        </section>
    );
}

MulaiSambung.propTypes = {
    currentSurahId: PropTypes.number.isRequired,
    getNextRandomAyat: PropTypes.func.isRequired,
    nextSurahHandler: PropTypes.func.isRequired,
    type: PropTypes.string.isRequired,
    setDoneAll: PropTypes.func.isRequired,
    setIsProcess: PropTypes.func.isRequired,
};
