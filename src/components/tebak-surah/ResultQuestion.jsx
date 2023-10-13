import { useEffect, useState } from "react";

// LOCAL ASSETS
import quranMain from "../../L_quran.json";

export default function ResultQuestion({
    ayatIndex,
    surahId,
    selectedOption,
    loadingButton,
    isLoading,
    isPlaying,
    initializeNextAyat,
}) {
    const [answerData, setAnswerData] = useState([]);
    const [myAnswer, setMyAnswer] = useState([]);
    const [result, setResult] = useState([]);

    const getSurahDetil = (id) => {
        return quranMain.data.find((item) => item.number == id);
    };

    useEffect(() => {
        if (surahId && selectedOption) {
            setAnswerData(getSurahDetil(surahId));
            setMyAnswer(getSurahDetil(selectedOption));
            setResult(surahId == selectedOption);

            console.log(answerData, myAnswer);
        }
    }, [surahId, selectedOption]);

    return (
        <>
            {!result && (
                <div className="mb-3">
                    <p>Jawaban</p>
                    <div className="flex items-center gap-2">
                        <p className="text-2xl font-semibold font-poppins -mb-1">
                            {answerData?.name?.transliteration?.id}
                        </p>
                    </div>
                    <p className="text-sm">
                        {answerData?.numberOfVerses +
                            " ayat - " +
                            answerData?.revelation?.id}
                    </p>
                    <p className="text-sm">{"Ayat ke-" + ayatIndex}</p>
                </div>
            )}

            <div
                className={`${
                    result
                        ? "bg-primary-green text-gray-100 dark:bg-primary-lgreen dark:text-gray-800"
                        : "bg-error text-gray-100 dark:bg-error-content dark:text-gray-200"
                } rounded-lg p-3 flex relative overflow-hidden justify-between items-center mb-3`}
            >
                <span
                    className={`${
                        result
                            ? "bg-primary-dgreen dark:bg-green-500"
                            : "bg-red-600 dark:bg-error"
                    } absolute w-24 h-24 rounded-full -left-8 -top-14`}
                ></span>
                <span
                    className={`${
                        result
                            ? "bg-primary-dgreen dark:bg-green-500"
                            : "bg-red-600 dark:bg-error"
                    } absolute w-24 h-24 rounded-full left-8 -bottom-20`}
                ></span>
                <div className="z-10">
                    <div className="flex items-center gap-2">
                        <p className="text-2xl font-semibold font-poppins -mb-1">
                            {myAnswer?.name?.transliteration?.id}
                        </p>
                        <div
                            className={`badge ${
                                result
                                    ? "badge-primary bg-primary-dgreen dark:bg-green-500"
                                    : "badge-error dark:bg-error text-white"
                            }`}
                        >
                            {result ? "Benar" : "Salah"}
                        </div>
                    </div>
                    <p className="text-sm">
                        {myAnswer?.numberOfVerses +
                            " ayat - " +
                            myAnswer?.revelation?.id}
                    </p>
                    {result && (
                        <p className="text-sm">{"Ayat ke-" + ayatIndex}</p>
                    )}
                </div>
                <button
                    className={`btn ${
                        loadingButton || isLoading || isPlaying
                            ? "btn-accent bg-gray-400 cursor-not-allowed"
                            : result
                            ? "btn-primary bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            : "btn-error bg-error-content text-white hover:bg-red-600 dark:bg-error dark:text-gray-100 dark:hover:bg-red-600"
                    } py-2 px-2 text-sm h-fit min-h-fit me-2 z-10`}
                    disabled={loadingButton || isLoading || isPlaying}
                    type="button"
                    onClick={() => initializeNextAyat()}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-5 h-5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M8.25 4.5l7.5 7.5-7.5 7.5"
                        />
                    </svg>
                </button>
            </div>
        </>
    );
}

// className={`p-4 mb-4 text-sm rounded-lg dark:bg-opacity-0 ${
//     result
//         ? "bg-green-50 text-green-800 ring-green-400 dark:text-green-400"
//         : "bg-red-50 text-red-800 ring-red-400 dark:text-red-400"
// } ring-1 flex justify-center items-center gap-1`}
