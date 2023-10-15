import { useEffect, useState } from "react";
import { useReactiveVar } from "@apollo/client";
import Select from "react-select";
import { useLocation, useNavigate } from "react-router-dom";

// LOCAL ASSTES
import { selectedDataVar } from "../../assets/js/selectedDataState";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import MulaiAwal from "../../components/menghafal-quran/MulaiAwal";
import quranMain from "../../assets/json/L_quran.json";
import MulaiMenghafal from "../../components/menghafal-quran/MulaiMenghafal";

const customStylesAyat = {
    control: (provided) => ({
        ...provided,
        "@media (min-width: 640px)": {
            minWidth: "130px",
            maxWidth: "130px",
        },
        "@media (max-width: 640px)": {
            maxWidth: "100%",
        },
    }),
};

export default function MenghafalQuranMulai() {
    const [isFinished, setIsFinished] = useState(false);
    const [isReady, setIsReady] = useState(false);

    // CURRENT DATA ITU ISINYA DAFTAR SURAH KALO SURAH, DAN DAFTAR JUZ KALO JUZ
    const [currentSurahName, setCurrentSurahName] = useState("TBD");
    const [currentData, setCurrentData] = useState([]);
    const [currentSurahId, setCurrentSurahId] = useState(0);
    const [currentJuzId, setCurrentJuzId] = useState(0);
    const [currentAyat, setCurrentAyat] = useState([]);

    const [repeats, setRepeats] = useState(1);
    const [showAyatPerPage, setShowAyatPerPage] = useState(1);

    const [startAyat, setStartAyat] = useState(0);
    const [endAyat, setEndAyat] = useState(0);

    const selectedDatas = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const location = useLocation();
    const receivedData = location.state;

    const nextSurahHandler = () => {
        let surah;

        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();
        const unfinishedSurahIndex = getUnfinishedSurahIndex();
        const unfinishedAyatIndex = getUnfinishedAyatIndex();

        console.log(unfinishedSurahIndex, unfinishedAyatIndex);

        // INI BUAT PERBARUI DATA AYATNYA
        if (selectedDatas.type == "juz" && unfinishedAyatIndex !== -1) {
            surah = getNextUnfinishedSurahByJuz();
            // ayat = surah.ayats.find((data) => data.number == currentAyatId);

            // Ubah properti finished menjadi true pada ayat yang selesai
            currentAyat[unfinishedSurahIndex].ayats[
                unfinishedAyatIndex
            ].finished = true;
            currentAyat[unfinishedSurahIndex].ayats[
                unfinishedAyatIndex
            ].quizEnd = formattedDate;

            // Perbarui state currentAyat
            setCurrentAyat([...currentAyat]);
        } else {
            // Ubah properti finished menjadi true pada ayat yang selesai
            currentAyat[unfinishedAyatIndex].finished = true;
            currentAyat[unfinishedAyatIndex].quizEnd = formattedDate;

            // Perbarui state currentAyat
            setCurrentAyat([...currentAyat]);
        }

        // INI BARU CEK PER-JUZ ATAU PER-SURAH
        const nextUnfinishedAyat = getNextAyat();
        if (!nextUnfinishedAyat && selectedDatas.type == "juz") {
            console.log("=========== JUZ DONE ===========");
            // Mengubah properti finished menjadi true pada data JUZ yang selesai
            const updatedData = selectedDatas.data.map((juzGroup) =>
                Array.isArray(juzGroup)
                    ? juzGroup.map((juz) =>
                          juz.surahId == surah.surahId && juz.id == currentJuzId
                              ? {
                                    ...juz,
                                    finished: true,
                                }
                              : juz
                      )
                    : juzGroup
            );

            currentAyat[unfinishedSurahIndex].finished = true;
            currentAyat[unfinishedSurahIndex].quizEnd = formattedDate;
            selectedDatas.data = updatedData;

            const newNextSurah = getUnfinishedSurahIndex();
            if (newNextSurah >= 0) {
                currentAyat[newNextSurah].quizStart = formattedDate;
            }

            const nextUnfinishedAyat = getNextAyat();
            const nextUnfinishedJuz = getNextUnfinishedJuz();
            // console.log(nextUnfinishedJuz);
            if (!nextUnfinishedAyat) {
                // SEMUA SURAH PADA JUZ TELAH SELESAI
                if (nextUnfinishedJuz) {
                    // JIKA ADA DATA YANG BELUM SELESAI
                    setIsReady(false);
                    setCurrentData(nextUnfinishedJuz);
                    setCurrentJuzId(parseInt(nextUnfinishedJuz.juzId));
                } else {
                    // JIKA GADAPET DATA YANG BELUM SELESAI MAKA
                    selectedDatas.quizEnd = formattedDate;
                    navigate("/menghafal-quran/hasil", {
                        state: { accessible: true },
                    });
                    setIsFinished(true);
                }
            }
        } else if (!nextUnfinishedAyat && selectedDatas.type == "surah") {
            console.log("=========== SURAH DONE ===========");
            // Mengubah properti finished menjadi true pada data SURAH yang selesai
            const updatedData = selectedDatas.data.map((surah) => {
                if (surah.id == currentSurahId) {
                    return { ...surah, finished: true, quizEnd: formattedDate };
                }
                return surah;
            });
            // quizEnd: formattedDate
            selectedDatas.data = updatedData;

            // Jika semua SURAH telah selesai
            const unfinishedSurah = getNextUnfinishedSurah();
            if (unfinishedSurah) {
                // JIKA ADA DATA YANG BELUM SELESAI
                setIsReady(false);
                setCurrentData(unfinishedSurah);
                setCurrentSurahId(parseInt(unfinishedSurah.id));
                setStartAyat(1);
                setEndAyat(parseInt(unfinishedSurah.ayatEnd));
            } else {
                // JIKA GADAPET DATA YANG BELUM SELESAI MAKA
                selectedDatas.quizEnd = formattedDate;
                navigate("/menghafal-quran/hasil", {
                    state: { accessible: true },
                });
                setIsFinished(true);
            }
        } else {
            const updatedData = selectedDatas.data.map((juzGroup) =>
                Array.isArray(juzGroup)
                    ? juzGroup.map((juz) =>
                          juz.surahId == surah.surahId && juz.id == currentJuzId
                              ? {
                                    ...juz,
                                    quizEnd: formattedDate,
                                }
                              : juz
                      )
                    : juzGroup
            );

            selectedDatas.data = updatedData;
        }
    };

    const setDoneAll = () => {
        console.log("done all");
    };

    const getNextAyat = () => {
        if (selectedDatas.type === "surah") {
            return currentAyat.find((data) => !data.finished) || null;
        } else {
            const currSurahByJuz = currentAyat.find((data) => !data.finished);

            if (currSurahByJuz) {
                return (
                    currSurahByJuz.ayats.find((data) => !data.finished) || null
                );
            } else {
                return null;
            }
        }
    };

    const getSurahName = () => {
        const surahRaw = getNextUnfinishedSurahByJuz();
        const surah = quranMain.data.find(
            (item) => item.number == surahRaw.surahId
        );
        return surah.name.transliteration.id;
    };

    // BUAT DAPETIN AYAT DI SURAH PADA AWAL MULAI
    const getAyatFromSurah = (startAyat, endAyat, surahId) => {
        // GETTING SURAH BY ID
        const findSurah = quranMain.data.find((it) => it.number === surahId);

        // Membatasi endAyat agar tidak melebihi jumlah ayat di Surah tersebut
        endAyat = Math.min(endAyat, findSurah.numberOfVerses); // findSurah.numberOfVerses

        const selectedAyat = [];
        for (let ayatNumber = startAyat; ayatNumber <= endAyat; ayatNumber++) {
            if (selectedAyat.length < 3) {
                selectedAyat.push(ayatNumber);
            } else {
                break; // Hentikan loop jika sudah ada 3 angka
            }
        }

        // Mengubah array angka menjadi objek ayat dengan properti finished
        const selectedAyatObj = selectedAyat.map((number) => ({
            number,
            audio: findSurah.verses[number - 1].audio.primary,
            finished: false,
        }));

        // console.log(selectedAyatObj);
        if (selectedDatas.type == "surah") {
            // Menyimpan data ayat terpilih ke state
            setCurrentAyat(selectedAyatObj);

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

    const getUnfinishedAyatIndex = (ayatId) => {
        const surah = currentAyat.find((data) => !data.finished);
        if (surah && selectedDatas.type == "juz") {
            if (ayatId) {
                return surah.ayats.findIndex((data) => data.id === ayatId);
            } else {
                return surah.ayats.findIndex((data) => !data.finished);
            }
        } else {
            return currentAyat.findIndex((data) => !data.finished);
        }
    };

    const getUnfinishedSurahIndex = (surahId) => {
        if (surahId) {
            return currentAyat.findIndex((data) => data.surahId == surahId);
        }
        return currentAyat.findIndex((data) => !data.finished);
    };

    // ===========================

    // Fungsi untuk mendapatkan data JUZ yang belum selesai
    const getNextUnfinishedJuz = () => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        const unfinishedJuz = selectedDatas.data.find((juz) => {
            if (Array.isArray(juz)) {
                // Jika juz berisi surah-surah
                juz.some((surah) => !surah.finished);
            } else {
                // Jika juz berisi data juz tunggal
                return !juz.finished;
            }
        });

        // if (!unfinishedJuz) {
        //     // Jika semua juz sudah selesai, cari juz selanjutnya yang selesai
        //     console.log("Ganti ke yang baru");
        //     return selectedDatas.data.find((juz) => !juz.finished) || null;
        // }

        // if (unfinishedJuz) {
        //     unfinishedJuz.quizStart = formattedDate;
        // }

        return unfinishedJuz;
    };

    const getNextUnfinishedSurahByJuz = () => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        const nextSurah = currentAyat.find((data) => !data.finished);
        // if (nextSurah) {
        //     nextSurah.quizStart = formattedDate;
        // }

        return nextSurah;
    };

    const getNextUnfinishedAyat = (ayats) => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        const nextAyat = ayats.find((data) => !data.finished);
        if (nextAyat) {
            nextAyat.quizStart = formattedDate;
        }

        return nextAyat;
    };

    // ===========================
    // BAGIAN TAB BY SURAH-SURAH
    // ===========================

    // Fungsi untuk mendapatkan data surah yang belum selesai
    const getNextUnfinishedSurah = () => {
        const currentDate = new Date();
        const formattedDate = currentDate.toISOString();

        const nextSurah = selectedDatas.data.find((data) => !data.finished);
        if (nextSurah) {
            nextSurah.quizStart = formattedDate;
        }

        return nextSurah;
    };

    useEffect(() => {
        document.title = "Menghafal Qur'an | QuraLearn";

        if (!receivedData?.accessible) {
            navigate("/menghafal-quran");
        }

        const fetchData = async () => {
            if (
                selectedDatas.type === "surah" ||
                selectedDatas.type === "juz"
            ) {
                let nextUnfinishedSurah, nextUnfinishedJuz;

                // DAPETIN DATA SURAH YANG BELUM SELESAI
                // {
                //  id: int,
                //  ayatStart: int,
                //  ayatEnd: int,
                // }
                if (selectedDatas.type === "surah") {
                    nextUnfinishedSurah = await getNextUnfinishedSurah();
                } else if (selectedDatas.type === "juz") {
                    nextUnfinishedJuz = await getNextUnfinishedJuz();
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
                    setCurrentJuzId(parseInt(nextUnfinishedJuz.id));
                } else {
                    // JIKA SEMUA SURAH/JUZ TELAH SELESAI
                    setIsFinished(true);
                    console.log("Semua data telah selesai.");
                }
            }
        };

        fetchData();
    }, []);

    return (
        <>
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
                <div className="container mx-auto py-10 px-2 sm:px-0">
                    <div
                        className={`text-white flex items-center gap-2${
                            isReady ? " mb-5" : ""
                        }`}
                    >
                        <div>
                            <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                {selectedDatas.type == "juz"
                                    ? "Juz " + currentData?.id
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
                                {selectedDatas.type == "juz"
                                    ? currentSurahName != "TBD"
                                        ? currentSurahName
                                        : ""
                                    : currentData.tempatTurun}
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
                                        classNamePrefix="my-react-select"
                                        className="my-react-select-container flex-grow w-[40%] sm:w-auto"
                                        isDisabled={true}
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {isFinished ? (
                <p className="text-center">Selesai semua coy</p>
            ) : isReady ? (
                <MulaiMenghafal
                    {...{
                        currentData,
                        nextSurahHandler,
                        type: selectedDatas?.type === "juz" ? "juz" : "surah",
                        setDoneAll,
                        getNextUnfinishedSurahByJuz,
                        getNextUnfinishedAyat,
                        currentAyat,
                        setCurrentSurahName,
                        getSurahName,
                        repeats,
                        setRepeats,
                        showAyatPerPage,
                        setShowAyatPerPage,
                    }}
                />
            ) : (
                <MulaiAwal
                    {...{
                        customStylesAyat,
                        setStartAyat,
                        setEndAyat,
                        setIsReady,
                        startAyat,
                        endAyat,
                        type: selectedDatas?.type === "juz" ? "juz" : "surah",
                        currentData,
                        getAyatFromSurah,
                        setCurrentAyat,
                        selectedDatas,
                        currentAyat,
                        getUnfinishedSurahIndex,
                    }}
                />
            )}

            <Footer />
        </>
    );
}
