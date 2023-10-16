import PropTypes from "prop-types";

// LOCAL ASSETS
import urutMethod from "../../assets/images/assets/M_urut.png";
import acakMethod from "../../assets/images/assets/M_acak.png";

export default function MethodModal({ hideModal, handleMethodChoice }) {
    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(event.target);
        const data = formData.get("method");

        if (data) {
            handleMethodChoice(data);
        }
    };

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form method="dialog" className="modal-box" onSubmit={handleSubmit}>
                <div className="mb-8">
                    <h3 className="font-semibold font-poppins text-lg">
                        Pilih metode
                    </h3>

                    <div className="divider my-0"></div>

                    <div className="flex gap-x-2">
                        <div>
                            <p className="mb-2 font-bold">Urut</p>

                            <input
                                type="radio"
                                id="urutMethod"
                                className="hidden peer"
                                name="method"
                                value="urut"
                            />
                            <label
                                htmlFor="urutMethod"
                                className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                            >
                                <img
                                    src={urutMethod}
                                    alt="Gambar metode urut"
                                />
                            </label>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Ayat-ayat yang ditampilkan akan diurut dari ayat
                                nomor terkecil hingga terbesar
                            </p>
                        </div>
                        <div>
                            <p className="mb-2 font-bold">Acak</p>
                            <input
                                type="radio"
                                id="acakMethod"
                                className="hidden peer"
                                name="method"
                                value="acak"
                            />
                            <label
                                htmlFor="acakMethod"
                                className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                            >
                                <img
                                    src={acakMethod}
                                    alt="Gambar metode urut"
                                />
                            </label>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Ayat-ayat yang ditampilkan akan secara acak,
                                dapat nomor terkecil dahulu atau terbesar dahulu
                            </p>
                        </div>
                    </div>
                </div>

                <div className="modal-action">
                    <button
                        className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:border-gray-700 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        type="button"
                        onClick={hideModal}
                    >
                        Batal
                    </button>
                    <button className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit">
                        Lanjut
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

MethodModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
    handleMethodChoice: PropTypes.func.isRequired,
};
