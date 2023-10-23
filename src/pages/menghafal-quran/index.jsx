import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
// import SpeechRecognition, {
//     useSpeechRecognition,
// } from "react-speech-recognition";

// LOCAL ASSETS
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { selectedDataVar } from "../../assets/js/selectedDataState";
import { useNavigate } from "react-router-dom";
import juzLists from "../../assets/json/L_juzList.json";
import surahLists from "../../assets/json/L_surahList.json";
import { useReactiveVar } from "@apollo/client";
import { checkAuthVar } from "../../assets/js/authState";
import axios from "axios";
import { apiBackendUrl } from "../../env";

export default function MenghafalQuran() {
    const [authData, setAuthData] = useState(null);
    const [surahData, setSurahData] = useState([]);
    const [visibleSurahCount, setVisibleSurahCount] = useState(12);
    const [tabBy, setTabBy] = useState("juz");
    const [isLoading, setIsLoading] = useState(true);
    const [hitories, setHitories] = useState([]);

    const checkAuthenticate = useReactiveVar(checkAuthVar);
    const navigate = useNavigate();
    const formRef = useRef();

    const showMoreSurahs = () => {
        // Tambah 15 surah pada setiap klik "Lihat Lainnya"
        setVisibleSurahCount((prevCount) => prevCount + 12);
    };

    const tabChangeHandler = (tab = "surah") => {
        if (tab == "juz") {
            setTabBy("surah");
        } else {
            setTabBy("juz");
        }

        setVisibleSurahCount(12);
        handleReset();
    };

    const getJuzDataById = (juzId) => {
        return juzLists.find((juz) => juz.id === juzId);
    };

    const getSurahDataById = (surahId) => {
        return surahData.find((surah) => surah.surahId === surahId);
    };

    const getMaxDisplayItems = (type) => {
        return type == "surah" ? 4 : 8;
    };

    const truncateAndJoin = (data, maxItems) => {
        if (data.length <= maxItems) {
            if (tabBy == "juz") {
                return data.map((item) => "Juz " + item.id).join(", ");
            }
            return data.map((item) => item.nama).join(", ");
        } else {
            let truncatedNames;
            const truncatedData = data.slice(0, maxItems);
            if (tabBy == "juz") {
                truncatedNames = truncatedData
                    .map((item) => item.id)
                    .join(", ");
            } else {
                truncatedNames = truncatedData
                    .map((item) => item.nama)
                    .join(", ");
            }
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

            if (tabBy == "juz") {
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
            } else if (tabBy == "surah") {
                const surahId = parseInt(checkboxId, 10);
                const surahData = getSurahDataById(surahId);
                console.log(surahData, surahId);

                return {
                    id: surahId,
                    surahStart: surahData.surahId,
                    ayatStart: 1,
                    ayatEnd: surahData.ayatCount,
                    tempatTurun: surahData?.revelation,
                    nama: surahData.name,
                    finished: false,
                };
            }
        });

        const optionText =
            dataSelected.length > 0
                ? tabBy == "surah"
                    ? truncateAndJoin(
                          dataSelected,
                          getMaxDisplayItems(tabBy),
                          tabBy
                      )
                    : tabBy == "juz"
                    ? truncateAndJoin(
                          dataSelected,
                          getMaxDisplayItems(tabBy),
                          tabBy
                      )
                    : "Belum memilih"
                : "Belum memilih";

        const optionData = {
            type: tabBy == "surah" ? "surah" : "juz",
            data: dataSelected,
            page: "menghafal-quran",
        };

        if (dataSelected.length > 0) {
            localStorage.setItem("selectedData", JSON.stringify(optionData));
            selectedDataVar(optionData);

            navigate("/menghafal-quran/mulai", { state: { accessible: true } });
        }

        showToast(optionText);
    };

    const handleReset = () => {
        // Menggunakan current untuk mengakses elemen form
        formRef.current.reset();
    };

    const showToast = (options = "tidak ada") => {
        toast("Anda memilih", {
            description: options,
            duration: 2500,
        });
    };

    useEffect(() => {
        document.title = "Menghafal Qur'an | QuraLearn";

        // Menggunakan Promise.all untuk menunggu kedua operasi selesai
        async function fetchData() {
            setIsLoading(true); // Atur isLoading menjadi true saat memuat data

            if (authData?.access_token) {
                try {
                    const response = await axios.get(
                        `${apiBackendUrl}/api/v1/quran/hafalan`,
                        {
                            headers: {
                                Authorization: `Bearer ${authData?.access_token}`,
                                "Content-Type": "application/json",
                                "ngrok-skip-browser-warning": true,
                            },
                        }
                    );

                    const data = response?.data;
                    if (data) {
                        // Jika data berhasil diambil, setHistories dengan data tersebut
                        setHitories(data.data);
                    }
                } catch (err) {
                    console.error(err);
                }
            } else {
                // Jika tidak ada token akses, ambil data dari localStorage
                const menghafalHistory =
                    JSON.parse(localStorage.getItem("menghafal-quran")) || [];
                setHitories(menghafalHistory);
                setSurahData(surahLists);
            }

            setIsLoading(false); // Atur isLoading menjadi false setelah kedua operasi selesai
        }

        fetchData();
    }, []);

    useEffect(() => {
        if (checkAuthenticate) {
            setAuthData(checkAuthenticate);
        }
    }, [checkAuthenticate]);

    // const {
    //     transcript,
    //     listening,
    //     resetTranscript,
    //     browserSupportsSpeechRecognition,
    // } = useSpeechRecognition();

    // const listeningNow = () => {
    //     SpeechRecognition.startListening({ language: "id" });
    // };

    return (
        <>
            <Navbar />

            <section className="container mx-auto mb-5 mt-14 p-2 max-w-4xl">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Menghafal qur&apos;an
                    </p>
                    <div className="tabs tabs-boxed">
                        <a
                            className={`tab${
                                tabBy == "juz" ? " tab-active" : ""
                            }`}
                            onClick={() => tabChangeHandler()}
                        >
                            Per-Juz
                        </a>
                        <a
                            className={`tab${
                                tabBy == "surah" ? " tab-active" : ""
                            }`}
                            onClick={() => tabChangeHandler("juz")}
                        >
                            Per-Surah
                        </a>
                    </div>
                </div>

                <form ref={formRef} onSubmit={handleStart}>
                    {tabBy == "juz" ? (
                        <>
                            <p className="font-poppins font-semibold text-lg mb-3">
                                Pilih juz
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-5">
                                {isLoading ? (
                                    <>
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                    </>
                                ) : (
                                    juzLists
                                        .slice(0, visibleSurahCount)
                                        .map((juz) => (
                                            <div key={juz.id}>
                                                <input
                                                    type="checkbox"
                                                    id={juz.id}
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
                                        ))
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <p className="font-poppins font-semibold text-lg mb-3">
                                Pilih surah
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-5">
                                {isLoading ? (
                                    <>
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                        <Skeleton className="h-14" />
                                    </>
                                ) : (
                                    surahData
                                        .slice(0, visibleSurahCount)
                                        .map((surah) => (
                                            <div key={surah.surahId}>
                                                <input
                                                    type="checkbox"
                                                    id={surah.surahId}
                                                    className="hidden peer"
                                                />
                                                <label
                                                    htmlFor={surah.surahId}
                                                    className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                                                >
                                                    <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base dark:group-hover:text-green-500">
                                                        {surah.name}
                                                    </p>
                                                    <p className="text-sm sm:text-base">
                                                        {surah.ayatCount} ayat
                                                    </p>
                                                </label>
                                            </div>
                                        ))
                                )}
                            </div>
                        </>
                    )}
                    <div className="flex justify-center gap-2">
                        {((tabBy == "surah" && visibleSurahCount <= 114) ||
                            (tabBy == "juz" && visibleSurahCount <= 30)) && (
                            <button
                                className={`btn${
                                    isLoading
                                        ? " btn-accent disabled cursor-not-allowed"
                                        : " bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                } py-2 px-3 h-fit min-h-fit text-sm`}
                                onClick={showMoreSurahs}
                                type="button"
                                disabled={isLoading || !surahData}
                            >
                                Tampilkan lebih
                            </button>
                        )}

                        <button
                            disabled={isLoading || !surahData}
                            className={`btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit ${
                                isLoading || !surahData
                                    ? "cursor-not-allowed"
                                    : ""
                            }`}
                        >
                            Mulai
                        </button>
                    </div>
                </form>
            </section>

            {/* SPEECH RECOGNITION */}
            {/* <div className="container mx-auto my-5 flex justify-center">
                <div>
                    <p>Microphone: {listening ? "on" : "off"}</p>
                    <button
                        onClick={listeningNow}
                        className="btn btn-primary me-1"
                    >
                        Start
                    </button>
                    <button
                        onClick={SpeechRecognition.stopListening}
                        className="btn btn-primary me-1"
                    >
                        Stop
                    </button>
                    <button
                        onClick={resetTranscript}
                        className="btn btn-primary me-1"
                    >
                        Reset
                    </button>
                    <p>{transcript}</p>
                </div>

                {!browserSupportsSpeechRecognition && (
                    <span>
                        Browser doesn&apos;t support speech recognition.
                    </span>
                )}
            </div> */}

            <section className="container mx-auto mb-10 mt-10 p-2 max-w-4xl">
                {isLoading ? (
                    <>
                        <Skeleton className="w-60 h-10 mb-3" />
                        <Skeleton className="w-full h-64" />
                        <Skeleton className="w-full h-64" />
                    </>
                ) : (
                    <>
                        {hitories.length >= 1 && (
                            <p className="font-poppins font-semibold mb-2 text-lg md:text-2xl">
                                Riwayat menghafal
                            </p>
                        )}
                        {hitories.length >= 1 &&
                            hitories.map((data, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="border border-gray-300 rounded-md px-6 py-4 mb-3 dark:border-gray-500"
                                    >
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="text-xs sm:text-sm">
                                                    Saya
                                                </p>
                                                <p className="font-semibold font-poppins text-sm sm:text-lg">
                                                    {data?.id
                                                        ? data.judul
                                                        : data.title}
                                                </p>
                                            </div>
                                            <div className="min-w-fit text-end">
                                                <p className="text-xs sm:text-sm ">
                                                    {data?.id
                                                        ? data.tanggal
                                                        : data.date}
                                                </p>
                                                <p className="font-poppins text-xs sm:text-base">
                                                    {data?.id
                                                        ? data.judulKanan
                                                        : data.rightTitle}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="divider" />
                                        <div>
                                            <p>Rangkuman</p>
                                            <div className="sm:flex justify-center items-center mb-3">
                                                <div className="text-center my-5 sm:my-0">
                                                    <p className="text-sm">
                                                        Durasi
                                                    </p>
                                                    <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                                        {data?.id
                                                            ? data.durasi
                                                            : data.duration}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                    </>
                )}
            </section>

            <Footer />
        </>
    );
}
