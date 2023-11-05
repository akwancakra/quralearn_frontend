import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useReactiveVar } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";
import axios from "axios";
// import SpeechRecognition, {
//     useSpeechRecognition,
// } from "react-speech-recognition";

// LOCAL ASSETS
import { checkAuthVar } from "../../assets/js/authState";
import { selectedDataVar } from "../../assets/js/selectedDataState";
import { apiBackendUrl } from "../../env";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import juzLists from "../../assets/json/L_juzList.json";
import surahLists from "../../assets/json/L_surahList.json";

const customStyles = {
    control: (provided, state) => ({
        ...provided,
        border:
            state.isFocused || state.isHovered || state.isSelected
                ? "1px solid green"
                : provided.border,
        boxShadow:
            state.isFocused || state.isHovered || state.isSelected
                ? "0 0 5px #BDEBB8"
                : provided.boxShadow,
        borderRadius: "0.375rem",
        outline: "none",
        ":hover": {
            border:
                state.isFocused || state.isSelected
                    ? "1px solid green"
                    : "1px solid #ccc",
        },
        // "@media (min-width: 640px)": {
        //     minWidth: "220px",
        //     maxWidth: "220px",
        // },
        // "@media (max-width: 640px)": {
        //     width: "100%",
        // },
    }),
    dropdownIndicator: (provided, state) => ({
        ...provided,
        color: state.isFocused || state.isHovered ? "#BDEBB8" : provided.color,
    }),
    option: (provided, state) => ({
        ...provided,
        fontSize: "0.875rem",
        background: state.isFocused || state.isSelected ? "#70A769" : "#FFF",
        color: state.isFocused || state.isSelected ? "#FFF" : "#000",
        ":hover": {
            background: "#E9FFE7",
            color: "#000",
        },
    }),
};

