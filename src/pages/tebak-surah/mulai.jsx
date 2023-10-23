import { useEffect, useRef, useState } from "react";
import Select from "react-select";
import { useReactiveVar } from "@apollo/client";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// LOCAL COMPS
import { selectedDataVar } from "../../assets/js/selectedDataState";
import HelpModal from "../../components/modals/HelpModal";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import juzLists from "../../assets/json/L_juzList.json";
import ResultQuestion from "../../components/tebak-surah/ResultQuestion";
import { fetchData } from "../../assets/js/quranApi";
import CustomOverlay from "../../components/CustomOverlay";
import surahList from "../../assets/json/L_surahList.json";

const getWidthStyles = (width) => ({
    control: (provided) => ({
        ...provided,
        "@media (min-width: 640px)": {
            minWidth: width,
            maxWidth: width,
        },
        "@media (max-width: 640px)": {
            maxWidth: "100%",
        },
    }),
});

const customStylesMetode1 = getWidthStyles("220px"); // Contoh lebar 220px
const customStylesMetode2 = getWidthStyles("350px"); // Contoh lebar 150px

export default function TebakSurahMulai() {
    const [isErrorFetch, setIsErrorFetch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingButton, setLoadingButton] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isProcess, setisProcess] = useState(false);

    const [selectedOption, setSelectedOption] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [title, setTitle] = useState("");
    const [allGroupedSurahs, setAllGroupedSurahs] = useState([]);
    const [currentAyat, setCurrentAyat] = useState([]);

    const [currentAyatData, setCurrentAyatData] = useState([]);
    const [audioUrl, setAudioUrl] = useState("");
    const [oldAudioUrl, setOldAudioUrl] = useState("");

    const [isPaused, setIsPaused] = useState(false);
    const [isDone, setIsDone] = useState(false);

    // const reactSelectRef = useRef();
    const audioRef = useRef(null);
    const selectedDatas = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const location = useLocation();
    const receivedData = location.state;

    const groupedOptions = juzLists.map((juz) => {
        const options = allGroupedSurahs[juz.id] || [];
        return {
            label: "Juz " + juz.id,
            options: options,
        };
    });

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    // MASUK KE PENGOLAHAN DATA

    // BUAT DAPETIN AYAT DI SURAH PADA AWAL MULAI
    const getAyatFromSurah = (startAyat, endAyat, surahId) => {
        let minAyatCount, maxAyatCount;
        if (endAyat - startAyat <= 4) {
            minAyatCount = 1;
            maxAyatCount = 1;
        } else if (endAyat - startAyat <= 10) {
            minAyatCount = 2;
            maxAyatCount = 3;
        } else if (endAyat - startAyat <= 20) {
            minAyatCount = 4;
            maxAyatCount = 5;
        } else {
            minAyatCount = 6;
            maxAyatCount = 7;
        }

        // GETTING SURAH BY ID
        // const surah = surahList.find((item) => item.surahId == surahId);
        // const { data } = await fetchData(surahId);

        // Menghitung jumlah ayat yang akan diambil secara acak
        const numberOfAyatToGet =
            Math.floor(Math.random() * (maxAyatCount - minAyatCount + 1)) +
            minAyatCount; // BISA DIGANTI SESUAI MISAL BUAT TESTING 3 AJA

        const selectedAyat = [];
        if (startAyat === endAyat) {
            selectedAyat.push(startAyat);
        } else {
            while (
                selectedAyat.length < numberOfAyatToGet &&
                selectedAyat.length < endAyat - startAyat
            ) {
                let randomAyahNumber;
                do {
                    randomAyahNumber =
                        Math.floor(Math.random() * (endAyat - startAyat + 1)) +
                        startAyat;
                } while (
                    selectedAyat.includes(randomAyahNumber) ||
                    randomAyahNumber === endAyat
                );

                selectedAyat.push(randomAyahNumber);
            }
        }

        // Mengurutkan ayat-ayat jika metodenya adalah "urut"
        if (selectedDatas.method == "urut") {
            selectedAyat.sort((a, b) => a - b);
        }

        const selectedAyatObj = selectedAyat.map((number) => {
            const foundJuz = juzLists.find((data) => {
                if (
                    (surahId === data.surahStart && number >= data.ayatStart) ||
                    (surahId === data.surahEnd && number <= data.ayatEnd) ||
                    (surahId >= data.surahStart &&
                        surahId <= data.surahEnd &&
                        surahId != data.surahStart &&
                        surahId != data.surahEnd)
                ) {
                    return data;
                }
                // Pindahkan pernyataan pengembalian data di atas keluar dari if statement

                return null; // Jika tidak ada kecocokan, kembalikan null
            });

            // Mengambil data.id dari objek juz yang sesuai
            const juzId = foundJuz ? foundJuz.id : null;

            return {
                juzId, // Menggunakan juzId dari blok .map
                surahId,
                number, // Menggunakan number dari blok .map
                // audio: surah.verses[number - 1].audio.primary,
                finished: false,
                correct: null,
                attempts: 0,
            };
        });

        return selectedAyatObj;
    };

    function shuffleArray(arr) {
        return arr.sort(() => Math.random() - 0.5);
    }

    // const getNextAyat = () => {
    //     const currSurahByJuz = currentAyat.find((data) => !data.finished);

    //     if (currSurahByJuz) {
    //         return currSurahByJuz.ayats.find((data) => !data.finished) || null;
    //     } else {
    //         return null;
    //     }
    // };

    // UNTUK DIPAKAI PADA REACT SELECT SURAH
    const groupSurahsByJuz = (juzData) => {
        const surahsByJuz = {};

        // Gunakan map untuk menjalankan operasi async
        juzData.map((juz) => {
            const surahsInJuzOpt = [];
            for (let i = juz.surahStart; i <= juz.surahEnd; i++) {
                const surah = surahList.find((item) => item.surahId == i);

                if (surah) {
                    const surahLabel = {
                        value: i,
                        label: i + ". " + surah.name,
                    };
                    surahsInJuzOpt.push(surahLabel);
                }
            }
            surahsByJuz[juz.id] = surahsInJuzOpt;
        });

        return surahsByJuz;
    };

    // BUAT DIPAKE UNTUK DAPETIN RANDOM AYAT
    const allSurahsInJuz = (juzData) => {
        const surahsByJuz = [];

        // Gunakan map untuk menjalankan operasi async
        // const promises =
        juzData.map((juz) => {
            for (let i = juz.surahStart; i <= juz.surahEnd; i++) {
                const surah = surahList.find((item) => item.surahId == i);
                // const { data } = await fetchData(i);

                if (surah) {
                    surahsByJuz.push({
                        id: surah.surahId,
                        numberOfVerses: surah.ayatCount,
                        ayatStart: i == juz.surahStart ? juz.ayatStart : 1,
                        ayatEnd:
                            i == juz.surahEnd ? juz.ayatEnd : surah.ayatCount,
                        finished: false,
                    });
                }
            }
        });

        // Tunggu semua promise selesai dan kumpulkan hasilnya
        // await Promise.all(promises);

        return surahsByJuz;
    };

    // DAPETING SELURUHT AYAT BERDASARKAN SURAH ID DARI DATA DAFTAR JUZ
    const getAyats = (surahData) => {
        const allAyat = [];

        // await Promise.all(
        surahData.map((surah) => {
            const ayatForSurah = getAyatFromSurah(
                surah.ayatStart,
                surah.ayatEnd,
                surah.id
            );
            allAyat.push(...ayatForSurah);
        });
        // );

        // Kelompokkan data berdasarkan juzId
        const groupedData = allAyat.reduce((acc, ayat) => {
            if (!acc[ayat.juzId]) {
                acc[ayat.juzId] = [];
            }
            acc[ayat.juzId].push(ayat);
            return acc;
        }, {});

        // Lakukan pemangkasan dan pengacakan pada setiap grup
        const trimmedAndShuffledData = Object.values(groupedData).map(
            (group) => {
                // Acak data dalam grup
                const shuffledGroup = shuffleArray(group);

                // Potong data jika lebih dari 12 ayat
                const trimmedGroup = shuffledGroup.slice(0, 2); // GANTI KE 12

                return trimmedGroup;
            }
        );

        // Gabungkan kembali semua grup menjadi satu array
        const trimmedAndShuffledAyatData = [].concat(...trimmedAndShuffledData);

        if (selectedDatas.method === "acak") {
            return shuffleArray(trimmedAndShuffledAyatData);
        }

        // Urutkan berdasarkan surahId
        return trimmedAndShuffledAyatData;
    };

    // BUAT BIKIN JUDUL HALAMAN
    const createJuzTitle = () => {
        const sortedIds = selectedDatas.data
            .map((item) => item.id)
            .sort((a, b) => a - b);

        const juzTitles = [];
        let startId = sortedIds[0];
        let endId = startId;

        for (let i = 1; i < sortedIds.length; i++) {
            if (sortedIds[i] === endId + 1) {
                // ID berurutan, perpanjang rentang
                endId = sortedIds[i];
            } else {
                // ID tidak berurutan, tambahkan judul ke daftar
                if (startId === endId) {
                    juzTitles.push(`Juz ${startId}`);
                } else {
                    juzTitles.push(`Juz ${startId}-${endId}`);
                }

                // Reset startId dan endId
                startId = endId = sortedIds[i];
            }
        }

        // Tambahkan judul terakhir
        if (startId === endId) {
            juzTitles.push(`Juz ${startId}`);
        } else {
            juzTitles.push(`Juz ${startId}-${endId}`);
        }

        return juzTitles.join(", ");
    };

    // DAPETIN PER-AYAT
    const getNextUnfinishedAyat = () => {
        return currentAyat.find((data) => !data.finished);
    };

    // BUAT DAPETIN AYAT PADA SURAH TERTENTU
    const getDetilAyat = async (surahId, ayatId) => {
        // Temukan surah dengan surahId yang sesuai
        const { data } = await fetchData(surahId, ayatId);

        return { ...data, surahId };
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

    // const playSound = (numberOfTimes = 1) => {
    //     setIsPlaying(true); // Toggle the playing state
    //     setOldAudioUrl(audioUrl);

    //     let playCount = 0;
    //     if (!isPlaying) {
    //         if (!audio || audioUrl != oldAudioUrl) {
    //             const newAudio = new Audio(audioUrl);
    //             setAudio(newAudio);

    //             newAudio.addEventListener("ended", () => {
    //                 if (numberOfTimes > 1) {
    //                     playCount++;
    //                     if (playCount < numberOfTimes) {
    //                         newAudio.play();
    //                     } else {
    //                         setIsPlaying(false);
    //                     }
    //                 }
    //             });

    //             newAudio.play();
    //         } else if (audio && audioUrl == oldAudioUrl) {
    //             // Gunakan audio yang sudah ada
    //             audio.addEventListener("ended", () => {
    //                 if (numberOfTimes > 1) {
    //                     playCount++;
    //                     if (playCount < numberOfTimes) {
    //                         audio.play();
    //                     } else {
    //                         setIsPlaying(false);
    //                     }
    //                 }
    //             });

    //             audio.play();
    //         }
    //     } else {
    //         audio.pause();
    //     }
    // };

    // const stopSound = () => {
    //     if (audio) {
    //         audio.pause();
    //         audio.currentTime = 0;
    //         setIsPlaying(false);
    //     }
    // };

    // CHECKING THE ANSWER
    const handleSelectChange = (selected) => {
        // console.log(selected);
        setSelectedOption(selected.value); // Menyimpan nilai terpilih ke state
    };

    const checkAnswer = () => {
        if (selectedOption) {
            // Lakukan sesuatu dengan selectedOption
            const currentDate = new Date();
            const formattedDate = currentDate.toISOString();
            const isCorrect = currentAyatData.surahId === selectedOption;

            console.log(currentAyat);

            currentAyat.map((ayat) => {
                if (
                    ayat.surahId == currentAyatData.surahId &&
                    ayat.number == currentAyatData.number.inSurah
                ) {
                    ayat.finished = true;
                    ayat.correct = isCorrect;
                    ayat.attempts = ayat.attempts ? ayat.attempts + 1 : 1;
                    ayat.quizEnd = formattedDate;
                }
            });

            setIsPaused(true);
            console.log(currentAyat);

            // Perbarui state jika Anda menggunakan state management
            // setAyatData(currentAyat); // Pastikan sesuaikan dengan state yang Anda gunakan
        } else {
            showToast();
        }
    };

    const showToast = (
        title = "Anda belum memilih",
        description = "Pilih surah terlebih dahulu!"
    ) => {
        toast(title, {
            description,
            duration: 2500,
        });
    };

    const refetchIfError = async () => {
        setIsLoading(true);
        setLoadingButton(true);
        setisProcess(true);

        try {
            await initializeNextAyat();

            setIsErrorFetch(false);
            setisProcess(false);
        } catch (error) {
            await new Promise((resolve) => setTimeout(resolve, 3000));
            setIsErrorFetch(true);
            setisProcess(false);
        }
    };

    const initializeNextAyat = async () => {
        setIsLoading(true);
        try {
            if (currentAyat.length > 1) {
                const nextAyat = getNextUnfinishedAyat();

                // LANGSUNG DAPETIN
                if (nextAyat) {
                    const currentDate = new Date();
                    const formattedDate = currentDate.toISOString();

                    const currAyat = await getDetilAyat(
                        nextAyat?.surahId,
                        nextAyat?.number
                    );

                    currentAyat.map((ayat) => {
                        if (
                            ayat.surahId === currAyat.surahId &&
                            ayat.number === currAyat.number.inSurah
                        ) {
                            // Ubah attempt menjadi 1 dan correct menjadi true
                            ayat.quizStart = formattedDate;
                        }
                    });

                    if (currAyat) {
                        setAudioUrl(currAyat.audio.primary);
                        setCurrentAyatData(currAyat);
                        setIsLoading(false);
                        setLoadingButton(false);
                        setIsErrorFetch(false);
                    }

                    setIsPaused(false);
                } else {
                    setIsDone(true);
                    setIsErrorFetch(false);

                    const currentDate = new Date();
                    const formattedDate = currentDate.toISOString();
                    selectedDatas.quizEnd = formattedDate;
                    selectedDatas.finished = true;

                    navigate("/tebak-surah/hasil", {
                        state: { currentAyat, title, accessible: true },
                    });
                }
            }
        } catch (error) {
            setIsLoading(false);
            setLoadingButton(false);
            setIsErrorFetch(true);
            console.error("Ada masalah", error);
            throw error; // Melemparkan kembali error untuk penanganan lebih lanjut
        }
    };

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";

        // NTAR DIGANTI PAKE LOCAL STATE MANAGEMENT
        if (!receivedData?.accessible) {
            navigate("/tebak-surah");
        }

        setisProcess(true);
        function fetchData() {
            try {
                if (currentAyat.length < 1) {
                    const groupedSurahs = groupSurahsByJuz(selectedDatas.data);
                    const newTitle = createJuzTitle();
                    setTitle(newTitle);
                    setAllGroupedSurahs(groupedSurahs);

                    const allSurahs = allSurahsInJuz(selectedDatas.data);
                    if (allSurahs) {
                        const allRandomAyats = getAyats(allSurahs);
                        setCurrentAyat(allRandomAyats);
                    }

                    // NTAR DIGANTI PAKE LOCAL STATE MANAGEMENT
                    if (selectedDatas?.finished) {
                        navigate("/tebak-surah/hasil", {
                            state: { currentAyat, title, accessible: true },
                        });
                    }
                }
            } catch (error) {
                // Tangani kesalahan jika diperlukan
                console.error("Ada masalah", error);
                setIsLoading(false);
                setLoadingButton(false);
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
    }, []);

    useEffect(() => {
        async function fetchData() {
            await initializeNextAyat();
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        }

        fetchData();
    }, [currentAyat]);

    return (
        <>
            <CustomOverlay visible={isProcess || isLoading} />
            <Navbar />

            <section className="bg-primary-green relative dark:bg-green-600">
                {/* <div className="absolute -right-16 -top-8 -z-10">
                    <img
                        src="images/assets/eclipse.png"
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div> */}
                <div className="container mx-auto py-10 px-2 sm:px-2">
                    <div className="text-white flex items-center gap-2 mb-5">
                        <div>
                            {isErrorFetch || isLoading || loadingButton ? (
                                <Skeleton className="h-9 w-80 sm:w-44" />
                            ) : (
                                <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                    {title}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="sm:flex">
                        <Select
                            isSearchable={false}
                            styles={customStylesMetode1}
                            placeholder={selectedDatas.method}
                            isDisabled={true}
                            classNamePrefix="my-react-select"
                            className="my-react-select-container capitalize"
                        />
                    </div>
                </div>
            </section>

            {!isDone && (
                <section className="container mx-auto my-10 p-2 max-w-4xl sm:p-2">
                    <div className="flex justify-center items-center mb-5">
                        {/* <button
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
                        </button> */}
                        <p className="font-poppins font-semibold text-sm text-center sm:text-base">
                            Surah apakah dari ayat berikut
                        </p>
                        {/* <button
                            className={`btn${
                                loadingButton || isLoading || isPlaying
                                    ? " btn-accent disabled cursor-not-allowed"
                                    : " btn-primary"
                            } py-2 px-3 h-fit min-h-fit text-sm`}
                            disabled={loadingButton || isLoading || isPlaying}
                            onClick={() => nextAyatHandler()}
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
                        </button> */}
                    </div>

                    {/* TEXT QURAN */}
                    <div className="flex justify-end items-start mb-5">
                        <div>
                            {!isLoading ? (
                                !isErrorFetch ? (
                                    <p
                                        className={`text-3xl font-uthman !leading-[50px] sm:!leading-[60px] text-end sm:text-4xl`}
                                    >
                                        {currentAyatData?.text?.arab}
                                    </p>
                                ) : (
                                    <div className="flex flex-col justify-end w-60 sm:w-96">
                                        <Skeleton className="h-10" />
                                    </div>
                                )
                            ) : (
                                <div className="flex flex-col justify-end w-60 sm:w-96">
                                    <Skeleton className="h-10" />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex justify-center items-center gap-2 my-3">
                        <button
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                            onClick={showModal}
                        >
                            Bantuan
                        </button>
                        <button
                            className={`btn ${
                                loadingButton || isLoading || isErrorFetch
                                    ? "btn-accent bg-gray-400 cursor-not-allowed"
                                    : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            } py-2 px-2 text-sm h-fit min-h-fit me-2`}
                            type="button"
                            disabled={
                                loadingButton || isLoading || isErrorFetch
                            }
                            onClick={() =>
                                (!loadingButton ||
                                    !isLoading ||
                                    !isErrorFetch) &&
                                isPlaying
                                    ? stopSound()
                                    : handlePlay()
                            }
                        >
                            {isPlaying ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    className={`bi bi-stop-circle w-6 h-6 ${
                                        isLoading || loadingButton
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
                                    className={`bi bi-repeat w-6 h-6 ${
                                        isLoading || loadingButton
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

                    <p className="text-center font-poppins font-semibold mb-3">
                        {isPaused ? "Jawaban anda" : "Jawab"}
                    </p>
                    {isPaused ? (
                        <ResultQuestion
                            {...{
                                ayatIndex: currentAyatData.number.inSurah,
                                surahId: currentAyatData.surahId,
                                selectedOption,
                                loadingButton,
                                isLoading,
                                isPlaying,
                                initializeNextAyat,
                                isErrorFetch,
                            }}
                        />
                    ) : (
                        <div className="flex justify-center gap-2">
                            <Select
                                placeholder="Pilih surah..."
                                options={groupedOptions}
                                styles={customStylesMetode2}
                                classNamePrefix="my-react-select"
                                className="my-react-select-container w-full sm:w-auto"
                                isDisabled={
                                    loadingButton || isLoading || isPlaying
                                }
                                onChange={handleSelectChange}
                                // ref={reactSelectRef}
                            />
                            <button
                                className={`btn ${
                                    loadingButton || isLoading || isPlaying
                                        ? "btn-accent disabled cursor-not-allowed"
                                        : "btn btn-primary"
                                } text-white py-2 px-3 text-sm h-fit min-h-fit`}
                                disabled={
                                    loadingButton || isLoading || isPlaying
                                }
                                onClick={checkAnswer}
                            >
                                Kirim
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* AUDIO HERE */}
            {/* <audio
                id="audioPlayer"
                className="hidden"
                onCanPlay={() => setIsLoading(false)}
                src={audioUrl}
                preload="auto"
            /> */}

            {isErrorFetch && (
                <div className="fixed bottom-3 right-3 shadow-md z-[200]">
                    <button
                        className={`btn ${
                            isLoading || loadingButton
                                ? "btn-ghost disabled cursor-not-allowed"
                                : "btn-primary dark:bg-primary-ulgreen dark:text-primary dark:hover:bg-primary-lgreen"
                        } rounded-md`}
                        disabled={isLoading || loadingButton}
                        onClick={async () => await refetchIfError()}
                    >
                        Refresh data
                    </button>
                </div>
            )}

            {modalVisible && <HelpModal {...{ hideModal }} />}

            <Footer />
        </>
    );
}
