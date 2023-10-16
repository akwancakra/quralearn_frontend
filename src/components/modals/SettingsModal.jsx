import { useFormik } from "formik";
import * as Yup from "yup";
import PropTypes from "prop-types";

const validationSchema = Yup.object().shape({
    repeats: Yup.number()
        .typeError("Masukkan angka")
        .min(1, "Minimal 1 kali pengulangan")
        .max(5, "Maksimal 5 kali pengulangan")
        .required("Harus diisi"),
    showAyatPerPage: Yup.number()
        .typeError("Masukkan angka")
        .min(1, "Minimal 1 ayat per halaman")
        .max(30, "Maksimal 30 ayat per halaman")
        .required("Harus diisi"),
});

export default function SettingsModal({
    hideModal,
    repeats,
    setRepeats,
    showAyatPerPage,
    setShowAyatPerPage,
}) {
    const formik = useFormik({
        initialValues: {
            repeats: repeats,
            showAyatPerPage: showAyatPerPage,
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            // Lakukan pembaruan data di sini, Anda dapat menggunakan setRepeats dan setShowAyatPerPage
            setRepeats(values.repeats);
            setShowAyatPerPage(values.showAyatPerPage);

            hideModal();
        },
    });

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form
                method="dialog"
                className="modal-box"
                onSubmit={formik.handleSubmit}
            >
                <div className="mb-8">
                    <h3 className="font-semibold font-poppins text-lg">
                        Pengaturan
                    </h3>

                    <div className="divider my-0"></div>

                    {(formik.errors.repeats ||
                        formik.errors.showAyatPerPage) && (
                        <div
                            className="p-4 w-full max-w-lg mb-4 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-0 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-start gap-1"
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
                            <ul>
                                <li>{formik.errors.repeats}</li>
                                <li>{formik.errors.showAyatPerPage}</li>
                            </ul>
                        </div>
                    )}

                    <div className="flex justify-between items-center mt-3 mb-5">
                        <p>Jumlah pengulangan audio</p>
                        <div className="form-control w-fit">
                            <label className="input-group">
                                <span
                                    className="btn btn-primary text-white"
                                    onClick={() =>
                                        formik.setFieldValue(
                                            "repeats",
                                            formik.values.repeats - 1
                                        )
                                    }
                                >
                                    -
                                </span>
                                <input
                                    type="text"
                                    className="input input-bordered w-14"
                                    min="1"
                                    name="repeats"
                                    onChange={formik.handleChange}
                                    value={formik.values.repeats}
                                />
                                <span
                                    className="btn btn-primary text-white"
                                    onClick={() =>
                                        formik.setFieldValue(
                                            "repeats",
                                            formik.values.repeats + 1
                                        )
                                    }
                                >
                                    +
                                </span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-3 mb-5">
                        <p>Jumlah ayat perhalaman</p>
                        <div className="form-control w-fit">
                            <label className="input-group">
                                <span
                                    className="btn btn-primary text-white"
                                    onClick={() =>
                                        formik.setFieldValue(
                                            "showAyatPerPage",
                                            formik.values.showAyatPerPage - 1
                                        )
                                    }
                                >
                                    -
                                </span>
                                <input
                                    type="text"
                                    className="input input-bordered w-14"
                                    min={1}
                                    name="showAyatPerPage"
                                    onChange={formik.handleChange}
                                    value={formik.values.showAyatPerPage}
                                />
                                <span
                                    className="btn btn-primary text-white"
                                    onClick={() =>
                                        formik.setFieldValue(
                                            "showAyatPerPage",
                                            formik.values.showAyatPerPage + 1
                                        )
                                    }
                                >
                                    +
                                </span>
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
                        type="submit"
                        disabled={
                            formik.errors.repeats ||
                            formik.errors.showAyatPerPage
                        }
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

SettingsModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
    repeats: PropTypes.number.isRequired,
    setRepeats: PropTypes.func.isRequired,
    showAyatPerPage: PropTypes.number.isRequired,
    setShowAyatPerPage: PropTypes.func.isRequired,
};
