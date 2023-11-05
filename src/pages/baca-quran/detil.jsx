import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import axios from "axios";

// LOCAL COMPS
import HelpModal from "../../components/modals/HelpModal";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CustomOverlay from "../../components/CustomOverlay";
import surahList from "../../assets/json/L_surahList.json";
import HelpButton from "../../components/HelpButton";
import { apiQuranAPi } from "../../env";
import ShareModal from "../../components/modals/ShareModal";

export default function BacaQuranDetil() {
    const [message, setMessage] = useState(null);

    const [isErrorFetch, setIsErrorFetch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isProcess, setisProcess] = useState(false);

    const [modalVisible, setModalVisible] = useState(false);
    const [modalShareVisible, setModalShareVisible] = useState(false);

    const [ayatData, setAyatData] = useState(null);
    const [prevAyat, setPrevAyat] = useState(null);
    const [nextAyat, setNextAyat] = useState(null);
    const [currentData, setCurrentData] = useState(null);

    const [audioUrl, setAudioUrl] = useState("");
    const [oldAudioUrl, setOldAudioUrl] = useState("");
    const [bacaHistory, setBacaHistory] = useState(null);

    // const reactSelectRef = useRef();
    const audioRef = useRef(null);
    const navigate = useNavigate();

    const { id, ayat } = useParams();

    const showShareModal = () => {
        setAyatData(currentData);
        setModalShareVisible(true);
    };

    const hideShareModal = () => {
        setModalShareVisible(false);
    };

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const nextAndPrevAyat = () => {
        const surahId = parseInt(id);

        const currentSurah = surahList.find(
            (surah) => surah.surahId === parseInt(surahId)
        );

        if (!currentSurah) {
            // Surah tidak ditemukan, mungkin ID tidak valid
            return {
                prevAyat: null,
                nextAyat: null,
            };
        }

        const totalAyat = currentSurah.ayatCount;

        // Menghitung nomor ayat sebelumnya dan selanjutnya
        const ayatId = parseInt(ayat);
        const prevAyatNumber = ayatId - 1;
        const nextAyatNumber = ayatId + 1;

        let prevSurah, nextSurah;
        if (prevAyatNumber < 1) {
            prevSurah = surahList.find(
                (surah) => surah.surahId === parseInt(surahId) - 1
            );
        }

        if (nextAyatNumber > totalAyat) {
            nextSurah = surahList.find(
                (surah) => surah.surahId === parseInt(surahId) + 1
            );
        }

        // Memeriksa jika ayat sebelumnya ada
        const prevAyat = prevSurah?.surahId
            ? {
                  surahId: prevSurah?.surahId,
                  ayatId: prevSurah?.ayatCount,
                  ...prevSurah,
              }
            : surahId !== 1 || (surahId === 1 && ayatId !== 1)
            ? { surahId: surahId, ayatId: prevAyatNumber, ...currentSurah }
            : null;

        // // Memeriksa jika ayat selanjutnya ada
        const nextAyat = nextSurah?.surahId
            ? { surahId: nextSurah?.surahId, ayatId: 1, ...nextSurah }
            : surahId !== 114 || (surahId === 114 && ayatId !== 6)
            ? { surahId: surahId, ayatId: nextAyatNumber, ...currentSurah }
            : null;

        setPrevAyat(prevAyat);
        setNextAyat(nextAyat);
    };

    const saveToBookmark = () => {
        let bookmark = JSON.parse(localStorage.getItem("baca-bookmark")) || [];

        const ayatNumber = currentData.number.inQuran;
        const getExistedAyatIndex = bookmark.findIndex(
            (item) => item.number.inQuran === ayatNumber
        );

        const newAyat = {
            ...currentData,
            numberOfVerses: currentData.surah.numberOfVerses,
            name: currentData.surah.name,
            numberSurah: currentData.surah.number,
            revelation: currentData.surah.revelation,
        };
        if (getExistedAyatIndex === -1) {
            bookmark.push(newAyat);
        } else {
            bookmark.splice(getExistedAyatIndex, 1);
        }

        localStorage.setItem("baca-bookmark", JSON.stringify(bookmark));
        setBacaHistory(bookmark);
    };

    const checkBookmarked = () => {
        const getData =
            bacaHistory.find(
                (item) => item.number.inQuran === currentData.number.inQuran
            ) || {};

        if (getData?.number?.inQuran) {
            return true;
        }
        return false;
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

    useEffect(() => {
        document.title = `Baca quran | QuraLearn`;

        setIsPlaying(false);
        setisProcess(true);
        async function fetchData() {
            try {
                await axios
                    .get(`${apiQuranAPi}/surah/${id}/${ayat}`)
                    .then((res) => {
                        setCurrentData(res?.data?.data);
                        let bookmark =
                            JSON.parse(localStorage.getItem("baca-bookmark")) ||
                            [];
                        setBacaHistory(bookmark);
                    })
                    .catch((err) => {
                        if (err?.response?.status === 404) {
                            navigate(`/baca-quran/${id}`);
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
    }, [id, ayat]);

    useEffect(() => {
        if (currentData?.number) {
            nextAndPrevAyat();
            setAudioUrl(currentData?.audio?.primary);
        }
    }, [currentData]);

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
                                        <Link
                                            to={`/baca-quran/${id}#${ayat}`}
                                            className="mb-3 flex items-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-4 h-4"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M15.75 19.5L8.25 12l7.5-7.5"
                                                />
                                            </svg>
                                            Kembali
                                        </Link>

                                        <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                            {
                                                currentData?.surah?.name
                                                    ?.transliteration?.id
                                            }
                                        </p>
                                        <div className="flex gap-2">
                                            <p>
                                                {
                                                    currentData?.surah
                                                        ?.numberOfVerses
                                                }{" "}
                                                ayat
                                            </p>
                                            <p> - </p>
                                            <p>
                                                {
                                                    currentData?.surah
                                                        ?.revelation?.id
                                                }
                                            </p>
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
                        <div className="flex justify-center mb-3 z-40 sticky top-4">
                            <div className="tabs tabs-boxed">
                                <Link
                                    className={`tab ${
                                        !prevAyat?.surahId
                                            ? ""
                                            : "text-gray-600 dark:text-gray-300 hover:tab-active"
                                    }`}
                                    to={
                                        prevAyat?.surahId &&
                                        `/baca-quran/${prevAyat?.surahId}/${prevAyat?.ayatId}`
                                    }
                                    disabled={!prevAyat?.surahId}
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
                                    {prevAyat ? (
                                        <p className="hidden sm:block sm:me-5">
                                            {"Ayat " +
                                                prevAyat?.ayatId +
                                                " - " +
                                                prevAyat?.name || "Tidak ada"}
                                        </p>
                                    ) : (
                                        <p className="hidden sm:block sm:ms-5">
                                            Tidak ada
                                        </p>
                                    )}
                                    <p className="block sm:hidden">
                                        Sebelumnya
                                    </p>
                                </Link>

                                <Link
                                    className={`tab ${
                                        !nextAyat?.surahId
                                            ? ""
                                            : "text-gray-600 dark:text-gray-300 hover:tab-active"
                                    }`}
                                    to={
                                        nextAyat?.surahId &&
                                        `/baca-quran/${nextAyat?.surahId}/${nextAyat?.ayatId}`
                                    }
                                    disabled={!nextAyat?.surahId}
                                >
                                    {nextAyat?.name ? (
                                        <p className="hidden sm:block sm:ms-5">
                                            {nextAyat?.name +
                                                " - " +
                                                " Ayat " +
                                                nextAyat?.ayatId || "Tidak ada"}
                                        </p>
                                    ) : (
                                        <p className="hidden sm:block sm:ms-5">
                                            Tidak ada
                                        </p>
                                    )}
                                    <p className="block sm:hidden">
                                        Selanjutnya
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

                    <p
                        className={`text-3xl font-uthman !leading-[50px] sm:!leading-[60px] text-center sm:text-4xl`}
                    >
                        {currentData?.surah?.preBismillah?.text?.arab}
                    </p>
                    <div className="divider my-2"></div>

                    {!isLoading ? (
                        !isErrorFetch ? (
                            <div className="py-5 px-3">
                                <div className="flex gap-1 justify-end">
                                    <button
                                        className="btn hidden py-1 px-1 text-sm h-fit min-h-fit bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400 sm:block"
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
                                                className="w-5 h-5 dark:text-gray-300"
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
                                                className="w-5 h-5 dark:text-gray-300"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
                                                />
                                            </svg>
                                        )}
                                    </button>
                                    <button
                                        className="btn hidden py-1 px-1 text-sm h-fit min-h-fit bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400 sm:block"
                                        type="button"
                                        onClick={() => saveToBookmark()}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill={`${
                                                checkBookmarked()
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
                                        className="btn hidden py-1 px-1 text-sm h-fit min-h-fit bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-green-100 dark:hover:bg-gray-800 dark:hover:border-gray-400 sm:block"
                                        type="button"
                                        onClick={showShareModal}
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

                                <div className="flex justify-between items-start py-5">
                                    <p className="font-semibold font-poppins">
                                        {currentData?.number?.inSurah}.
                                    </p>

                                    <p
                                        className={`text-3xl font-uthman !leading-[50px] sm:!leading-[60px] text-end my-3 sm:my-5 sm:text-4xl`}
                                    >
                                        {currentData?.text?.arab}
                                    </p>
                                </div>
                                <p>{currentData?.text?.transliteration?.en}</p>

                                <div className="grid sm:grid-cols-2 gap-2 mt-5">
                                    <div>
                                        <p className="font-bold">Terjemahan</p>
                                        <p className="text-sm">
                                            {currentData?.tafsir?.id?.short}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="font-bold">Tafsir</p>
                                        <p className="text-sm">
                                            {currentData?.tafsir?.id?.long}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Skeleton className="w-full h-48" />
                        )
                    ) : (
                        <Skeleton className="w-full h-48" />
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

            {modalShareVisible && (
                <ShareModal
                    {...{
                        hideModal: hideShareModal,
                        title: "[📖Quralearn%20baca%20quran]",
                        text: `Lihat%20deh%20ayat%20ini%0a${ayatData?.text?.arab}%0a%0aArtinya%0a${ayatData?.tafsir?.id?.short}`,
                        type: "BACA_QURAN",
                        data: ayatData,
                    }}
                />
            )}

            <Footer />
        </>
    );
}
