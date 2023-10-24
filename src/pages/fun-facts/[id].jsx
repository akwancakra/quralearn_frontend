import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";
import Navbar from "../../components/Navbar";

// ASSETS
import memphisCircle from "../../assets/images/assets/eclipse.png";
import react1 from "../../assets/images/assets/react (1).png";
import react2 from "../../assets/images/assets/react (2).png";
import react3 from "../../assets/images/assets/react (3).png";
import react4 from "../../assets/images/assets/react (4).png";
import { apiBackendUrl } from "../../env";
import CustomOverlay from "../../components/CustomOverlay";
import FunFactsCardDetail from "../../components/cards/FunFactsCardDetail";
import bgFunFacts from "../../assets/images/assets/bg_fun facts.png";

export default function FunFactsDetil() {
    const [isProcess, setIsProcess] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);

    const [funfact, setFunfact] = useState([]);
    const [funfactOld, setFunfactOld] = useState(null);
    const [message, setMessage] = useState(null);
    const [imgUrl, setImgUrl] = useState(null);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const getFunfact = async () => {
        setMessage(null);
        setFunfactOld(funfact?.image);
        setIsLoading(true);

        await axios
            .get(`${apiBackendUrl}/api/v1/inspiration/funfacts`, {
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": true,
                },
            })
            .then((res) => {
                setFunfact(res?.data?.data);
            })
            .catch((err) => {
                console.error("Terjadi kesalahan:", err);
                setMessage(err?.response?.data?.detail || err.message);
            })
            .finally(() => {
                setIsLoading(false);
            });

        // Sekarang Anda dapat mengakses quotes yang baru di dalam quotes.
        // if (funfact) {
        //     console.log(funfact, apiBackendUrl + funfact?.Image);
        // }
    };

    function blobToDataURL(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    async function fetchImage(image) {
        try {
            // Ambil gambar dari URL
            // const imageUrl = apiBackendUrl + funfact?.image;
            const requestOptions = {
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": true,
                },
            };
            const response = await fetch(image, requestOptions);
            const blob = await response.blob();

            // Konversi blob ke data URL
            const dataUrl = await blobToDataURL(blob);
            setImgUrl(dataUrl);
            setMessage(null);
        } catch (err) {
            console.error("Terjadi kesalahan:", err);
            setMessage(err?.response?.data?.detail || err.message);
        }
    }

    const handleDownloadClick = async () => {
        setIsProcess(true);
        // Mengambil elemen gambar latar belakang
        const backgroundImage = new Image();
        backgroundImage.src = bgFunFacts;

        const additionalImage = new Image();
        // additionalImage.src = imgUrl;
        additionalImage.src = imgUrl;

        Promise.all([loadImage(backgroundImage), loadImage(additionalImage)])
            .then(([bgImage, addImage]) => {
                // Mendapatkan dimensi gambar latar belakang
                const width = backgroundImage.width;
                const height = backgroundImage.height;

                // Membuat canvas dengan dimensi yang sesuai
                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext("2d");

                // Menggambar gambar latar belakang ke canvas
                context.drawImage(bgImage, 0, 0, width, height);
                context.drawImage(addImage, 0, 540, width, 1000);

                // Fungsi untuk menggambar teks dengan word break
                const drawTextWithWordBreak = (
                    text,
                    x,
                    y,
                    maxWidth,
                    lineHeight
                ) => {
                    const words = text.split(" ");
                    let line = "";

                    for (let n = 0; n < words.length; n++) {
                        const testLine = line + words[n] + " ";
                        const metrics = context.measureText(testLine);
                        const testWidth = metrics.width;

                        if (testWidth > maxWidth && n > 0) {
                            context.fillText(line, x, y);
                            line = words[n] + " ";
                            y += lineHeight;
                        } else {
                            line = testLine;
                        }
                    }

                    context.fillText(line, x, y);
                };

                context.font = '80px "poppins", sans-serif';
                context.fillStyle = "white";
                context.textAlign = "center";
                context.textBaseline = "top";

                const x = width / 2;
                const yT = 1650;
                const maxWidth = width - 40; // Lebar maksimum

                // Menggambar teks dengan word break
                drawTextWithWordBreak(
                    funfact?.description,
                    x,
                    yT,
                    maxWidth,
                    100
                );

                // Mengonversi canvas menjadi gambar
                const dataURL = canvas.toDataURL("image/png");

                // Buat elemen tautan unduhan yang disembunyikan
                const downloadLink = document.createElement("a");
                downloadLink.href = dataURL;
                downloadLink.download = funfact?.id + "-funfact.png"; // Nama file unduhan
                downloadLink.style.display = "none";

                // Menambahkan elemen tautan ke body
                document.body.appendChild(downloadLink);

                // Klik tautan unduhan untuk memulai unduhan otomatis
                downloadLink.click();

                // Hapus elemen tautan setelah selesai
                document.body.removeChild(downloadLink);
            })
            .finally(() => {
                setIsProcess(false);
            });
    };

    const loadImage = (image) => {
        return new Promise((resolve) => {
            image.onload = () => resolve(image);
        });
    };

    useEffect(() => {
        document.title = "Fun facts | QuraLearn";
        setIsLoading(true);

        async function fetchData() {
            hideModal();
            await getFunfact();
            setIsLoading(false);
        }

        fetchData();
    }, []);

    useEffect(() => {
        setIsLoading(true);
        async function fetchData() {
            hideModal();
            if (
                (funfactOld && funfactOld?.image != funfact?.image) ||
                (funfact?.image && !imgUrl)
            ) {
                await fetchImage(apiBackendUrl + funfact?.image);
            }
            setIsLoading(false);
        }

        if (funfact?.image) {
            fetchData();
        } else {
            setIsProcess(false);
        }
    }, [funfact]);

    return (
        <>
            <CustomOverlay visible={isProcess} />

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
                <section className="container mx-auto p-2 z-10">
                    <div className="flex justify-between items-center text-center text-white my-5">
                        <Link
                            to="/fun-facts"
                            className="btn bg-primary-ulgreen justify-center text-primary py-2 px-2 text-sm h-fit min-h-fit me-2 hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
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
                        </Link>
                        <p className="font-poppins font-semibold text-lg sm:text-2xl">
                            Tahukah kamu
                        </p>
                        <div className="flex justify-center items-center gap-2">
                            <p className="font-semibold">Bagikan</p>
                            <button
                                className={`btn ${
                                    isLoading || message
                                        ? "btn-accent cursor-not-allowed"
                                        : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                } py-2 px-2 text-sm h-fit min-h-fit me-2`}
                                disabled={isLoading || message}
                                onClick={showModal}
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
                                        d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-center gap-y-3">
                        {message ? (
                            <div
                                className="px-4 py-3 w-full max-w-lg mb-5 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-30 dark:bg-yellow-600 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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
                                {message}
                            </div>
                        ) : isLoading ? (
                            <>
                                <Skeleton className="h-52 w-80 sm:h-72 sm:w-[500px] rounded-lg" />

                                <div className="flex flex-col items-center">
                                    <Skeleton className="w-80 h-10 sm:w-[550px] rounded-lg" />
                                    <Skeleton className="w-80 h-10 sm:w-[500px] rounded-lg" />
                                </div>
                            </>
                        ) : (
                            // <FunFactsCardDetail {...{ funfact, imgUrl }} />
                            <FunFactsCardDetail {...{ funfact, imgUrl }} />
                        )}

                        <div className="mb-3">
                            <p className="text-white text-center font-semibold font-poppins text-xl mb-2">
                                Reaksi
                            </p>
                            <div className="flex gap-3">
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react1}
                                        alt="Reaction 1"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white dark:bg-gray-800 rounded-full transition max-w-none duration-75 ease-in-out overflow-visible"
                                    />
                                </Tilt>
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react2}
                                        alt="Reaction 2"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white rounded-full max-w-none overflow-visible dark:bg-gray-800"
                                    />
                                </Tilt>
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react3}
                                        alt="Reaction 3"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white rounded-full max-w-none overflow-visible dark:bg-gray-800"
                                    />
                                </Tilt>
                                <Tilt
                                    scale={1.2}
                                    tiltMaxAngleX={25}
                                    tiltMaxAngleY={25}
                                >
                                    <img
                                        src={react4}
                                        alt="Reaction 4"
                                        className="w-12 sm:w-16 p-2 cursor-pointer bg-white rounded-full max-w-none overflow-visible dark:bg-gray-800"
                                    />
                                </Tilt>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pb-5">
                        <button
                            className={`btn${
                                isLoading || message
                                    ? " btn-accent disabled cursor-not-allowed"
                                    : " btn-primary"
                            } py-2 px-3 h-fit min-h-fit text-sm`}
                            disabled={isLoading || message}
                            onClick={getFunfact}
                        >
                            Selanjutnya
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
                <div className="absolute left-16 -bottom-8 -z-10">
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
                    title="[📖Quralearn%20fun%20facts]"
                    text={funfact?.description}
                />
            )}
        </>
    );
}
