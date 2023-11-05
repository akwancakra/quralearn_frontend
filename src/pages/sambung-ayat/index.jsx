import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReactiveVar } from "@apollo/client";
import { toast } from "sonner";
import Select from "react-select";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// LOCAL COMPS
import { checkAuthVar } from "../../assets/js/authState";
import { selectedDataVar } from "../../assets/js/selectedDataState";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import juzLists from "../../assets/json/L_juzList.json";
import surahLists from "../../assets/json/L_surahList.json";
import CustomOverlay from "../../components/CustomOverlay";
import { apiBackendUrl } from "../../env";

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

export default function SambungAyat() {
    const [authData, setAuthData] = useState(null);
    const [surahData, setSurahData] = useState([]);
    const [visibleSurahCount, setVisibleSurahCount] = useState(12);
    const [tabBy, setTabBy] = useState("juz");
    const [isLoading, setIsLoading] = useState(true);
    const [isProcess, setIsProcess] = useState(false);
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

    useEffect(() => {
        document.title = "Sambung ayat | QuraLearn";

        async function fetchData() {
            setIsLoading(true); // Atur isLoading menjadi true saat memuat data

            if (authData?.access_token) {
                try {
                    const response = await axios.get(
                        `${apiBackendUrl}/api/v1/quran/kuis/SAMBUNG_AYAT`,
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
                const sambungHistory = JSON.parse(
                    localStorage.getItem("sambung-ayat")
                );
                setHitories(sambungHistory);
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

    // useEffect(() => {
    //     const newCheckboxStates = {};
    //     surahData.slice(0, visibleSurahCount).forEach((surah) => {
    //         // console.log(surah, selectedSurah);
    //         newCheckboxStates[surah.surahId] = selectedSurah.some(
    //             (selected) => selected.value === surah.surahId
    //         );
    //     });
    //     setCheckboxStates(newCheckboxStates);
    //     // console.log(newCheckboxStates);
    // }, [selectedSurah]);

    // ============================================================================
    // BUAT DAPETIN DATA AYAT-AYAT PADA SURAH DI JUZ YANG DIPILIH
    // ============================================================================

    const getRandomAyatFromSurah = (
        method = "acak",
        minStartAyat,
        maxEndAyat
    ) => {
        // Menghitung minAyatCount dan maxAyatCount berdasarkan maxEndAyat
        let minAyatCount, maxAyatCount;
        if (maxEndAyat - minStartAyat <= 4) {
            minAyatCount = 1;
            maxAyatCount = 1;
        } else if (maxEndAyat - minStartAyat <= 10) {
            minAyatCount = 2;
            maxAyatCount = 3;
        } else if (maxEndAyat - minStartAyat <= 20) {
            minAyatCount = 4;
            maxAyatCount = 5;
        } else if (maxEndAyat - minStartAyat <= 30) {
            minAyatCount = 6;
            maxAyatCount = 8;
        } else if (maxEndAyat - minStartAyat <= 50) {
            minAyatCount = 9;
            maxAyatCount = 11;
        } else if (maxEndAyat - minStartAyat <= 75) {
            minAyatCount = 12;
            maxAyatCount = 13;
        } else if (maxEndAyat - minStartAyat <= 150) {
            minAyatCount = 14;
            maxAyatCount = 16;
        } else {
            minAyatCount = 17;
            maxAyatCount = 20;
        }

        // GETTING SURAH BY ID
        // const { data } = await fetchData(surahId);

        // Menghitung jumlah ayat yang akan diambil secara acak
        const numberOfAyatToGet =
            Math.floor(Math.random() * (maxAyatCount - minAyatCount + 1)) +
            minAyatCount;

        const selectedAyat = [];
        if (minStartAyat === maxEndAyat) {
            selectedAyat.push(minStartAyat);
        } else {
            while (
                selectedAyat.length < numberOfAyatToGet &&
                selectedAyat.length < maxEndAyat - minStartAyat
            ) {
                let randomAyahNumber;
                do {
                    randomAyahNumber =
                        Math.floor(
                            Math.random() * (maxEndAyat - minStartAyat + 1)
                        ) + minStartAyat;
                } while (
                    selectedAyat.includes(randomAyahNumber) ||
                    randomAyahNumber === maxEndAyat
                );

                selectedAyat.push(randomAyahNumber);
            }
        }

        // DEVELOPMENT
        selectedAyat.slice(0, 3); // NTAR APUS INI

        // Mengurutkan ayat-ayat jika metodenya adalah "urut"
        if (method === "urut") {
            selectedAyat.sort((a, b) => a - b);
        }

        // Mengubah array angka menjadi objek ayat dengan properti finished
        const selectedAyatObj = selectedAyat.map((number) => ({
            number,
            // audio: data.verses[number - 1].audio.primary,
            finished: false,
        }));

        return selectedAyatObj;
    };

    const getAyatsByJuzDatas = (fetchedAllSurahs) => {
        const combinedAyatPerJuz = {};

        fetchedAllSurahs.forEach((item) => {
            const foundSurah = surahLists.find(
                (it) => it.surahId === item.surahId
            );

            const ayatEnd = item.ayatEnd ? item.ayatEnd : foundSurah.ayatCount;
            const juzId = parseInt(item.juzId);

            if (!combinedAyatPerJuz[juzId]) {
                combinedAyatPerJuz[juzId] = [];
            }

            const ayats = getRandomAyatFromSurah(
                "acak",
                item.ayatStart,
                ayatEnd,
                item.surahId
            ).map((it) => ({
                surahId: item.surahId,
                ...it,
            }));

            combinedAyatPerJuz[juzId].push(...ayats);
        });

        // Fungsi perbandingan acak
        const shuffleArray = (array) => {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        };

        // Mengacak hasil
        Object.values(combinedAyatPerJuz).forEach((juzData) => {
            shuffleArray(juzData);
        });

        // console.log(combinedAyatPerJuz);

        const combinedAyatFinal = Object.entries(combinedAyatPerJuz).map(
            ([juzId, juzData]) => {
                const getJuz = fetchedAllSurahs.find(
                    (item) => item.juzId == juzId
                );
                // const finished = juzData.every(
                //     (item) => item.finished === true
                // );

                return {
                    juzId: parseInt(juzId),
                    surahCount: getJuz.surahCount,
                    finished: false,
                    ayats: juzData.slice(0, 3), // 3 -> 60
                };
            }
        );

        console.log(combinedAyatFinal, combinedAyatPerJuz);

        return combinedAyatFinal;
    };

    const getAllSurahs = (currSelectedDatas) => {
        const surahDatas = [];
        let firstAyatStart = 1;

        currSelectedDatas.data.forEach((item) => {
            for (
                let surahId = item.surahStart;
                surahId <= item.surahEnd;
                surahId++
            ) {
                if (surahId === item.surahStart) {
                    firstAyatStart = item.ayatStart;
                } else {
                    firstAyatStart = 1;
                }

                surahDatas.push({
                    juzId: item.id,
                    surahId: surahId,
                    surahCount: item.surahCount,
                    ayatStart: firstAyatStart,
                    ayatEnd: surahId === item.surahEnd ? item.ayatEnd : null,
                    finished: false,
                });
            }
        });

        return surahDatas;
    };

    // ============================================================================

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

    const getMaxDisplayItems = (type) => {
        return type == "surah" ? 4 : 8;
    };

    const truncateAndJoin = (data, maxItems) => {
        if (data?.length <= maxItems) {
            if (tabBy == "juz") {
                return data.map((item) => "Juz " + item.id).join(", ");
            }
            return data.map((item) => item.nama).join(", ");
        } else {
            let truncatedNames;
            const truncatedData = data?.slice(0, maxItems);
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
        setIsProcess(true);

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
                const surah = surahLists.find(
                    (item) => item.surahId == surahId
                );
                // const { data } = await fetchData(surahId);

                return {
                    id: surahId,
                    surahStart: surah.surahId,
                    ayatStart: 1,
                    ayatEnd: surah.ayatCount,
                    tempatTurun: surah?.revelation,
                    nama: surah.name,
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

        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        const optionData = {
            type: tabBy == "surah" ? "surah" : "juz",
            data: dataSelected,
            quizStart: formattedDate,
            page: "sambung-ayat",
        };

        if (dataSelected?.length > 0) {
            if (tabBy == "surah") {
                localStorage.setItem(
                    "selectedData",
                    JSON.stringify(optionData)
                );
                selectedDataVar(optionData);
            } else {
                const surahByJuz = getAllSurahs(optionData);
                const combinedAyatsByJuz = getAyatsByJuzDatas(surahByJuz);

                // SELESAI DIOLAH DATA AYAT, SURAH DARI JUZ
                const optionDataResult = {
                    type: tabBy == "surah" ? "surah" : "juz",
                    quizStart: formattedDate,
                    data: combinedAyatsByJuz,
                    page: "sambung-ayat",
                };
                // console.log(optionDataResult);

                localStorage.setItem(
                    "selectedData",
                    JSON.stringify(optionDataResult)
                );
                selectedDataVar(optionDataResult);
            }

            setIsProcess(false);
            navigate("/sambung-ayat/mulai", {
                state: { accessible: true },
            });
        }

        setIsProcess(false);
        showToast(optionText);
    };

    const handleReset = () => {
        // Menggunakan current untuk mengakses elemen form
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

    const showToast = (options = "nothing") => {
        toast("Anda memilih", {
            description: options,
            duration: 2500,
        });
    };

    return (
        <>
            <CustomOverlay visible={isProcess} />
            <Navbar />

            <section className="container mx-auto mb-5 mt-14 p-2 max-w-4xl">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Sambung ayat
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
                    ) : !surahData ? (
                        <p className="text-center py-5">Tidak ada surah</p>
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
                                disabled={isLoading}
                            >
                                Tampilkan lebih
                            </button>
                        )}
                        <button
                            disabled={isLoading || isProcess}
                            className={`btn text-white py-2 px-3 text-sm h-fit min-h-fit ${
                                isLoading || isProcess
                                    ? "btn-accent cursor-not-allowed"
                                    : "btn-primary"
                            }`}
                        >
                            Mulai
                        </button>
                    </div>
                </form>
            </section>

            {/* HISTORY SAMBUNG AYAT */}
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
                                Riwayat sambung ayat
                            </p>
                            {hitories?.map((data, index) => (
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
                                        <div>
                                            <p className="text-xs sm:text-sm text-end">
                                                {data?.judul
                                                    ? data.tanggal
                                                    : data.date}
                                            </p>
                                            <p className="font-semibold font-poppins text-sm sm:text-lg text-end">
                                                {data?.judul
                                                    ? data.judulKanan
                                                    : data.rightTitle}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="divider" />
                                    <div>
                                        <p>Rangkuman</p>
                                        <div className="sm:flex justify-around items-center mb-3">
                                            <div className="text-center my-5 sm:my-0">
                                                <p className="text-sm">
                                                    Kecepatan
                                                </p>
                                                <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                                    {data?.judul
                                                        ? data.kecepatan
                                                        : data.allSpeed}
                                                </p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-sm">
                                                    Ketepatan
                                                </p>
                                                <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                                    {data?.judul
                                                        ? data.ketepatan
                                                        : data.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </section>
            )}

            <Footer />
        </>
    );
}
