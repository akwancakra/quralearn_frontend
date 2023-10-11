export default function SettingsModal({
    hideModal,
    repeats,
    setRepeats,
    showAyatPerPage,
    setShowAyatPerPage,
}) {
    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form
                method="dialog"
                // onSubmit={() => handleSubmit()}
                className="modal-box"
            >
                <div className="mb-8">
                    <h3 className="font-semibold font-poppins text-lg">
                        Pengaturan
                    </h3>

                    <div className="divider my-0"></div>

                    <div className="flex justify-between items-center mt-3 mb-5">
                        <p>Jumlah pengulangan audio</p>
                        <div className="form-control w-fit">
                            <label className="input-group">
                                <span className="bg-primary text-white">-</span>
                                <input
                                    type="text"
                                    placeholder="0"
                                    className="input input-bordered w-12"
                                />
                                <span className="bg-primary text-white">+</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-3 mb-5">
                        <p>Jumlah ayat perhalaman</p>
                        <div className="form-control w-fit">
                            <label className="input-group">
                                <span className="bg-primary text-white">-</span>
                                <input
                                    type="text"
                                    placeholder="0"
                                    className="input input-bordered w-12"
                                />
                                <span className="bg-primary text-white">+</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="modal-action">
                    <button
                        className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:border-gray-700 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        type="button"
                        onClick={hideModal}
                    >
                        Tutup
                    </button>
                    <button
                        className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit"
                        type="button"
                    >
                        Simpan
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
