// import { useEffect } from "react";
import PropTypes from "prop-types";

// LOCAL ASSETS
// import bgShare from "../../assets/images/assets/bg-shareable (1).png";

export default function HelpModal({ hideModal }) {
    // useEffect(() => {
    //     // Perbarui gambar latar belakang menggunakan CSS saat backgroundImageUrl berubah
    //     resultRef.current.style.backgroundImage = `url('${bgShare}')`;
    // }, []);

    // <div
    //     ref={resultRef}
    //     className="share-container bg-cover bg-center w-full h-full text-white text-center p-20"
    // >
    //     {/* <img src={bgShare} /> */}
    //     <p>Text here</p>
    // </div>;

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
                                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                            />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-semibold font-poppins text-lg mb-2">
                            Bantuan
                        </h3>
                        <p>
                            Dengan tujuan untuk kelanjutan aplikasi ini, kami
                            berharap anda bisa berdonasi untuk aplikasi ini agar
                            tetap dapat diakses secara online.e
                        </p>
                        <ol className="list-decimal ml-4">
                            <li>Kenapa mereka melakukan hal</li>
                            <li>Kenapa mereka melakukan hal</li>
                            <li>Kenapa mereka melakukan hal</li>
                            <li>Kenapa mereka melakukan hal</li>
                        </ol>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipisicing
                            elit. Voluptatibus laboriosam, maiores eius
                            cupiditate fugiat, voluptatum aspernatur error quam
                            blanditiis, obcaecati a recusandae ab. Expedita,
                            fugit!
                        </p>
                    </div>
                </div>
                <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                        className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit"
                        onClick={hideModal}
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

HelpModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
};
