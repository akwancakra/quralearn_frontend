import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Element } from "react-scroll";
import axios from "axios";

// LOCAL COMPS
import HelpModal from "../../components/modals/HelpModal";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CustomOverlay from "../../components/CustomOverlay";
import surahList from "../../assets/json/L_surahList.json";
import HelpButton from "../../components/HelpButton";
import { apiQuranAPi } from "../../env";

export default function BacaQuranMulai() {
    const [message, setMessage] = useState(null);

    const [isErrorFetch, setIsErrorFetch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isProcess, setisProcess] = useState(false);

    const [modalVisible, setModalVisible] = useState(false);

    const [prevSurah, setPrevSurah] = useState(null);
    const [nextSurah, setNextSurah] = useState(null);
    const [currentData, setCurrentData] = useState(null);

    const [audioUrl, setAudioUrl] = useState("");
    const [oldAudioUrl, setOldAudioUrl] = useState("");

    // const reactSelectRef = useRef();
    const audioRef = useRef(null);
    const navigate = useNavigate();

    const { id } = useParams();

    const showModal = () => {
        setModalVisible(true);
    };

    const nextAndPrevSurah = () => {
        const currentSurahId = currentData?.number; // ID surah yang sedang ditampilkan
        const currentIndex = surahList.findIndex(
            (surah) => surah.surahId === currentSurahId
        );

        if (currentIndex === -1) {
            // Surah tidak ditemukan, mungkin ID tidak valid
            return {
                prevSurah: null,
                nextSurah: null,
            };
        }

        setPrevSurah(currentIndex > 0 ? surahList[currentIndex - 1] : null);
        setNextSurah(
            currentIndex < surahList.length - 1
                ? surahList[currentIndex + 1]
                : null
        );
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    // ========================
    // PLAYING AUDIO
    // ========================
    const playAudio = () => {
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
                setIsPlaying(false);
            };
        }, 500); // Delay 0.5 detik sebelum memulai pemutaran audio
    };

    const handlePlay = () => {
        if (audioRef.current && isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            playAudio();
        }
    };

    const stopSound = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(!isPlaying);
        }
    };

    const scrollToElement = () => {
        // Get the id from the url
        const location = window.location;
        const ayat = location.hash.slice(1);

        if (ayat) {
            const targetElement = document.getElementById(`${ayat}`); // Ganti '30' dengan ID target yang sesuai
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    // const scrollAutoHandler = () => {
    //     // Dapatkan elemen yang akan di-scroll
    //     const container = document.getElementById("container"); // Gantilah "container" dengan ID atau referensi elemen yang sesuai

    //     if (container) {
    //         // Tentukan jarak untuk scroll (misalnya, 1000px)
    //         const scrollDistance = 1000;

    //         // Hitung posisi akhir scroll
    //         const scrollTo = container.scrollTop + scrollDistance;

    //         // Animasikan scroll ke posisi akhir
    //         const duration = 1000; // Durasi animasi dalam milidetik (misalnya, 1 detik)
    //         const startTime = performance.now();

    //         function scrollStep(timestamp) {
    //             const currentTime = timestamp - startTime;
    //             if (currentTime < duration) {
    //                 container.scrollTop = easeInOutQuad(
    //                     currentTime,
    //                     container.scrollTop,
    //                     scrollTo - container.scrollTop,
    //                     duration
    //                 );
    //                 requestAnimationFrame(scrollStep);
    //             } else {
    //                 container.scrollTop = scrollTo;
    //             }
    //         }

    //         function easeInOutQuad(t, b, c, d) {
    //             t /= d / 2;
    //             if (t < 1) return (c / 2) * t * t + b;
    //             t--;
    //             return (-c / 2) * (t * (t - 2) - 1) + b;
    //         }

    //         requestAnimationFrame(scrollStep);
    //     }
    // };

    useEffect(() => {
        document.title = `Baca quran | QuraLearn`;

        setisProcess(true);
        async function fetchData() {
            try {
                await axios
                    .get(`${apiQuranAPi}/surah/${id}`)
                    .then((res) => {
                        setCurrentData(res?.data?.data);
                    })
                    .catch((err) => {
                        if (err?.response?.status === 404) {
                            navigate("/baca-quran");
                        }
                        console.log(err);
                        setMessage(err?.response?.data?.detail || err.message);
                    })
                    .finally(() => {
                        setIsLoading(false);
                    });
            } catch (error) {
                // Tangani kesalahan jika diperlukan
                console.error("Ada masalah", error);
                setIsLoading(false);
                setIsErrorFetch(true);
            } finally {
                setisProcess(false);
            }
        }

        fetchData();

        // Hentikan audio ketika komponen tidak terlihat
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, [id]);

    useEffect(() => {
        if (currentData?.number) {
            scrollToElement();
            nextAndPrevSurah();
        }
    }, [currentData]);

    // useEffect(() => {
    //     async function fetchData() {
    //         await initializeNextAyat();
    //         if (audioRef.current) {
    //             audioRef.current.pause();
    //             audioRef.current.currentTime = 0;
    //         }
    //     }

    //     fetchData();
    // }, [currentAyat]);

    return (
        <>
            <CustomOverlay visible={isProcess || isLoading} />
            <Navbar />

            {/* HELP BUTTON */}
            <HelpButton {...{ isErrorFetch, showHelpModal: showModal }} />

            <span id="container">
                <section className="bg-primary-green relative dark:bg-green-600">
                    <div className="container mx-auto py-10 px-2 sm:px-2">
                        <div className="text-white flex items-center gap-2 mb-5">
                            <div>
                                {isErrorFetch || isLoading ? (
                                    <Skeleton className="h-9 w-80 sm:w-44" />
                                ) : (
                                    <>
                                        <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                            {
                                                currentData?.name
                                                    ?.transliteration?.id
                                            }
                                        </p>
                                        <div className="flex gap-2">
                                            <p>
                                                {currentData?.numberOfVerses}{" "}
                                                ayat
                                            </p>
                                            <p> - </p>
                                            <p>{currentData?.revelation?.id}</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="container mx-auto p-2 max-w-4xl my-3">
                    {message ? (
                        <div
                            className="px-4 py-3 w-full mb-5 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-30 dark:bg-yellow-600 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
                            role="alert"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                                />
                            </svg>
                            {message}
                        </div>
                    ) : isLoading ? (
                        <div className="flex justify-center items-center">
                            <Skeleton className="w-36 h-8 mb-3" />
                        </div>
                    ) : (
                        <div className="flex justify-center mb-3">
                            <div className="tabs tabs-boxed">
                                <Link
                                    className="tab hover:tab-active"
                                    to={
                                        prevSurah?.surahId &&
                                        `/baca-quran/${prevSurah?.surahId}`
                                    }
                                    disabled={!prevSurah?.surahId}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="sm:me-8 w-4 h-4"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M15.75 19.5L8.25 12l7.5-7.5"
                                        />
                                    </svg>
                                    <p className="sm:me-5">
                                        {prevSurah?.name || "Tidak ada"}
                                    </p>
                                </Link>
                                <Link
                                    className="tab hover:tab-active"
                                    to={
                                        nextSurah?.surahId &&
                                        `/baca-quran/${nextSurah?.surahId}`
                                    }
                                    disabled={!nextSurah?.surahId}
                                >
                                    <p className="sm:ms-5">
                                        {nextSurah?.name || "Tidak ada"}
                                    </p>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="sm:ms-8 w-4 h-4"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* <button className="btn btn-primary" type="button">
                        Scroll
                    </button> */}

                    <p
                        className={`text-3xl font-uthman !leading-[50px] sm:!leading-[60px] text-center sm:text-4xl`}
                    >
                        {currentData?.preBismillah?.text?.arab}
                    </p>
                    <div className="divider my-2"></div>

                    {!isLoading ? (
                        !isErrorFetch ? (
                            currentData &&
                            currentData?.verses?.map((item, index) => (
                                <Element
                                    id={`${item?.number?.inSurah}`}
                                    name={`${item?.number?.inSurah}`}
                                    key={index}
                                    className={`py-5 px-3 ${
                                        index % 2 !== 0 &&
                                        "bg-gray-100 dark:bg-gray-700"
                                    }`}
                                >
                                    <Link
                                        to={`/baca-quran/${id}/${item?.number?.inSurah}`}
                                    >
                                        <div className="flex justify-between items-start py-5">
                                            <p className="font-semibold font-poppins">
                                                {item?.number?.inSurah}.
                                            </p>

                                            <p
                                                className={`text-3xl font-uthman !leading-[50px] sm:!leading-[60px] text-end sm:text-4xl`}
                                            >
                                                {item?.text?.arab}
                                            </p>
                                        </div>
                                        <p>{item?.text?.transliteration?.en}</p>
                                    </Link>
                                </Element>
                            ))
                        ) : (
                            <>
                                <Skeleton className="w-full h-48 mb-3" />
                                <Skeleton className="w-full h-48" />
                            </>
                        )
                    ) : (
                        <>
                            <Skeleton className="w-full h-48 mb-3" />
                            <Skeleton className="w-full h-48" />
                        </>
                    )}
                </section>
            </span>

            {/* {isErrorFetch && (
                <div className="fixed bottom-3 right-3 shadow-md z-[200]">
                    <button
                        className={`btn ${
                            isLoading
                                ? "btn-ghost disabled cursor-not-allowed"
                                : "btn-primary dark:bg-primary-ulgreen dark:text-primary dark:hover:bg-primary-lgreen"
                        } rounded-md`}
                        disabled={isLoading}
                        onClick={async () => await refetchIfError()}
                    >
                        Refresh data
                    </button>
                </div>
            )} */}

            {modalVisible && (
                <HelpModal {...{ hideModal, type: "BACA_QURAN" }} />
            )}

            <Footer />
        </>
    );
}
