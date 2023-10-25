// import { useEffect } from "react";
import PropTypes from "prop-types";
import { useState } from "react";

// LOCAL
import { apiBackendUrl } from "../../env";
import { Link } from "react-router-dom";

export default function VisitModal({ hideModal, visitHanlder }) {
    const [isVisited, setIsVisited] = useState(false);

    const visitButtonHandler = () => {
        setIsVisited(true);
        visitHanlder();
    };

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form method="dialog" className="modal-box">
                <div className="flex justify-start gap-3">
                    <div>
                        <h3 className="font-semibold font-poppins text-lg mb-2">
                            Prasyarat Menggunakan QuraLearn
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

                        <p className="my-3">
                            Jangan lupa untuk membaca{" "}
                            <Link to="/disclaimer" className="underline">
                                disclaimer aplikasi quralearn
                            </Link>
                        </p>

                        <div className="flex justify-center">
                            <a
                                href={apiBackendUrl}
                                target="_blank"
                                rel="noopener noreferrer" // Dianjurkan untuk keamanan
                                className="btn btn-primary mt-3"
                                onClick={visitButtonHandler}
                            >
                                Visit sekarang
                            </a>
                        </div>
                    </div>
                </div>
                <div className="modal-action mt-2">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                        className={`btn ${
                            !isVisited
                                ? "btn-accent bg-gray-400 cursor-not-allowed"
                                : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        } py-2 px-2 text-sm h-fit min-h-fit me-2`}
                        disabled={!isVisited}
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
