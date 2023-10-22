import PropTypes from "prop-types";
import { useState } from "react";

export default function ResultModal({
    hideModal,
    answerText,
    similarity,
    correctAnswer,
    nextAyatHandler,
}) {
    const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Malah di submit tai");

        hideModal();
        nextAyatHandler();
    };

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form method="dialog" className="modal-box" onSubmit={handleSubmit}>
                <div className="mb-8">
                    <h3 className="font-semibold font-poppins text-lg">
                        Hasil sambung ayat
                    </h3>

                    <div className="divider my-0"></div>

                    <div className="text-center">
                        <p className="mb-3">Jawaban anda</p>
                        <p className="font-uthman text-2xl">
                            {answerText || "Tidak ada"}
                        </p>

                        <div className="divider my-1"></div>

                        <p className="mb-3">Kesamaan dengan ayat selanjutnya</p>
                        <p className="text-3xl font-semibold font-poppins">
                            {similarity}%
                        </p>
                    </div>

                    <div>
                        {showCorrectAnswer && (
                            <>
                                <div className="divider my-1"></div>
                                <div className="mb-3 text-center">
                                    <p>Jawaban</p>
                                    <p className="!leading-[50px] sm:!leading-[60px] font-uthman text-4xl">
                                        {correctAnswer?.text?.arab}
                                    </p>

                                    <div className="flex justify-center gap-1">
                                        <button
                                            className="btn btn-ghost mt-4"
                                            onClick={() =>
                                                nextAyatHandler(false)
                                            }
                                            type="button"
                                        >
                                            Lewati
                                        </button>
                                        <button
                                            className="btn btn-primary mt-4"
                                            type="submit"
                                        >
                                            Merasa benar
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="modal-action justify-between">
                    <button
                        className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:border-gray-700 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        onClick={() => setShowCorrectAnswer(!showCorrectAnswer)}
                        type="button"
                    >
                        {showCorrectAnswer
                            ? "Tutup jawaban"
                            : "Tampilkan jawaban"}
                    </button>

                    <button
                        className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:border-gray-700 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        onClick={hideModal}
                        type="button"
                    >
                        Tutup
                    </button>
                </div>
            </form>
            <form
                method="dialog"
                className="modal-backdrop"
                onClick={hideModal}
            >
                <button>close</button>
            </form>
        </dialog>
    );
}

ResultModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
    answerText: PropTypes.string.isRequired,
    similarity: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
    correctAnswer: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
        .isRequired,
    nextAyatHandler: PropTypes.func.isRequired,
};
