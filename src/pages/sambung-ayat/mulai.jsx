import { useEffect, useState } from "react";
import { useReactiveVar } from "@apollo/client";
import Select from "react-select";
import { useLocation, useNavigate } from "react-router-dom";

// ASSETS
// import memphisCircle from "../../assets/images/assets/eclipse.png";

// LOCAL COMPS
import { selectedDataVar } from "../../assets/js/selectedDataState";
// import { fetchData } from "../../assets/js/quranApi";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import MulaiSambung from "../../components/sambung-ayat/MulaiSambung";
import MulaiAwal from "../../components/sambung-ayat/MulaiAwal";
// import MulaiFunFacts from "../../components/sambung-ayat/MulaiFunFacts";
import CustomOverlay from "../../components/CustomOverlay";

const options = [
    { value: "urut", label: "Berurutan" },
    { value: "acak", label: "Acak" },
];

const customStylesAyat = {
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
        "@media (min-width: 640px)": {
            minWidth: "130px",
            maxWidth: "130px",
        },
        "@media (max-width: 640px)": {
            maxWidth: "100%",
        },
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

const customStylesMetode = {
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
        "@media (min-width: 640px)": {
            minWidth: "220px",
            maxWidth: "220px",
        },
        "@media (max-width: 640px)": {
            width: "100%",
        },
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

export default function SambungAyatMulai() {
    const [isFinished, setIsFinished] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [isProcess, setIsProcess] = useState(false);

    const [currentData, setCurrentData] = useState([]);
    const [currentSurahId, setCurrentSurahId] = useState(0);
    const [currentJuzId, setCurrentJuzId] = useState(0);
    const [currentRandomAyat, setCurrentRandomAyat] = useState([]);

    const [startAyat, setStartAyat] = useState(0);
    const [endAyat, setEndAyat] = useState(0);
    const [method, setMethod] = useState("acak");

    const selectedDatas = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const location = useLocation();
    const receivedData = location.state;

    // UNTUK MENGHANDLE KE AYAT SELANJUTNYA PADA SURAH ATAU JUZ
    const nextSurahHandler = ({ correct, attempts }) => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();
        const unfinishedAyatIndex = getNextUnfinishedAyatIndex();

        // Jika masih ada ayat yang belum selesai
        console.log("Index: " + unfinishedAyatIndex, correct, attempts);
        if (unfinishedAyatIndex !== -1) {
            // Ubah properti finished menjadi true pada ayat yang selesai
            currentRandomAyat[unfinishedAyatIndex].finished = true;
            currentRandomAyat[unfinishedAyatIndex].quizEnd = formattedDate;
            if (correct === undefined) {
                currentRandomAyat[unfinishedAyatIndex].ketepatan = true;
                currentRandomAyat[unfinishedAyatIndex].attempts = attempts;
            } else {
                currentRandomAyat[unfinishedAyatIndex].ketepatan = correct;
            }

            // Perbarui state currentRandomAyat
            setCurrentRandomAyat([...currentRandomAyat]);
        }

        // Mendapatkan ayat berikutnya yang belum selesai
        const nextUnfinishedAyat = getNextRandomAyat();
        console.log(selectedDatas);

        // JIKA SEMUA AYAT PADA SURAH/ JUZ TELAH SELESAI
        if (!nextUnfinishedAyat && selectedDatas.type == "surah") {
            // Mengubah properti finished menjadi true pada data SURAH yang selesai
            const updatedData = selectedDatas.data.map((surah) => {
                if (surah.id == currentSurahId) {
                    return { ...surah, finished: true, quizEnd: formattedDate };
                }
                return surah;
            });
            selectedDatas.data = updatedData;

            // Jika semua SURAH telah selesai
            const unfinishedData = getNextUnfinishedSurah();
            // asyncOperation().then((unfinishedData) => {
            if (unfinishedData) {
                // JIKA ADA DATA YANG BELUM SELESAI
                setIsReady(false);
                setCurrentData(unfinishedData);
                setCurrentSurahId(parseInt(unfinishedData.id));
                setStartAyat(1);
                setEndAyat(parseInt(unfinishedData.ayatEnd));
            } else {
                // JIKA GADAPET DATA YANG BELUM SELESAI MAKA
                selectedDatas.quizEnd = formattedDate;
                setIsFinished(true);
                navigate("/sambung-ayat/hasil", {
                    state: { accessible: true },
                });
            }
            // });
        } else if (
            (!nextUnfinishedAyat || nextUnfinishedAyat == null) &&
            selectedDatas.type == "juz"
        ) {
            // Mengubah properti finished menjadi true pada data JUZ yang selesai
            const updatedData = selectedDatas.data.map((juz) => {
                if (juz.juzId == currentJuzId) {
                    return { ...juz, finished: true, quizEnd: formattedDate };
                }
                return juz;
            });
            selectedDatas.data = updatedData;
            // const updatedSelectedDatas = {
            //     ...selectedDatas,
            //     data: updatedData,
            // }; // Buat objek baru
            // selectedDataVar(updatedSelectedDatas); // Atur state global dengan objek baru

            // Jika semua JUZ telah selesai
            const nextUnfinishedJuz = getNextUnfinishedJuz();
            if (nextUnfinishedJuz) {
                // JIKA ADA DATA YANG BELUM SELESAI
                setIsReady(false);
                setCurrentData(nextUnfinishedJuz);
                setCurrentJuzId(parseInt(nextUnfinishedJuz.juzId));
            } else {
                // JIKA GADAPET DATA YANG BELUM SELESAI MAKA
                selectedDatas.quizEnd = formattedDate;
                setIsFinished(true);
                navigate("/sambung-ayat/hasil", {
                    state: { accessible: true },
                });
            }
        }
    };

    // =======================
    // BUAT DAPETIN SURAH SAJA
    // =======================

    // BUAT DAPETIN AYAT RANDOM DI SURAH
    const getRandomAyatFromSurah = (
        method = "acak",
        minStartAyat,
        maxEndAyat,
        surahId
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

        if (selectedDatas.type == "surah") {
            // Menyimpan data ayat terpilih ke state
            setCurrentRandomAyat(selectedAyatObj);

            const updatedData = selectedDatas.data.map((surah) => {
                if (surah.id == surahId) {
                    return { ...surah, ayats: selectedAyatObj };
                } else {
                    return surah;
                }
            });
            selectedDatas.data = updatedData;

            localStorage.setItem("selectedData", JSON.stringify(selectedDatas));
            selectedDataVar(selectedDatas);
        } else {
            return selectedAyatObj;
        }
    };

    // Fungsi untuk mendapatkan data surah yang belum selesai
    // MASUKAN "JUZ" UNTUK DAPETIN SURAH PADA JUZ TERTENTU
    // MASUKAN "SURAH" UNTUK DAPETIN SURAH/JUZ PADA LIST/DAFTAR
    const getNextUnfinishedSurah = () => {
        return selectedDatas.data.find((data) => !data.finished);
    };

    // Fungsi untuk mendapatkan ayat berikutnya yang belum selesai
    const getNextRandomAyat = () => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        console.log(currentRandomAyat);
        const nextAyat = currentRandomAyat.find((data) => {
            return !data.finished;
        });

        if (nextAyat) {
            nextAyat.quizStart = formattedDate;
        }

        return nextAyat;
    };

    // Fungsi untuk mendapatkan indeks ayat berikutnya yang belum selesai
    const getNextUnfinishedAyatIndex = () => {
        return currentRandomAyat.findIndex((data) => !data.finished);
    };

    // ===========================
    // BUAT DAPETIN SURAH PADA JUZ
    // ===========================

    // Fungsi untuk mendapatkan data JUZ yang belum selesai
    const getNextUnfinishedJuz = () => {
        return selectedDatas.data.find((data) => !data.finished);
    };

    // const setDoneAll = () => {
    //     setIsReady(false);
    //     setIsFinished(true);

    //     // BANYAKNYA JUZ/SURAH
    //     const dataCount = selectedDatas.data.length;

    //     // Menghitung jumlah ayat per juz
    //     if (selectedDatas.type == "juz") {
    //         // AYAT PADA JUZ
    //         const jumlahAyatPerJuz = {};
    //         // AYAT PADA JUZ YANG TELAH SELESAI
    //         const jumlahAyatPerJuzFinished = {};

    //         selectedDatas.data.forEach((juz) => {
    //             const jumlahAyat = juz.ayats?.length;
    //             jumlahAyatPerJuz[juz.juzId] = jumlahAyat;

    //             // Menggunakan metode filter untuk mendapatkan data yang finished = true
    //             const finishedData = juz.ayats?.filter(
    //                 (it) => it.finished == true
    //             );
    //             jumlahAyatPerJuzFinished[juz.juzId] = finishedData?.length;
    //         });

    //         const result = {
    //             dataCount,
    //             jumlahAyatPerJuz,
    //             jumlahAyatPerJuzFinished,
    //         };

    //         console.log("Hasil akhir: ", result);
    //     } else {
    //         // AYAT PADA SURAH
    //         const jumlahAyatPerSurah = {};
    //         // AYAT PADA SURAH YANG TELAH SELESAI
    //         const jumlahAyatPerSurahFinished = {};

    //         selectedDatas.data.forEach((surah) => {
    //             const jumlahAyat = surah.ayats?.length;
    //             jumlahAyatPerSurah[surah.id] = jumlahAyat;

    //             // Menggunakan metode filter untuk mendapatkan data yang finished = true
    //             const finishedData = surah.ayats?.filter(
    //                 (it) => it.finished == true
    //             );
    //             jumlahAyatPerSurahFinished[surah.id] = finishedData?.length;
    //         });

    //         const result = {
    //             dataCount,
    //             jumlahAyatPerSurah,
    //             jumlahAyatPerSurahFinished,
    //         };

    //         console.log("Hasil akhir: ", result);
    //     }
    // };

    useEffect(() => {
        document.title = "Sambung ayat | QuraLearn";

        if (!receivedData?.accessible) {
            navigate("/sambung-ayat");
        }

        if (selectedDatas.type === "surah" || selectedDatas.type === "juz") {
            let nextUnfinishedSurah, nextUnfinishedJuz;

            // console.log(selectedDatas);
            // DAPETIN DATA SURAH YANG BELUM SELESAI
            // {
            //  id: int,
            //  ayatStart: int,
            //  ayatEnd: int,
            // }
            if (selectedDatas.type === "surah") {
                nextUnfinishedSurah = getNextUnfinishedSurah();
            } else if (selectedDatas.type === "juz") {
                nextUnfinishedJuz = getNextUnfinishedJuz();
            }

            if (nextUnfinishedSurah) {
                // JIKA ADA DATA SURAH YANG BELUM SELESAI
                setCurrentData(nextUnfinishedSurah);
                // SEMUA DATA DIBAWAH ITU UNTUK DIPAKE DI COMPONENT MULAIAWAL
                setCurrentSurahId(parseInt(nextUnfinishedSurah.id));
                setStartAyat(1);
                setEndAyat(parseInt(nextUnfinishedSurah.ayatEnd));
            } else if (nextUnfinishedJuz) {
                // JIKA ADA DATA JUZ YANG BELUM SELESAI
                setCurrentData(nextUnfinishedJuz);
                setCurrentJuzId(parseInt(nextUnfinishedJuz.juzId));
            } else {
                // JIKA SEMUA SURAH/JUZ TELAH SELESAI
                setIsFinished(true);
                console.log("Semua data telah selesai.");
            }
        }
    }, []);
    // getNextUnfinishedJuz, getNextUnfinishedSurah, navigate, receivedData?.accessible, selectedDatas.type

    return (
        <>
            <CustomOverlay visible={isProcess} />
            <Navbar />

            <section className="bg-primary-green relative dark:bg-green-600">
                {/* <div className="absolute -right-12 top-2">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div> */}
                <div className="container mx-auto py-10 px-2 max-w-4xl sm:px-2">
                    <div
                        className={`text-white flex items-center gap-2${
                            isReady ? " mb-5" : ""
                        }`}
                    >
                        <div>
                            <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                {selectedDatas.type == "juz"
                                    ? "Juz " + currentData?.juzId
                                    : currentData?.nama}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs sm:text-base">
                                {selectedDatas.type == "juz"
                                    ? currentData?.surahCount + " surah"
                                    : currentData?.ayatEnd + " ayat"}
                            </p>
                            <p className="text-xs sm:text-base sm:-mt-2">
                                {currentData?.tempatTurun}
                            </p>
                        </div>
                    </div>
                    {isReady && (
                        <div className="gap-2 sm:flex">
                            {selectedDatas.type == "surah" && (
                                <div className="mb-3 flex items-center sm:mb-0">
                                    <Select
                                        placeholder={"Ayat " + startAyat}
                                        styles={customStylesAyat}
                                        className="my-react-select-container flex-grow w-[40%] sm:w-auto"
                                        classNamePrefix="my-react-select"
                                        isDisabled={true}
                                    />
                                    <span className="flex justify-center w-[10%] sm:mx-2 sm:block">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="currentColor"
                                            className="w-6 h-6 text-white mx-2 sm:mx-0"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                            />
                                        </svg>
                                    </span>
                                    <Select
                                        placeholder={"Ayat " + endAyat}
                                        styles={customStylesAyat}
                                        className="my-react-select-container flex-grow w-[40%] sm:w-auto"
                                        classNamePrefix="my-react-select"
                                        isDisabled={true}
                                    />
                                </div>
                            )}

                            <Select
                                isSearchable={false}
                                placeholder={
                                    method == "acak" ? "Acak" : "Berurutan"
                                }
                                className="my-react-select-container"
                                classNamePrefix="my-react-select"
                                styles={customStylesMetode}
                                isDisabled={true}
                            />
                        </div>
                    )}
                </div>
            </section>

            {isFinished ? (
                <p className="text-center">Selesai semua coy</p>
            ) : isReady ? (
                <MulaiSambung
                    {...{
                        currentSurahId,
                        getNextRandomAyat,
                        nextSurahHandler,
                        type: selectedDatas?.type === "juz" ? "juz" : "surah",
                        // setDoneAll,
                        setIsProcess,
                    }}
                />
            ) : (
                <MulaiAwal
                    {...{
                        options,
                        customStylesAyat,
                        customStylesMetode,
                        setStartAyat,
                        setEndAyat,
                        setMethod,
                        setIsReady,
                        startAyat,
                        endAyat,
                        type: selectedDatas?.type === "juz" ? "juz" : "surah",
                        currentData,
                        getRandomAyatFromSurah,
                        setCurrentRandomAyat,
                        getNextUnfinishedJuz,
                        setIsProcess,
                    }}
                />
            )}

            <Footer />
        </>
    );
}
