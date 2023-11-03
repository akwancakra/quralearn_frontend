// import { useEffect } from "react";
import PropTypes from "prop-types";

// LOCAL ASSETS
// import bgShare from "../../assets/images/assets/bg-shareable (1).png";

export default function HelpModal({ hideModal, type }) {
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
                        {type === "SAMBUNG_AYAT" && (
                            <>
                                <p>Cara menggunakan:</p>
                                <br />
                                <ol type="1">
                                    <li>
                                        1. Anda dapat menjawab atau melanjutkan
                                        ayat tersebut dengan mengklik tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                className={`w-5 h-5 `}
                                            >
                                                <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                                                <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" />
                                            </svg>
                                        </span>
                                    </li>
                                    <li>
                                        2. Pastikan tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                className={`w-5 h-5 `}
                                            >
                                                <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                                                <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" />
                                            </svg>
                                        </span>{" "}
                                        berwarna merah dan berdenyut, maka
                                        sistem siap untuk merekam suara anda
                                    </li>
                                    <li>
                                        3. Klik lagi tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                className={`w-5 h-5`}
                                            >
                                                <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                                                <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" />
                                            </svg>
                                        </span>{" "}
                                        agar selesai merekam suara, dan akan
                                        dikirim ke server untuk dicek
                                    </li>
                                    <li>
                                        4. Anda dapat menyetel suara ayat
                                        tersebut dengan klik tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                                className={`w-5 h-5`}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                                                />
                                            </svg>
                                        </span>
                                    </li>
                                    <li>
                                        5. Anda dapat menutup ayat tersebut
                                        dengan klik tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                                className="w-5 h-5"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                                                />
                                            </svg>
                                        </span>
                                    </li>
                                </ol>
                                <br />
                                <p>
                                    Terima kasih, jika ada saran atau kritik
                                    tolong disampaikan pada{" "}
                                    <b>Saran & Masukan</b>
                                </p>
                            </>
                        )}
                        {type === "MENGHAFAL_QURAN" && (
                            <>
                                <p>Cara menggunakan:</p>
                                <br />
                                <ol type="1">
                                    <li>
                                        1. Anda dapat memutar audio dengan
                                        menekan tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                className={`w-5 h-5`}
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm14.024-.983a1.125 1.125 0 010 1.966l-5.603 3.113A1.125 1.125 0 019 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </span>
                                    </li>
                                    <li>
                                        2. Anda dapat mengatur jumlah pemutaran
                                        audio dengan menekan tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className={`bi bi-repeat w-5 h-5`}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
                                                />
                                            </svg>
                                        </span>
                                    </li>
                                    <li>
                                        3. Klik tombol <b>Lanjut</b> jika anda
                                        merasa sudah hafal ayat tersebut
                                    </li>
                                </ol>
                                <br />
                                <p>
                                    Terima kasih, jika ada saran atau kritik
                                    tolong disampaikan pada{" "}
                                    <b>Saran & Masukan</b>
                                </p>
                            </>
                        )}
                        {type === "TEBAK_SURAH" && (
                            <>
                                <p>Cara menggunakan:</p>
                                <br />
                                <ol type="1">
                                    <li>
                                        1. Anda dapat memutar audio dengan
                                        menekan tombol{" "}
                                        <span className="inline-flex items-center">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                                className={`bi bi-repeat w-5 h-5`}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                                                />
                                            </svg>
                                        </span>
                                    </li>
                                    <li>
                                        2. Anda dapat menjawab pertanyaan
                                        tersebut dengan cara memilih surah yang
                                        menurut anda benar pada select
                                    </li>
                                    <li>
                                        3. Klik tombol <b>kirim</b> untuk
                                        mengirim jawaban anda ke server, dan
                                        akan dicek jawabannya
                                    </li>
                                </ol>
                                <br />
                                <p>
                                    Terima kasih, jika ada saran atau kritik
                                    tolong disampaikan pada{" "}
                                    <b>Saran & Masukan</b>
                                </p>
                            </>
                        )}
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
    type: PropTypes.string.isRequired,
};
