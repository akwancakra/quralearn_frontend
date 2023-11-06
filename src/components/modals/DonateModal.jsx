import PropTypes from "prop-types";

// LOCAL ASSETS
// import dana from "../../assets/images/assets/payment (1).png";
// import gopay from "../../assets/images/assets/payment (2).png";
// import saweria from "../../assets/images/assets/saweria_icon.svg";
import saweriaQr from "../../assets/images/assets/saweria_qr.png";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";

export default function DonateModal({ hideModal }) {
    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form method="dialog" className="modal-box">
                <div className="flex justify-start gap-3">
                    <div className="font-poppins font-semibold p-3 h-fit flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-8 h-8"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
                            />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-semibold font-poppins text-lg mb-2">
                            Donasi
                        </h3>
                        <p className="mb-3">
                            Dengan tujuan untuk kelanjutan aplikasi ini, kami
                            berharap anda bisa berdonasi untuk aplikasi ini agar
                            tetap dapat diakses secara online.
                        </p>
                        {/* <div className="flex justify-start gap-3 my-3">
                            <img
                                src={dana}
                                alt="Dana"
                                draggable="false"
                                className="w-auto h-6"
                            />
                            <img
                                src={gopay}
                                alt="Gopay"
                                draggable="false"
                                className="w-auto h-6"
                            />
                        </div>
                        <p>No 0859-6022-4084 a.n Akwan Cakra Tajimalela</p>
                        <div className="divider">Atau</div> */}
                        <div className="flex justify-center items-center my-2">
                            <LazyLoadImage
                                src={saweriaQr}
                                alt="Saweria Qr Code"
                                draggable="false"
                                className="w-auto max-h-40 sm:h-36"
                            />
                        </div>
                        <p>
                            Donasi melalui saweria{" "}
                            <Link
                                to="https://saweria.co/quralearn"
                                target="_blank"
                                className="underline"
                            >
                                donasi sekarang
                            </Link>{" "}
                            a.n Quralearn
                        </p>
                    </div>
                </div>
                <div className="modal-action">
                    {/* <form method="dialog"> */}
                    {/* if there is a button in form, it will close the modal */}
                    <button
                        className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit"
                        onClick={hideModal}
                    >
                        Tutup
                    </button>
                    {/* </form> */}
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

DonateModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
};
