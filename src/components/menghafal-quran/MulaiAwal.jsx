import { useEffect, useState } from "react";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";

// LOCAL ASSETS
import { selectedDataVar } from "../../assets/js/selectedDataState";
import quranMain from "../../assets/json/L_quran.json";

const validationSchema = Yup.object().shape({
    startAyat: Yup.number().required("Pilih ayat mulai"),
    endAyat: Yup.number()
        .required("Pilih ayat terakhir")
        .min(
            Yup.ref("startAyat"),
            "Ayat terakhir harus lebih besar dari ayat mulai"
        ),
});

export default function MulaiAwal({
    customStylesAyat,
    setStartAyat,
    setEndAyat,
    setIsReady,
    startAyat,
    endAyat,
    type,
    currentData,
    getAyatFromSurah,
    setCurrentAyat,
    selectedDatas,
    currentAyat,
    getUnfinishedSurahIndex,
}) {
    const [optionsAyat, setOptionsAyat] = useState([]);

    // FOR JUZ ONLY
    const getAllAyatSurahByJuz = () => {
        // const filteredData = selectedDatas.data.filter(
        //     (item) => item.id === juzId
        // );

        // const surahDatas = filteredData.flatMap((item) => {
        //     return Array.from({ length: item.surahCount }, (_, index) => {
        //         const surahId = item.surahStart + index;
        //         const findSurah = quranMain.data.find(
        //             (it) => it.number === surahId
        //         );
        //         const ayatStart =
        //             surahId === item.surahStart ? item.ayatStart : 1;
        //         const ayatEnd =
        //             surahId === item.surahEnd
        //                 ? item.ayatEnd
        //                 : findSurah.numberOfVerses;

        //         return {
        //             id: item.id,
        //             surahId: surahId,
        //             surahCount: item.surahCount,
        //             ayatStart: ayatStart,
        //             ayatEnd: ayatEnd,
        //             finished: false,
        //         };
        //     });
        // });

        const surahDatas = Array.from(
            { length: currentData.surahCount },
            (_, index) => {
                const surahId = currentData.surahStart + index;
                const findSurah = quranMain.data.find(
                    (it) => it.number === surahId
                );
                const ayatStart =
                    surahId === currentData.surahStart
                        ? currentData.ayatStart
                        : 1;
                const ayatEnd =
                    surahId === currentData.surahEnd
                        ? currentData.ayatEnd
                        : findSurah.numberOfVerses;

                return {
                    id: currentData.id,
                    surahId: surahId,
                    surahCount: currentData.surahCount,
                    ayatStart: ayatStart,
                    ayatEnd: ayatEnd,
                    finished: false,
                };
            }
        );

        const ayatBySurah = surahDatas.map((surah) => {
            return {
                ...surah,
                ayats: getAyatFromSurah(
                    surah.ayatStart,
                    surah.ayatEnd,
                    surah.surahId
                ),
            };
        });

        // SIMPAN PADA LOCAL STATE
        // Menyimpan data ayat terpilih ke state
        setCurrentAyat(ayatBySurah);

        const updatedData = selectedDatas.data.map((juz) => {
            if (juz.id == currentData.id) {
                return ayatBySurah;
            } else {
                return juz;
            }
        });

        selectedDatas.data = updatedData;

        // console.log(selectedDatas, ayatBySurah);
        localStorage.setItem("selectedData", JSON.stringify(selectedDatas));
        selectedDataVar(selectedDatas);

        return ayatBySurah;
    };

    useEffect(() => {
        if (type == "surah") {
            const optionsAyat = [];
            for (let i = 1; i <= endAyat; i++) {
                optionsAyat.push({ value: i, label: `Ayat ${i}` });
            }

            setOptionsAyat(optionsAyat);
            formik.setFieldValue("startAyat", startAyat);
            formik.setFieldValue("endAyat", endAyat);
        }

        // console.log(optionsAyat, endAyat);
    }, [endAyat]);

    const formik = useFormik({
        initialValues: {
            startAyat: "",
            endAyat: "",
        },
        validationSchema: type === "surah" ? validationSchema : null,
        onSubmit: (values) => {
            const currentDate = new Date();
            const formattedDate = currentDate.toISOString();

            if (!selectedDatas?.quizStart) {
                const currentDate = new Date();
                const formattedDate = currentDate.toISOString();

                selectedDatas.quizStart = formattedDate;
            }

            if (type == "surah") {
                setStartAyat(values.startAyat);
                setEndAyat(values.endAyat);
                getAyatFromSurah(
                    values.startAyat,
                    values.endAyat,
                    currentData.id
                );
            } else {
                // BUAT DAPETIN SEMUA AYAT BERDASARKAN JUZ ID
                const allSurah = getAllAyatSurahByJuz(currentData.id);
                if (allSurah.length >= 1) {
                    const unfinishedSurahIndex = allSurah.findIndex(
                        (data) => !data.finished
                    );
                    allSurah[unfinishedSurahIndex].quizStart = formattedDate;
                    setCurrentAyat(allSurah);
                }
            }

            setIsReady(true);
        },
    });

    return (
        <section className="container mx-auto my-28 p-2 sm:p-0">
            <div className="flex flex-col justify-center items-center">
                <p className="font-semibold text-xl font-poppins">
                    {type == "surah"
                        ? "Pilih ayat untuk " + currentData.nama
                        : "Bersiap untuk menghafal Juz " + currentData.id}
                </p>
                <p className="text-sm text-gray-500 text-center dark:text-gray-400">
                    Secara default surah akan dimulai dari ayat pertama hingga
                    terakhir
                </p>

                <form
                    onSubmit={formik.handleSubmit}
                    className="flex flex-col justify-center items-center my-3"
                >
                    {formik.errors.endAyat && formik.touched.endAyat && (
                        <div
                            className="p-4 w-full max-w-lg mb-4 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-0 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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
                            {formik.errors.startAyat &&
                                formik.errors.startAyat + " & "}{" "}
                            {formik.errors.endAyat}
                        </div>
                    )}

                    {type == "surah" && (
                        <div className="gap-2 mb-2 w-full sm:w-fit sm:flex">
                            <div className="mb-3 flex items-center gap-2 sm:mb-0">
                                <div className="form-control my-1 w-full">
                                    <label
                                        htmlFor="selectAyat"
                                        className="block text-sm font-medium text-gray-500 dark:text-gray-400"
                                    >
                                        Pilih ayat mulai
                                    </label>
                                    <Select
                                        id="selectAyat" // Pastikan id pada label sesuai dengan id pada Select
                                        name="startAyat"
                                        className="my-react-select-container flex-grow w-auto"
                                        classNamePrefix="my-react-select"
                                        placeholder="Ayat..."
                                        options={optionsAyat}
                                        styles={customStylesAyat}
                                        onChange={(selectedOption) => {
                                            formik.setFieldValue(
                                                "startAyat",
                                                selectedOption.value
                                            );
                                        }}
                                        value={optionsAyat.find(
                                            (option) =>
                                                option.value ===
                                                formik.values.startAyat
                                        )}
                                    />
                                </div>

                                <div className="form-control my-1 w-full">
                                    <label
                                        htmlFor="selectAyat"
                                        className="block text-sm font-medium text-gray-500 dark:text-gray-400"
                                    >
                                        Pilih ayat terakhir
                                    </label>
                                    <Select
                                        placeholder="Ayat..."
                                        name="endAyat"
                                        className="my-react-select-container flex-grow w-auto"
                                        classNamePrefix="my-react-select"
                                        options={optionsAyat}
                                        styles={customStylesAyat}
                                        onChange={(selectedOption) => {
                                            formik.setFieldValue(
                                                "endAyat",
                                                selectedOption.value
                                            );
                                        }}
                                        value={optionsAyat.find(
                                            (option) =>
                                                option.value ===
                                                formik.values.endAyat
                                        )}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <button
                        className=" btn btn-primary font-semibold font-poppins"
                        type="submit"
                    >
                        Mulai menghafal
                    </button>
                </form>
            </div>
        </section>
    );
}
