import { useEffect, useState } from "react";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import PropTypes from "prop-types";

// LOCAL ASSETS
import { selectedDataVar } from "../../assets/js/selectedDataState";
import surahList from "../../assets/json/L_surahList.json";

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
    setIsProcess,
}) {
    const [isLoading, setIsLoading] = useState(true);
    const [optionsAyat, setOptionsAyat] = useState([]);

    // FOR JUZ ONLY
    const getAllAyatSurahByJuz = () => {
        const surahDatas = Array.from(
            { length: currentData.surahCount },
            (_, index) => {
                const surahId = currentData.surahStart + index;
                const surah = surahList.find((item) => item.surahId == surahId);
                const ayatStart =
                    surahId === currentData.surahStart
                        ? currentData.ayatStart
                        : 1;
                const ayatEnd =
                    surahId === currentData.surahEnd
                        ? currentData.ayatEnd
                        : surah.ayatCount;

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

        // Menggunakan await Promise.all untuk mendapatkan semua ayat secara paralel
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

        setIsLoading(false);
    }, [endAyat]);

    const formik = useFormik({
        initialValues: {
            startAyat: "",
            endAyat: "",
        },
        validationSchema: type === "surah" ? validationSchema : null,
        onSubmit: (values) => {
            setIsProcess(true);
            setIsLoading(true);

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

                selectedDatas.data.forEach((surah) => {
                    if (surah.id === currentData.id) {
                        surah.ayatStart = values.startAyat;
                        surah.ayatEnd = values.endAyat;
                    }
                });
            } else {
                // BUAT DAPETIN SEMUA AYAT BERDASARKAN JUZ ID
                const allSurah = getAllAyatSurahByJuz(currentData.id);
                if (allSurah.length >= 0) {
                    const unfinishedSurahIndex = allSurah.findIndex(
                        (data) => !data.finished
                    );
                    allSurah[unfinishedSurahIndex].quizStart = formattedDate;
                    setCurrentAyat(allSurah);
                }
            }

            setIsLoading(false);
            setIsProcess(false);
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
                <p className="text-sm text-gray-500 text-center dark:text-gray-300">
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
                                        className="block text-sm font-medium text-gray-500 dark:text-gray-300"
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
                                        className="block text-sm font-medium text-gray-500 whitespace-nowrap sm:whitespace-break-spaces dark:text-gray-300"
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
                        className={`btn ${
                            isLoading ? "btn-accent" : "btn-primary"
                        } font-semibold font-poppins`}
                        type="submit"
                        disabled={isLoading}
                    >
                        Mulai menghafal
                    </button>
                </form>
            </div>
        </section>
    );
}

MulaiAwal.propTypes = {
    customStylesAyat: PropTypes.object,
    setStartAyat: PropTypes.func.isRequired,
    setEndAyat: PropTypes.func.isRequired,
    setIsReady: PropTypes.func.isRequired,
    startAyat: PropTypes.number.isRequired,
    endAyat: PropTypes.number.isRequired,
    type: PropTypes.string.isRequired,
    currentData: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
        .isRequired,
    getAyatFromSurah: PropTypes.func.isRequired,
    setCurrentAyat: PropTypes.func.isRequired,
    selectedDatas: PropTypes.object.isRequired,
    setIsProcess: PropTypes.func.isRequired,
};
