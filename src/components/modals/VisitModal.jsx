// import { useEffect } from "react";
import PropTypes from "prop-types";
import { apiBackendUrl } from "../../env";

// LOCAL
// import { apiBackendUrl } from "../../env";

export default function VisitModal({ hideModal, visitHanlder }) {
    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form method="dialog" className="modal-box">
                <div className="flex justify-start gap-3">
                    <div>
                        <h3 className="font-semibold font-poppins text-lg mb-2">
                            Persyaratan Aplikasi
                        </h3>
                        <div className="divider my-0"></div>

                        <p>
                            Aplikasi ini memerlukan koneksi ke server untuk
                            memberikan pengalaman yang optimal. Pastikan Anda
                            mengunjungi halaman server kami di ngrok untuk
                            memulai interaksi.
                        </p>
                        <br />
                        <p>
                            Jika Anda telah mengunjungi halaman ngrok, klik
                            tombol <b>&quot;Visit&quot;</b> di bawah untuk
                            memungkinkan aplikasi berkomunikasi dengan server
                            kami.
                        </p>
                        <br />
                        <p>
                            Setelah anda mengklik tombol{" "}
                            <b>&quot;Visit&quot;</b>, kembali ke halaman ini
                            untuk melanjutkan menggunakan aplikasi ini.
                        </p>
                        <div className="flex justify-center">
                            <a
                                href={apiBackendUrl}
                                target="_blank"
                                rel="noopener noreferrer" // Dianjurkan untuk keamanan
                                className="btn btn-primary mt-3"
                                onClick={visitHanlder}
                            >
                                Visit sekarang
                            </a>
                        </div>
                    </div>
                </div>
                <div className="modal-action mt-2">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                        className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:border-gray-700 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        onClick={hideModal}
                    >
                        Tutup
                    </button>
                </div>
            </form>
        </dialog>
    );
}

VisitModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
    visitHanlder: PropTypes.func.isRequired,
};
