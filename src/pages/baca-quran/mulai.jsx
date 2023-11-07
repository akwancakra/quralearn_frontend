import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Element } from "react-scroll";
import axios from "axios";

// LOCAL COMPS
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CustomOverlay from "../../components/CustomOverlay";
import surahList from "../../assets/json/L_surahList.json";
import { apiQuranAPi } from "../../env";
import InfoSurahModal from "../../components/modals/InfoSurahModal";
import ShareModal from "../../components/modals/ShareModal";

export default function BacaQuranMulai() {
    const [message, setMessage] = useState(null);

    const [isErrorFetch, setIsErrorFetch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isProcess, setisProcess] = useState(false);

    const [modalSurahVisible, setModalSurahVisible] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [ayatData, setAyatData] = useState(null);
    const [prevSurah, setPrevSurah] = useState(null);
    const [nextSurah, setNextSurah] = useState(null);
    const [currentData, setCurrentData] = useState(null);
    const [bacaHistory, setBacaHistory] = useState([]);

    const [oldAudioIndex, setOldAudioIndex] = useState(0);

    const audioRef = useRef(new Audio());
    const navigate = useNavigate();

    const { id } = useParams();

    const showModal = (item) => {
        setAyatData({ ...item, numberSurah: currentData.number });
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const showSurahModal = () => {
        setModalSurahVisible(true);
    };

    const hideSurahModal = () => {
        setModalSurahVisible(false);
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

    // ========================
    // PLAYING AUDIO
    // ========================
    const playAudio = () => {
        if (currentData?.verses) {
            let currentIndex = oldAudioIndex;

            const playNextAudio = () => {
                if (currentIndex < currentData.verses.length) {
                    if (!audioRef.current.src) {
                        const audioUrl =
                            currentData.verses[currentIndex].audio.primary;
                        audioRef.current.src = audioUrl;
                    }

                    setTimeout(() => {
                        audioRef.current.play();
                        audioRef.current.onended = () => {
                            currentIndex++;
                            setOldAudioIndex(currentIndex);
                            if (currentIndex < currentData.verses.length) {
                                const audioUrl =
                                    currentData.verses[currentIndex].audio
                                        .primary;
                                audioRef.current.src = audioUrl;
                            }

                            playNextAudio(); // Jika masih ada ayat berikutnya, mainkan audio berikutnya
                        };
                    }, 500);
                } else {
                    // Tidak ada ayat berikutnya, hentikan pemutaran
                    const audioUrl = currentData.verses[0].audio.primary;
                    audioRef.current.src = audioUrl;
                    audioRef.current.pause();
                    setOldAudioIndex(0);
                    setIsPlaying(false);
                }
            };

            // Cek jika sedang memutar audio
            if (!isPlaying) {
                // Mulai pemutaran audio dari ayat pertama
                playNextAudio();
            }
        }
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

    // BUAT GANTI ID
    // let lastAyatId;
    // const saveToHistory = () => {
    //     const elements = document.querySelectorAll(".ayat-block"); // Ganti dengan selektor yang sesuai
    //     const currentScroll = window.scrollY;

    //     let visibleElement = null;

    //     elements.forEach((element) => {
    //         const elementTop = element.offsetTop;
    //         const elementBottom = elementTop + element.clientHeight;

    //         if (currentScroll >= elementTop && currentScroll < elementBottom) {
    //             visibleElement = element;
    //             return;
    //         }
    //     });

    //     if (visibleElement) {
    //         const elementId = visibleElement.id;

    //         if (!lastAyatId || lastAyatId !== visibleElement.id) {
    //             console.log(elementId);
    //         }

    //         lastAyatId = visibleElement.id;

    //         // localStorage.setItem("baca-quran-history", elementId);
    //     }
    // };

    const saveToBookmark = (ayat) => {
        let bookmark = JSON.parse(localStorage.getItem("baca-bookmark")) || [];
        const ayatNumber = ayat.number.inQuran;
        const getExistedAyatIndex = bookmark.findIndex(
            (item) => item.number.inQuran === ayatNumber
        );
        const newAyat = {
            ...ayat,
            numberOfVerses: currentData.numberOfVerses,
            name: currentData.name,
            numberSurah: currentData.number,
            revelation: currentData.revelation,
        };
        if (getExistedAyatIndex === -1) {
            bookmark.push(newAyat);
        } else {
            bookmark.splice(getExistedAyatIndex, 1);
        }
        localStorage.setItem("baca-bookmark", JSON.stringify(bookmark));
        setBacaHistory(bookmark);
    };

    const checkBookmarked = (ayat) => {
        // if (bacaHistory || bacaHistory?.length > 0) {
        const getData =
            bacaHistory?.find(
                (item) => item?.number?.inQuran === ayat?.number?.inQuran
            ) || [];
        if (getData?.number?.inQuran) {
            return true;
            // }
        }
        return false;
    };

    // const togglePause = () => {
    //     setPause(!pause);
    // };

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

        window.scrollTo(0, 0);
        setisProcess(true);
        async function fetchData() {
            try {
                await axios
                    .get(`${apiQuranAPi}/surah/${id}`)
                    .then((res) => {
                        setCurrentData(res?.data?.data);

                        let bookmark =
                            JSON.parse(localStorage.getItem("baca-bookmark")) ||
                            []; // Ambil data bookmark atau inisialisasi dengan objek kosong
                        setBacaHistory(bookmark);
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

    // Event listener untuk mengikuti perubahan scroll
    // window.addEventListener("scroll", saveToHistory);

    return (
        <>
            <CustomOverlay visible={isProcess || isLoading} />
            <Navbar />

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
                                            {currentData?.name?.transliteration
                                                ?.id || "Nama Surah"}
                                        </p>
                                        <div className="flex gap-2">
                                            <p>
                                                {currentData?.numberOfVerses ||
                                                    "Nomor"}{" "}
                                                ayat
                                            </p>
                                            <p> - </p>
                                            <p>
                                                {currentData?.revelation?.id ||
                                                    "Tempat Turun"}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="container mx-auto max-w-4xl my-3 py-2 sm:p-2">
                    {message || isLoading ? (
                        <div className="flex justify-center items-center">
                            <Skeleton className="w-36 h-8 mb-3" />
                        </div>
                    ) : (
                        <div className="flex justify-center mb-3 sticky top-4 z-[9]">
                            <div className="tabs tabs-boxed">
                                <Link
                                    className={`tab ${
                                        !prevSurah?.surahId
                                            ? ""
                                            : "text-gray-600 dark:text-gray-300 hover:tab-active"
                                    }`}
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
                                    className={`tab ${
                                        !nextSurah?.surahId
                                            ? ""
                                            : "text-gray-600 dark:text-gray-300 hover:tab-active"
                                    }`}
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

                    {/* AUTO SCROLL */}
                    {/* <Scroll.Link
                        className="btn btn-primary cursor-pointer"
                        to={`${currentData?.numberOfVerses}`}
                        spy={true}
                        smooth={!pause} // Hentikan scroll saat pause
                        offset={0}
                        duration={100000}
                    >
                        Scroll otomatis
                    </Scroll.Link>

                    <button onClick={togglePause} className="btn btn-primary">
                        {pause ? "Play" : "Pause"}
                    </button> */}

                    {isLoading || isErrorFetch ? (
                        <div className="flex justify-between items-center">
                            <Skeleton className="w-20 h-10" />
                            <Skeleton className="w-20 h-10" />
                        </div>
                    ) : (
                        <>
                            <p
                                className={`text-3xl font-uthman !leading-[50px] sm:!leading-[60px] text-center sm:text-4xl`}
                            >
                                {currentData?.preBismillah?.text?.arab}
                            </p>
                            <div className="divider my-2"></div>

                            {!message && (
                                <div className="flex justify-between items-center mb-5">
                                    <div
                                        className="tooltip py-1 px-2 text-sm flex items-center cursor-pointer"
                                        onClick={showSurahModal}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.5}
                                            stroke="currentColor"
                                            className="w-5 h-5 inline-block me-1"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                                            />
                                        </svg>
                                        Info surah
                                    </div>

                                    <button
                                        className="btn py-1 px-2 text-sm bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                        type="button"
                                        onClick={
                                            isPlaying ? stopSound : handlePlay
                                        }
                                    >
                                        {isPlaying ? (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-5 h-5 dark:text-gray-300 inline-block me-1"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M15.75 5.25v13.5m-7.5-13.5v13.5"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-5 h-5 dark:text-gray-300 inline-block me-1"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
                                                />
                                            </svg>
                                        )}
                                        Putar audio
                                    </button>
                                </div>
                            )}
                        </>
                    )}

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
                    ) : !isLoading ? (
                        !isErrorFetch ? (
                            currentData &&
                            currentData?.verses?.map((item, index) => (
                                <Element
                                    id={`${item?.number?.inSurah}`}
                                    name={`${item?.number?.inSurah}`}
                                    key={index}
                                    className={`ayat-block py-5 px-3 ${
                                        index % 2 !== 0 &&
                                        "bg-gray-100 dark:bg-gray-700"
                                    }`}
                                >
                                    <div className="flex gap-1 justify-end">
                                        <button
                                            className="btn py-1 px-1 text-sm h-fit min-h-fit bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                            type="button"
                                            onClick={() => saveToBookmark(item)}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill={`${
                                                    item?.number &&
                                                    checkBookmarked(item)
                                                        ? "currentColor"
                                                        : "none"
                                                }`}
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-5 h-5 dark:text-gray-300"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                                                />
                                            </svg>
                                        </button>
                                        <button
                                            className="btn py-1 px-1 text-sm h-fit min-h-fit bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                            type="button"
                                            onClick={() => showModal(item)}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-5 h-5 dark:text-gray-300"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                                                />
                                            </svg>
                                        </button>
                                    </div>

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
                <ShareModal
                    {...{
                        hideModal,
                        title: "[📖Quralearn%20baca%20quran]",
                        text: `Lihat%20deh%20ayat%20ini%0a${ayatData?.text?.arab}%0a%0aArtinya%0a${ayatData?.tafsir?.id?.short}`,
                        type: "BACA_QURAN",
                        data: ayatData,
                    }}
                />
            )}

            {modalSurahVisible && (
                <InfoSurahModal
                    {...{
                        hideModal: hideSurahModal,
                        content: currentData?.tafsir?.id,
                    }}
                />
            )}

            <Footer />
        </>
    );
}
