import { useEffect, useState } from "react";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useReactiveVar } from "@apollo/client";
import PropTypes from "prop-types";

// LOCAL ASSETS
import { selectedDataVar } from "../../assets/js/selectedDataState";

export default function MulaiAwal({
    options,
    customStylesAyat,
    customStylesMetode,
    setStartAyat,
    setEndAyat,
    setMethod,
    setIsReady,
    startAyat,
    endAyat,
    type,
    currentData,
    getRandomAyatFromSurah,
    setCurrentRandomAyat,
    getNextUnfinishedJuz,
    setIsProcess,
}) {
    const [optionsAyat, setOptionsAyat] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const selectedDatas = useReactiveVar(selectedDataVar);

    const validationSchema = Yup.object().shape({
        startAyat: Yup.number().required("Pilih ayat mulai"),
        endAyat: Yup.number()
            .required("Pilih ayat terakhir")
            .min(
                Yup.ref("startAyat"),
                "Ayat terakhir harus lebih besar dari ayat mulai"
            )
            .test(
                "not-both-6",
                "Tidak ada ayat selanjutnya, pilih ayat lain!",
                function (value) {
                    // Cek apakah currentData.id adalah 114 dan startAyat serta endAyat sama-sama 6
                    if (currentData?.id === 114) {
                        return value !== 6 || this.parent.startAyat !== 6;
                    }
                    return true; // Lanjutkan validasi jika currentData.id bukan 114
                }
            ),
    });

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

        console.log(currentData);
        setIsLoading(false);
    }, [endAyat]);
    // , formik, startAyat, type

    const formik = useFormik({
        initialValues: {
            startAyat: "",
            endAyat: "",
            method: "acak",
        },
        validationSchema: type === "surah" ? validationSchema : null,
        onSubmit: (values) => {
            setIsProcess(true);
            setIsLoading(true);
            const currentDate = new Date();
            const formattedDate = currentDate.toISOString();

            if (type == "surah") {
                setStartAyat(values.startAyat);
                setEndAyat(values.endAyat);
                setMethod(values.method);
                getRandomAyatFromSurah(
                    values.method,
                    values.startAyat,
                    values.endAyat,
                    currentData.id
                );

                // Mengupdate quizStart hanya untuk surah yang sesuai
                selectedDatas.data.forEach((surah) => {
                    if (surah.id === currentData.id) {
                        surah.quizStart = formattedDate;
                        surah.ayatStart = values.startAyat;
                        surah.ayatEnd = values.endAyat;
                    }
                });
            } else {
                const nextJuz = getNextUnfinishedJuz();
                setCurrentRandomAyat(nextJuz.ayats);

                // Mengupdate quizStart hanya untuk juz yang sesuai
                selectedDatas.data.forEach((juz) => {
                    if (juz.juzId === nextJuz.juzId) {
                        juz.quizStart = formattedDate;
                    }
                });
            }

            setIsLoading(false);
            setIsProcess(false);
            setIsReady(true);
        },
    });

    return (
        <section className="container mx-auto my-28 p-2 sm:p-2">
            <div className="flex flex-col justify-center items-center">
                <p className="font-semibold text-xl font-poppins">
                    {type == "surah"
                        ? "Pilih ayat untuk " + currentData.nama
                        : "Bersiap untuk sambung ayat Juz " + currentData.juzId}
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
                                        placeholder="Ayat..."
                                        className="my-react-select-container flex-grow w-auto"
                                        classNamePrefix="my-react-select"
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
                                        className="block text-sm font-medium whitespace-nowrap sm:whitespace-break-spaces text-gray-500 dark:text-gray-300"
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

                            <div className="form-control my-1 w-full">
                                <label
                                    htmlFor="selectAyat"
                                    className="block text-sm font-medium text-gray-500 dark:text-gray-300"
                                >
                                    Pilih metode
                                </label>
                                <Select
                                    isSearchable={false}
                                    name="method"
                                    placeholder="Pilih metode"
                                    className="my-react-select-container flex-grow w-auto"
                                    classNamePrefix="my-react-select"
                                    options={options}
                                    styles={customStylesMetode}
                                    onChange={(selectedOption) => {
                                        formik.setFieldValue(
                                            "method",
                                            selectedOption.value
                                        );
                                    }}
                                    value={options.find(
                                        (option) =>
                                            option.value ===
                                            formik.values.method
                                    )}
                                />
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
                        Siap dan mulai
                    </button>
                </form>
            </div>
        </section>
    );
}

MulaiAwal.propTypes = {
    options: PropTypes.array.isRequired,
    customStylesAyat: PropTypes.object.isRequired,
    customStylesMetode: PropTypes.object.isRequired,
    setStartAyat: PropTypes.func.isRequired,
    setEndAyat: PropTypes.func.isRequired,
    setMethod: PropTypes.func.isRequired,
    setIsReady: PropTypes.func.isRequired,
    startAyat: PropTypes.number.isRequired,
    endAyat: PropTypes.number.isRequired,
    type: PropTypes.string.isRequired,
    currentData: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
        .isRequired,
    getRandomAyatFromSurah: PropTypes.func.isRequired,
    setCurrentRandomAyat: PropTypes.func.isRequired,
    getNextUnfinishedJuz: PropTypes.func.isRequired,
    setIsProcess: PropTypes.func.isRequired,
};
