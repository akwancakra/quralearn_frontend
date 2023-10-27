import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { extractColors } from "extract-colors";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
// import axios from "axios";

// LOCAL COMPS
import ShareModal from "../../components/modals/ShareModal";
import Navbar from "../../components/Navbar";

// ASSETS
import { apiBackendUrl } from "../../env";
import memphisCircle from "../../assets/images/assets/eclipse.png";
import react1 from "../../assets/images/assets/react (1).png";
import react2 from "../../assets/images/assets/react (2).png";
import react3 from "../../assets/images/assets/react (3).png";
import react4 from "../../assets/images/assets/react (4).png";
import CustomOverlay from "../../components/CustomOverlay";
import QotdCardDetail from "../../components/cards/QotdCardDetail";
import ImageAnimated from "../../components/ImageAnimated";
import axios from "axios";
import { LazyLoadImage } from "react-lazy-load-image-component";
// import axios from "axios";
// import axios from "axios";
// import { apiBackendUrl } from "../../env";

export default function Card() {
    const [isProcess, setIsProcess] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [textColor, setTextColor] = useState("#0E1111");
    // const [bgColor, setBgColor] = useState("#FFFFFF");
    const [bgColorTransparent, setBgColorTransparent] = useState(
        "rgba(255, 255, 255, 0.6)"
    );
    const [imgUrl, setImgUrl] = useState(null);
    const [quote, setQuote] = useState([]);
    const [quoteOld, setQuoteOld] = useState(null);
    const [message, setMessage] = useState(null);

    const location = useLocation();
    const receivedData = location.state;

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const blobToDataURL = (blob) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    // async function fetchAndExtractColors() {
    //     // const options = {
    //     //     pixels: 64000,
    //     //     distance: 0.5,
    //     //     colorValidator: (red, green, blue, alpha = 255) => alpha > 250,
    //     //     saturationDistance: 0.2,
    //     //     lightnessDistance: 0.2,
    //     //     hueDistance: 0.083333333,
    //     // };

    //     try {
    //         // Ambil gambar dari URL
    //         const response = await axios.get(
    //             `${apiBackendUrl}${quote?.image}`,
    //             {
    //                 responseType: "blob",
    //                 headers: {
    //                     "Content-Type": "application/json",
    //                     "ngrok-skip-browser-warning": true,
    //                 },
    //             }
    //         );
    //         console.log(response);
    //         const blob = response.data;

    //         // Konversi blob ke data URL
    //         const dataUrl = await blobToDataURL(blob);
    //         setImgUrl(dataUrl);

    //         // // Gunakan data URL untuk ekstraksi warna
    //         // const colors = await extractColors(dataUrl, options);

    //         // // Manipulasi warna seperti yang Anda butuhkan
    //         // const rgbaColor = `rgba(${colors[0].red}, ${colors[0].green}, ${colors[0].blue}, 0.7)`;
    //         // setBgColorTransparent(rgbaColor);
    //         // setBgColor(colors[0]?.hex);
    //         setMessage(null);

    //         // return colors[0]?.hex;
    //     } catch (error) {
    //         console.error("Terjadi kesalahan:", error);
    //         setMessage(error?.response?.data?.detail || error.message);
    //     }
    // }

    async function fetchImage(image) {
        try {
            // Ambil gambar dari URL
            const response = await axios.get(image, {
                responseType: "blob",
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": true,
                },
            });
            const blob = response.data;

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

        const backgroundImage = new Image();
        backgroundImage.src = imgUrl;

        backgroundImage.onload = async () => {
            const width = backgroundImage.width;
            const height = backgroundImage.height;

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext("2d");

            context.drawImage(backgroundImage, 0, 0, width, height);

            context.font = 'bold 40px "Poppins", sans-serif';
            context.textAlign = "center";
            context.textBaseline = "middle"; // Posisi vertikal di tengah

            // Setel properti latar belakang teks
            context.fillStyle = bgColorTransparent; // Warna latar belakang
            context.fillRect(0, 0, width, height); // Isi latar belakang

            context.fillStyle = textColor;

            const text = quote?.description
                ? quote?.description
                : "Tidak ada deskripsi"; // Teks yang akan ditampilkan
            const x = width / 2; // Posisi horizontal di tengah
            const y = height / 2; // Posisi vertikal di tengah

            // Membuat fungsi untuk memotong teks yang melebihi lebar canvas
            const fitTextToCanvas = (text) => {
                let maxWidth = width - 40; // Margin kiri dan kanan
                let lines = [];
                let line = "";
                const words = text.split(" ");

                for (let i = 0; i < words.length; i++) {
                    let testLine = line + words[i] + " ";
                    let metrics = context.measureText(testLine);
                    let testWidth = metrics.width;

                    if (testWidth > maxWidth && i > 0) {
                        lines.push(line);
                        line = words[i] + " ";
                    } else {
                        line = testLine;
                    }
                }
                lines.push(line);

                return lines;
            };

            // Memotong teks jika melebihi lebar canvas
            const lines = fitTextToCanvas(text);

            // Menampilkan teks di canvas
            for (let i = 0; i < lines.length; i++) {
                context.fillText(lines[i], x, y - (lines.length / 2 - i) * 60); // Posisi vertikal di tengah dengan pergeseran berdasarkan jumlah baris
            }

            // Mengonversi canvas menjadi gambar
            const dataURL = canvas.toDataURL("image/png");

            // Mengubah data URL menjadi blob
            // const blob = await (await fetch(dataURL)).blob();

            // // Mengubah blob menjadi data URL lagi
            // const finalDataUrl = await blobToDataURL(blob);

            // Buat elemen tautan unduhan yang disembunyikan
            const downloadLink = document.createElement("a");
            downloadLink.href = dataURL;
            downloadLink.download = quote?.title + ".png";
            downloadLink.style.display = "none";

            // Menambahkan elemen tautan ke body
            document.body.appendChild(downloadLink);

            // Klik tautan unduhan untuk memulai unduhan otomatis
            downloadLink.click();

            // Hapus elemen tautan setelah selesai
            document.body.removeChild(downloadLink);

            setIsProcess(false);
        };
    };

    const getNextQuote = () => {
        setIsLoading(true);
        setQuoteOld(quote?.image);
        const quotes = receivedData.quotes;
        const currentIndex = quotes.findIndex((qt) => qt.id === quote.id);
        const nextIndex =
            currentIndex === -1 || currentIndex === quotes.length - 1
                ? 0
                : currentIndex + 1;

        // Mengambil kutipan selanjutnya berdasarkan indeks
        const nextQuote = quotes[nextIndex];
        setQuote(nextQuote);
        setIsLoading(false);
    };

    // const getDetilQuote = async () => {
    //     setIsLoading(true);

    //     await axios
    //         .get(
    //             `${apiBackendUrl}/api/v1/inspiration/quote/${receivedData?.id}`,
    //             {
    //                 headers: {
    //                     "Content-Type": "application/json",
    //                 },
    //             }
    //         )
    //         .then((res) => {
    //             setQuote(res?.data?.data);
    //             setIsLoading(false);
    //         })
    //         .catch((err) => {
    //             console.error("Terjadi kesalahan:", err);
    //             setMessage(err?.response?.data?.detail || err.message);
    //             setIsLoading(false);
    //         });

    //     // Sekarang Anda dapat mengakses quotes yang baru di dalam quotes.
    //     if (quote) {
    //         console.log(quote);
    //     }
    // };

    useEffect(() => {
        setIsLoading(true);
        if (receivedData?.quote) {
            setQuote(receivedData.quote);
        } else {
            const getQuote = JSON.parse(localStorage.getItem("quote"));
            setQuote(getQuote);
        }
        setIsLoading(false);
        // async function fetchData() {
        //     try {
        //         await getDetilQuote();
        //     } catch (err) {
        //         console.log(err);
        //     }
        // }

        // fetchData();
    }, [receivedData]);

    useEffect(() => {
        setIsLoading(true);

        console.log("Dijalankan", quote?.image);

        async function fetchData() {
            hideModal();
            if (
                (quoteOld && quoteOld?.image != quote?.image) ||
                (quote?.image && !imgUrl)
            ) {
                await fetchImage(apiBackendUrl + quote?.image);
            }
            setIsLoading(false);
        }

        if (quote?.image) {
            fetchData();
        } else {
            setIsProcess(false);
        }
    }, [quote]);

    useEffect(() => {
        const options = {
            pixels: 64000,
            distance: 0.5,
            colorValidator: (red, green, blue, alpha = 255) => alpha > 250,
            saturationDistance: 0.2,
            lightnessDistance: 0.2,
            hueDistance: 0.083333333,
        };

        async function fetchData() {
            if (imgUrl) {
                // Gunakan data URL untuk ekstraksi warna
                const colors = await extractColors(imgUrl, options);

                // Manipulasi warna seperti yang Anda butuhkan
                const rgbaColor = `rgba(${colors[0].red}, ${colors[0].green}, ${colors[0].blue}, 0.7)`;
                setBgColorTransparent(rgbaColor);
                // setBgColor(colors[0]?.hex);

                if (colors[0]?.hex) {
                    const calculateBrightness = () => {
                        const hex = colors[0]?.hex.replace("#", "");
                        const r = parseInt(hex.substring(0, 2), 16);
                        const g = parseInt(hex.substring(2, 4), 16);
                        const b = parseInt(hex.substring(4, 6), 16);
                        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
                        return brightness;
                    };

                    const isDarkBackground = calculateBrightness() < 128;
                    const textColor = isDarkBackground ? "#FFFFFF" : "#0E1111 ";
                    setTextColor(textColor);
                }
            }

            setIsLoading(false);
        }

        fetchData();
    }, [imgUrl]);

    return (
        <>
            <div className="bg-primary-dgreen min-h-screen z-0 overflow-hidden relative">
                <CustomOverlay visible={isProcess} />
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
                        <Link
                            to="/qotd"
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
                            {quote?.title ? quote?.title : "Title"}
                        </p>
                        <div />
                    </div>
                    <div className="flex flex-col justify-center items-center gap-y-3">
                        {message ? (
                            <>
                                <div
                                    className="px-4 py-3 w-full max-w-lg mb-3 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-30 dark:bg-yellow-600 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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

                                <div className="min-h-[500px] max-h-[550px] sm:min-w-[300px] max-w-[400px] backdrop-blur-md flex justify-center items-center rounded-2xl overflow-hidden">
                                    <LazyLoadImage
                                        src={
                                            !imgUrl &&
                                            apiBackendUrl + quote?.image
                                        }
                                        alt="Image quote"
                                        className="mb-3"
                                    />
                                </div>
                                <p className="max-w-3xl text-center text-white font-poppins text-lg">
                                    {quote?.description}
                                </p>
                            </>
                        ) : isLoading ? (
                            <Skeleton className="w-80 min-h-[500px] max-h-[550px] sm:min-w-[300px] max-w-[400px] backdrop-blur-md flex justify-center items-center rounded-2xl overflow-hidden" />
                        ) : (
                            <div
                                className="min-h-[500px] max-h-[550px] sm:min-w-[300px] max-w-[400px] backdrop-blur-md flex justify-center items-center rounded-2xl overflow-hidden"
                                style={{
                                    backgroundColor: bgColorTransparent,
                                }}
                            >
                                <QotdCardDetail
                                    {...{
                                        quote,
                                        textColor,
                                        bgColorTransparent,
                                        imgUrl,
                                    }}
                                />
                            </div>
                        )}

                        <div className="mb-3">
                            <p className="text-white text-center font-semibold font-poppins text-xl mb-2">
                                Reaksi
                            </p>
                            <div className="flex gap-3">
                                <ImageAnimated
                                    {...{
                                        image: react1,
                                    }}
                                />
                                <ImageAnimated
                                    {...{
                                        image: react2,
                                    }}
                                />
                                <ImageAnimated
                                    {...{
                                        image: react3,
                                    }}
                                />
                                <ImageAnimated
                                    {...{
                                        image: react4,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between gap-2 pb-5 text-white">
                        <div className="flex justify-center items-center gap-2">
                            <p className="font-semibold">Bagikan</p>
                            <button
                                className={`btn ${
                                    isLoading
                                        ? "btn-accent cursor-not-allowed"
                                        : "bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                } py-2 px-2 text-sm h-fit min-h-fit me-2`}
                                disabled={isLoading}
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
                        <button
                            className={`btn${
                                isLoading || isProcess
                                    ? " btn-accent disabled cursor-not-allowed"
                                    : " btn-primary"
                            } py-2 px-3 h-fit min-h-fit text-sm`}
                            disabled={isLoading || isProcess}
                            onClick={getNextQuote}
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
                    title="[📖Quralearn%20quote]"
                    text={quote?.description}
                    disable={imgUrl ? false : true}
                />
            )}
        </>
    );
}

// extractColors(apiBackendUrl + quote?.image, options)
//     .then((res) => {
//         const rgbaColor = `rgba(${res[0].red}, ${res[0].green}, ${res[0].blue}, 0.5)`;
//         setBgColorTransparent(rgbaColor);
//         setBgColor(res[0].hex);
//         // console.log(res, rgbaColor);
//     })
//     .catch(console.error);
