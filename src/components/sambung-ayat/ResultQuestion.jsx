import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ResultModal from "../modals/ResultModal";

// LOCAL ASSETS
// import { fetchData } from "../../assets/js/quranApi";
// import surahList from "../../assets/json/L_surahList.json";

export default function ResultQuestion({
    correctAnswer,
    answerText,
    similarity,
    isLoading,
    ayatDatas,
    nextAyatHandler,
    setIsAnswered,
    recordCount,
}) {
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [result, setResult] = useState(false);
    const [ayatIndex, setAyatIndex] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);

    // SHOWING MODAL
    const showModal = () => {
        setModalVisible(true);
        console.log(modalVisible);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        // console.log(ayatDatas);
        setAyatIndex(ayatDatas?.number?.inSurah);
        setIsLoadingData(true);

        if (parseInt(similarity) >= 80) {
            setResult(true);
        } else {
            setResult(false);
        }

        setIsLoadingData(false);
    }, [similarity]);

    return (
        <>
            {isLoading || isLoadingData ? (
                <>
                    <Skeleton className="w-full h-24" />
                </>
            ) : (
                <div
                    className={`${
                        result
                            ? "bg-primary-green text-gray-100 dark:bg-primary-lgreen dark:text-gray-800"
                            : "bg-error text-gray-100 dark:bg-error dark:text-gray-200"
                    } rounded-lg p-3 flex relative overflow-hidden justify-between items-center mb-3`}
                >
                    <span
                        className={`${
                            result
                                ? "bg-primary-dgreen dark:bg-green-500"
                                : "bg-red-600 dark:bg-error-content"
                        } absolute w-24 h-24 rounded-full -left-8 -top-14`}
                    ></span>
                    <span
                        className={`${
                            result
                                ? "bg-primary-dgreen dark:bg-green-500"
                                : "bg-red-600 dark:bg-error-content"
                        } absolute w-24 h-24 rounded-full left-8 -bottom-20`}
                    ></span>
                    <div className="z-10">
                        {result ? (
                            <>
                                <div className="flex items-center gap-2">
                                    <p className="text-2xl font-semibold font-poppins -mb-1">
                                        {correctAnswer?.surah?.name
                                            ?.transliteration?.id || "Surah"}
                                    </p>
                                    <div
                                        className={`badge badge-primary bg-primary-dgreen dark:bg-green-500`}
                                    >
                                        Benar
                                    </div>
                                </div>
                                <p className="text-sm">
                                    {(correctAnswer?.surah?.numberOfVerses ||
                                        "TBD") +
                                        " ayat - " +
                                        (correctAnswer?.surah?.revelation?.id ||
                                            "TBD")}
                                </p>
                                <p className="text-sm">
                                    {"Ayat ke-" + (ayatIndex || "TBD")}
                                </p>
                            </>
                        ) : (
                            <p className="text-2xl font-semibold font-poppins -mb-1">
                                Salah
                            </p>
                        )}
                    </div>

                    <div className="flex justify-center items-center gap-1">
                        {result ? (
                            <button
                                className={`btn ${
                                    isLoading
                                        ? "btn-accent bg-gray-400 cursor-not-allowed"
                                        : result
                                        ? "btn-primary bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                        : "btn-error bg-error-content text-white hover:bg-red-600 dark:bg-error-content dark:text-gray-100 dark:hover:bg-red-600"
                                } py-2 px-2 text-sm h-fit min-h-fit me-2 z-10`}
                                disabled={isLoading || isLoadingData}
                                onClick={() => nextAyatHandler()}
                                type="button"
                            >
                                {isLoading ? (
                                    <span className="loading loading-spinner loading-sm text-accent"></span>
                                ) : (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className={`w-5 h-5`}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                        />
                                    </svg>
                                )}
                            </button>
                        ) : (
                            <>
                                <button
                                    className={`btn ${
                                        result
                                            ? "btn-primary"
                                            : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                    }`}
                                    disabled={isLoading || isLoadingData}
                                    onClick={() => setIsAnswered(false)}
                                    type="button"
                                >
                                    Ulang
                                </button>
                                {recordCount > 1 && (
                                    <button
                                        className={`btn ${
                                            result
                                                ? "btn-primary"
                                                : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                        }`}
                                        disabled={isLoading || isLoadingData}
                                        onClick={showModal}
                                        type="button"
                                    >
                                        Lihat hasil
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}

            {modalVisible && (
                <ResultModal
                    {...{
                        hideModal,
                        answerText,
                        similarity,
                        correctAnswer,
                        nextAyatHandler,
                    }}
                />
            )}
        </>
    );
}

ResultQuestion.propTypes = {
    correctAnswer: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
        .isRequired,
    answerText: PropTypes.string.isRequired,
    similarity: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
    isLoading: PropTypes.bool.isRequired,
    ayatDatas: PropTypes.object.isRequired,
    nextAyatHandler: PropTypes.func.isRequired,
    setIsAnswered: PropTypes.func.isRequired,
    recordCount: PropTypes.number.isRequired,
};

// className={`p-4 mb-4 text-sm rounded-lg dark:bg-opacity-0 ${
//     result
//         ? "bg-green-50 text-green-800 ring-green-400 dark:text-green-400"
//         : "bg-red-50 text-red-800 ring-red-400 dark:text-red-400"
// } ring-1 flex justify-center items-center gap-1`}

// !result && (
//     <div className="flex flex-col items-center">
//         <p>Jawaban yang benar</p>
//         <div className="flex items-center gap-2">
//             <p className="font-semibold font-poppins -mb-1">
//                 {answerData?.name}
//             </p>
//             <p className="text-sm">{"Ayat ke-" + ayatIndex}</p>
//         </div>
//     </div>
// )
