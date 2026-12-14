import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";
import Navbar from "../../components/Navbar";

// ASSETS
import memphisCircle from "../../assets/images/assets/eclipse.png";
import FabricImageEditor from "../../components/ImageEditor";

export default function QotdCreate() {
    const [modalVisible, setModalVisible] = useState(false);

    const canvas = useRef(null);
    const navigate = useNavigate();

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const handleDownloadClick = () => {
        const canvasRef = canvas.current;
        if (!canvasRef) return;

        // Mengambil data URL dari elemen canvas
        const dataURL = canvasRef.toDataURL({
            type: "image/png",
            multiplier: 4,
        });

        // Membuat tautan unduhan
        const a = document.createElement("a");
        a.href = dataURL;
        a.download = "my_quotes.png"; // Nama file yang akan diunduh

        // Simulasikan klik pada tautan untuk mengunduh gambar
        a.click();
    };

    const handleCancelClick = () => {
        // Menampilkan alert ketika "Batalkan" diklik
        if (confirm("Anda yakin ingin membatalkan?") == true) {
            navigate("/qotd");
        } else {
            return "";
        }
    };

    useEffect(() => {
        document.title = "Quotes of the day | QuraLearn";

        const handleBeforeUnload = (e) => {
            e.preventDefault();
            e.returnValue = "";
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, []);

    return (
        <>
            <div className="bg-primary-dgreen min-h-screen z-0 overflow-hidden relative">
                <Navbar classAdds="bg-base-100" />

                <div className="absolute right-16 -top-8 -z-10">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div>
                <div className="absolute left-28 top-44 -z-10">
                    <div className="flex gap-1 mb-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                </div>
                <section className="container mx-auto p-2 z-10 sm:p-0">
                    <div className="flex justify-between items-center text-center text-white my-5">
                        <button
                            className="btn bg-primary-ulgreen justify-center text-primary py-2 px-2 text-sm h-fit min-h-fit me-2 hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            onClick={handleCancelClick}
                            type="button"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-4 h-4 text-primary-green dark:text-gray-300"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                        <div className="flex-grow">
                            <p className="font-poppins font-semibold text-lg sm:text-2xl">
                                Buat quotes punyamu
                            </p>
                        </div>
                    </div>

                    <div className="mt-2">
                        <FabricImageEditor canvas={canvas} />
                    </div>

                    <div className="flex justify-center gap-2 mt-3 pb-5 text-white">
                        <button
                            className="btn bg-primary-ulgreen text-primary py-2 px-3 h-fit min-h-fit text-sm hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            onClick={handleCancelClick}
                            type="button"
                        >
                            Batalkan
                        </button>
                        <button
                            onClick={showModal}
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                            type="button"
                        >
                            Bagikan
                        </button>
                    </div>
                </section>
                <div className="absolute right-14 bottom-24 -z-10">
                    <div className="flex gap-1 mb-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary-lgreen" />
                    </div>
                </div>
                <div className="absolute left-24 bottom-16 -z-10">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div>
            </div>

            {modalVisible && (
                <ShareModal
                    hideModal={hideModal}
                    handleDownloadClick={handleDownloadClick}
                    showAll={false}
                />
            )}
        </>
    );
}
