import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// LOCAL FILES AND ASSETS
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import backgroundCta from "../../assets/images/quote_bg.png";
import { apiBackendUrl } from "../../env";
import QotdCard from "../../components/cards/QotdCard";
// import CustomOverlay from "../../components/CustomOverlay";

export default function Qotd() {
    const [, setIsProcess] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const [quotes, setQuotes] = useState([]);
    const [remainingQuotesToFetch, setRemainingQuotesToFetch] = useState(0);

    const navigate = useNavigate();

    const truncateText = (text, maxLength = 20) => {
        if (text?.length > maxLength) {
            return text.substring(0, maxLength - 3) + "...";
        } else {
            return text;
        }
    };

    const getQuotes = async (countQuotes = 8) => {
        setRemainingQuotesToFetch(remainingQuotesToFetch + countQuotes);
        setIsProcess(true);

        try {
            const response = await axios.get(
                `${apiBackendUrl}/api/v1/inspiration/quotes/${countQuotes}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "ngrok-skip-browser-warning": true,
                    },
                }
            );

            if (response.status === 200) {
                const newQuotes = response.data?.data || [];
                setQuotes((prevQuotes) => [...prevQuotes, ...newQuotes]);
                setMessage(null);
                setIsProcess(false);
            } else {
                console.error(
                    `Terjadi kesalahan quotes - Status respons: ${response.status}`
                );
                setMessage("Terjadi kesalahan saat mengambil kutipan.");
                setIsProcess(false);
            }
        } catch (err) {
            console.error("Terjadi kesalahan quotes:", err);
            setMessage(err?.response?.data?.detail || err.message);
            setIsProcess(false);
        }

        // Sekarang Anda dapat mengakses quotes yang baru di dalam quotes.
        // if (quotes) {
        //     console.log(quotes);
        // }
    };

    const detailQuoteHandler = (quote) => {
        const scrollPosition = window.pageYOffset;

        localStorage.setItem("quote", JSON.stringify(quote));
        navigate("/qotd/detil", { state: { scrollPosition, quotes, quote } });
    };

    useEffect(() => {
        document.title = "Quotes of the day | QuraLearn";

        async function fetchData() {
            await getQuotes();
            setIsLoading(false);
        }

        if (quotes.length < 1) {
            fetchData();
        }
    }, []);

    // const handleScrollPosition = () => {
    //     const scrollPosition = sessionStorage.getItem("scrollPosition");
    //     if (scrollPosition) {
    //         window.scrollTo(0, parseInt(scrollPosition));
    //         sessionStorage.removeItem("scrollPosition");
    //     }
    // };

    return (
        <>
            {/* <CustomOverlay visible={isLoading || isProcess} /> */}
            <Navbar />

            <section className="relative h-screen max-h-[600px]">
                <div className="flex justify-center absolute inset-0 -z-10">
                    <LazyLoadImage
                        src={backgroundCta}
                        alt="Al-qur'an background"
                        className="h-full w-full max-w-[2000px] object-cover"
                    />
                </div>
                <div className="text-center absolute inset-0 flex flex-col justify-end items-center bg-gradient-to-t from-gray-800 to-transparent">
                    <div className="mb-6">
                        <p className="text-white font-poppins font-semibold text-2xl md:text-4xl">
                            Quote Of The Day
                        </p>
                        <p className="text-gray-300 mb-3">
                            Temukan banyak kata-kata motivasi serta mengugah
                            dalam di keseharianmu.
                        </p>
                        <Link
                            to="/qotd/create"
                            className="btn btn-primary text-white py-2 px-3 mb-5 text-sm w-fit h-fit min-h-fit sm:mb-0"
                        >
                            Buat punyamu
                        </Link>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-5 mt-10 p-2 max-w-4xl">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Quotes untukmu
                    </p>
                </div>
                <div className="mb-5">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="font-poppins font-semibold p-2 w-10 h-10 flex justify-center items-center bg-primary text-white rounded-md">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-6 h-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
                                />
                            </svg>
                        </div>
                        <p className="font-semibold font-poppins text-lg">
                            Latest
                        </p>
                    </div>

                    {message ? (
                        <div
                            className="px-4 py-3 w-full mb-5 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-30 dark:bg-yellow-600 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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
                    ) : (
                        <div className="grid grid-cols-2 gap-2 relative sm:grid-cols-4">
                            {isLoading ? (
                                <>
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                    <Skeleton className="relative rounded-lg h-80 overflow-hidden sm:h-96" />
                                </>
                            ) : (
                                quotes?.length >= 1 &&
                                quotes.map((quote, key) => (
                                    <QotdCard
                                        key={key}
                                        {...{
                                            quote,
                                            detailQuoteHandler,
                                            truncateText,
                                        }}
                                    />
                                ))
                            )}
                        </div>
                    )}
                    <div className="flex justify-center my-3">
                        {!message && remainingQuotesToFetch < 40 && (
                            <button
                                className={`btn${
                                    isLoading
                                        ? " btn-accent disabled cursor-not-allowed"
                                        : " btn-primary"
                                } py-2 px-3 h-fit min-h-fit text-sm`}
                                disabled={isLoading}
                                onClick={async () => await getQuotes(4)}
                            >
                                Muat lebih
                            </button>
                        )}
                    </div>
                    {/* <img src="" alt="Gambar quotes" /> */}
                </div>
                {/* <div>
                    <div className="flex justify-between items-center gap-2 mb-3">
                        <div className="flex items-center gap-2">
                            <div className="font-poppins font-semibold p-2 w-10 h-10 flex justify-center items-center bg-primary text-white rounded-md">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-6 h-6"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                                    />
                                </svg>
                            </div>
                            <p className="font-semibold font-poppins text-lg">
                                Semua
                            </p>
                        </div>
                        <input
                            type="text"
                            placeholder="Cari quotes"
                            className="input input-bordered w-full py-2 px-3 text-sm h-fit sm:max-w-[250px] bg-base-100"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2 relative sm:grid-cols-4">
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                        <div className="relative rounded-lg bg-red-300 h-80 overflow-hidden sm:h-96">
                            <img
                                src={imgPreview}
                                alt="Quote image"
                                draggable="false"
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                                <p className="p-3 font-poppins font-semibold text-white">
                                    Allah mencukupkan
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center my-3">
                        <button className="btn btn-primary text-white py-2 px-3 mb-5 text-sm w-fit h-fit min-h-fit sm:mb-0">
                            Muat lebih
                        </button>
                    </div>
                </div> */}
            </section>

            <Footer />
        </>
    );
}