export default function MenghafalQuran() {
    const [authData, setAuthData] = useState(null);
    const [surahData, setSurahData] = useState([]);
    const [visibleSurahCount, setVisibleSurahCount] = useState(12);
    const [tabBy, setTabBy] = useState("juz");
    const [isLoading, setIsLoading] = useState(true);
    const [hitories, setHitories] = useState([]);

    const [selectedSurah, setSelectedSurah] = useState([]);
    const [checkboxStates, setCheckboxStates] = useState({});

    const checkAuthenticate = useReactiveVar(checkAuthVar);
    const navigate = useNavigate();
    const formRef = useRef();

    const options = surahLists.map((surah) => {
        return {
            value: surah.surahId,
            label:
                surah.surahId +
                ". " +
                surah.name +
                " - " +
                surah.ayatCount +
                " ayat",
        };
    });

    // Handle change event when options are selected
    const handleSurahChange = (selectedOptions) => {
        // Sorting selected options by value in ascending order
        selectedOptions.sort((a, b) => a.value - b.value);
        setSelectedSurah(selectedOptions);

        // Membuat objek yang akan digunakan untuk mengatur status checkbox
        const selectedSurahIds = selectedOptions.map((option) => option.value);

        // Memperbarui checkboxStates berdasarkan pilihan pengguna
        setCheckboxStates((prevCheckboxStates) => {
            const updatedCheckboxStates = { ...prevCheckboxStates };
            surahData.forEach((surah) => {
                updatedCheckboxStates[surah.surahId] =
                    selectedSurahIds.includes(surah.surahId);
            });
            return updatedCheckboxStates;
        });

        console.log(selectedSurah);
    };

    const handleCheckboxChange = (surahId, isChecked) => {
        // console.log(surahId, isChecked);

        let newSelectedSurah = []; // Duplikat array selectedSurah
        if (selectedSurah?.length >= 1) {
            newSelectedSurah = [...selectedSurah];
        }

        // Cek apakah item dengan surahId sudah ada dalam newSelectedSurah
        const existingItemIndex = newSelectedSurah.findIndex(
            (item) => item.value === surahId
        );

        if (isChecked) {
            // Jika isChecked adalah true dan item belum ada dalam newSelectedSurah, tambahkan item
            if (existingItemIndex === -1) {
                options.forEach((item) => {
                    if (item.value === surahId) {
                        newSelectedSurah.push(item);
                    }
                });
            }
        } else {
            // Jika isChecked adalah false dan item ada dalam newSelectedSurah, hapus item
            if (existingItemIndex !== -1) {
                newSelectedSurah.splice(existingItemIndex, 1);
            }
        }

        newSelectedSurah.sort((a, b) => a.value - b.value);
        setSelectedSurah(newSelectedSurah);

        setCheckboxStates((prevCheckboxStates) => {
            const updatedCheckboxStates = { ...prevCheckboxStates };

            surahData.slice(0, visibleSurahCount).forEach((surah) => {
                if (surah.surahId === surahId) {
                    // Cek apakah checkbox dicentang
                    updatedCheckboxStates[surah.surahId] = isChecked;
                }
            });
            return updatedCheckboxStates;
        });
    };

    const showMoreSurahs = () => {
        // Tambah 15 surah pada setiap klik "Lihat Lainnya"
        setVisibleSurahCount((prevCount) => prevCount + 12);
    };

    const tabChangeHandler = (tab = "surah") => {
        handleReset();

        if (tab == "juz") {
            setTabBy("surah");
        } else {
            setTabBy("juz");
        }

        setVisibleSurahCount(12);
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

        let checkedCheckboxes;
        if (tabBy == "juz") {
            const inputCheckboxes = Array.from(
                formRef.current.querySelectorAll(
                    'input[type="checkbox"]:checked'
                )
            );

            checkedCheckboxes = inputCheckboxes?.map((checkbox) => {
                return checkbox.id;
            });
        } else {
            // Dapatkan semua checkbox yang dicentang
            checkedCheckboxes = selectedSurah?.map((item) => item.value);
        }

        const dataSelected = checkedCheckboxes?.map((checkbox) => {
            // const checkboxId = checkbox.id;

            if (tabBy == "juz") {
                const juzId = parseInt(checkbox, 10);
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
                const surahId = parseInt(checkbox, 10);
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
            dataSelected?.length > 0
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

        if (dataSelected?.length > 0) {
            localStorage.setItem("selectedData", JSON.stringify(optionData));
            selectedDataVar(optionData);

            navigate("/menghafal-quran/mulai", { state: { accessible: true } });
        }

        showToast(optionText);
    };

    const handleReset = () => {
        formRef.current.reset();
        if (tabBy == "surah") {
            // Menggunakan current untuk mengakses elemen form
            setCheckboxStates((prevCheckboxStates) => {
                const updatedCheckboxStates = { ...prevCheckboxStates };

                surahData.slice(0, visibleSurahCount).forEach((surah) => {
                    updatedCheckboxStates[surah.surahId] = false;
                });
                return updatedCheckboxStates;
            });
            setSelectedSurah(null);
        }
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
                    if (data && data.data) {
                        data.data.sort(
                            (a, b) => new Date(b.tanggal) - new Date(a.tanggal)
                        );
                    }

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
    }, [authData]);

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

                            <div className="mb-3">
                                <Select
                                    id="selectSurah"
                                    name="surah"
                                    placeholder="Surah..."
                                    className="my-react-select-container flex-grow w-full"
                                    classNamePrefix="my-react-select"
                                    options={options}
                                    styles={customStyles}
                                    value={selectedSurah}
                                    onChange={handleSurahChange}
                                    isMulti
                                />
                            </div>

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
                                                    id={surah.surahId}
                                                    type="checkbox"
                                                    className="hidden peer"
                                                    checked={
                                                        checkboxStates[
                                                            surah.surahId
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        handleCheckboxChange(
                                                            surah.surahId,
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                                <label
                                                    htmlFor={surah.surahId}
                                                    className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                                                >
                                                    <div>
                                                        <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base dark:group-hover:text-green-500">
                                                            {surah.name}
                                                        </p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                                            {surah.revelation}
                                                        </p>
                                                    </div>

                                                    <div className="text-center">
                                                        <p className="font-surahnames text-2xl sm:text-3xl">
                                                            {surah.surahId
                                                                .toString()
                                                                .padStart(
                                                                    3,
                                                                    "0"
                                                                )}
                                                        </p>
                                                        <p className="text-sm sm:text-xs">
                                                            {surah.ayatCount}{" "}
                                                            ayat
                                                        </p>
                                                    </div>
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

            {hitories?.length >= 1 && (
                <section className="container mx-auto mb-10 mt-10 p-2 max-w-4xl">
                    {isLoading ? (
                        <>
                            <Skeleton className="w-60 h-10 mb-3" />
                            <Skeleton className="w-full h-64" />
                            <Skeleton className="w-full h-64" />
                        </>
                    ) : (
                        <>
                            <p className="font-poppins font-semibold mb-2 text-lg md:text-2xl">
                                Riwayat menghafal
                            </p>
                            {hitories?.length >= 1 &&
                                hitories?.map((data, index) => {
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
                                                        {data?.judul
                                                            ? data.judul
                                                            : data.title}
                                                    </p>
                                                </div>
                                                <div className="min-w-fit text-end">
                                                    <p className="text-xs sm:text-sm ">
                                                        {data?.judul
                                                            ? data.tanggal
                                                            : data.date}
                                                    </p>
                                                    <p className="font-poppins text-xs sm:text-base">
                                                        {data?.judul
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
                                                            {data?.judul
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
            )}

            <Footer />
        </>
    );
}
