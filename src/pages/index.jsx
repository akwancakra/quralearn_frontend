import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
// import { useReactiveVar } from "@apollo/client";

// IMAGES
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import backgroundCta from "../assets/images/quran-reading.jpg";
import imgQuran from "../assets/images/quran-landing.jpg";
import imgQuran2 from "../assets/images/quran-cta.jpg";
import imgQuran3 from "../assets/images/quran-mothernchild.jpg";
// import { themeVar } from "../assets/js/themeState";

export default function LandingPage() {
    // const themes = useReactiveVar(themeVar);

    useEffect(() => {
        document.title = "Beranda | QuraLearn";
    }, []);

    // const handleTheme = () => {
    //     let selectedTheme;
    //     if (themes == "light") {
    //         selectedTheme = "dark";
    //     } else {
    //         selectedTheme = "light";
    //     }

    //     localStorage.setItem("theme", selectedTheme);
    //     themeVar(selectedTheme);
    // };

    return (
        <>
            <Navbar />

            {/* 
            <div className="fixed z-10 bottom-5 right-5">
                <button
                    className="btn btn-primary p-3 h-fit min-h-fit rounded-full text-sm"
                    onClick={() => handleTheme()}
                >
                    {themes == "light" ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5 "
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                            />
                        </svg>
                    )}
                </button>
            </div> */}

            <section className="relative h-screen max-h-[600px]">
                <div className="flex justify-center absolute inset-0 -z-10">
                    <LazyLoadImage
                        alt="Reading al-qur'an"
                        className="h-full w-full max-w-[2000px] object-cover"
                        src={backgroundCta}
                    />
                </div>
                <div className="text-center absolute inset-0 flex flex-col justify-end items-center bg-gradient-to-t from-base-100 to-transparent">
                    <div className="mb-2">
                        <p className="font-poppins font-semibold text-2xl md:text-4xl">
                            Mulai menghafal
                        </p>
                        <p className="font-poppins font-semibold text-2xl md:text-4xl">
                            Al-Qur&apos;an sekarang
                        </p>
                    </div>
                    <p className="text-gray-600 mb-3 dark:text-gray-300">
                        Dengan menghafal menggunakan aplikasi ini mempermudah
                        anda dalam penghafalan Al-Qur&apos;an
                    </p>
                    <div className="flex justify-center items-center gap-2">
                        <Link
                            to="/sambung-ayat"
                            className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        >
                            Coba sekarang
                        </Link>
                        <a
                            href="https://www.youtube.com/watch?v=iyWlz7BOBlE"
                            rel="noreferrer"
                            target="_blank"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Lihat demo
                        </a>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-20 mt-14 p-2 overflow-x-hidden sm:p-0">
                <div className="text-center flex flex-col items-center">
                    <p className="font-poppins font-semibold text-2xl md:text-4xl">
                        Tentang kami
                    </p>
                    <div className="flex justify-center items-center my-5 relative">
                        <LazyLoadImage
                            src={imgQuran}
                            alt="Reading quran with child"
                            className="w-[500px] h-[300px] object-cover rounded-lg"
                        />
                        <LazyLoadImage
                            src={imgQuran2}
                            alt="Reading quran with child"
                            className="w-[235px] h-[150px] object-cover rounded-full absolute top-2.5 -right-1/4 z-10 hidden sm:block"
                        />
                        <LazyLoadImage
                            src={imgQuran3}
                            alt="Reading quran with child"
                            className="w-[235px] h-[150px] object-cover rounded-lg absolute bottom-2.5 -left-1/4 z-10 hidden sm:block"
                        />
                    </div>
                    <p className="max-w-2xl">
                        Kami membuat aplikasi ini semata-mata karena rido dari
                        Allah SWT, kami bertujuan untuk mempermudah para
                        penghafal Al-Qur&apos;an dalam menghafal dan mengulang
                        hafalan mereka. Dengan dilengkapi fitur tambahahan
                        seperti tebak surah, fun facts keislaman dan quote of
                        the day, ini akan menjadikan aplikasi kami beda dari
                        yang lain dan agar pengguna tidak bosan dengan aplikasi
                        kami.
                    </p>
                </div>
            </section>

            <section className="container mx-auto mb-20 p-2 sm:p-0">
                <div className="text-center">
                    <p className="font-poppins font-semibold text-2xl md:text-4xl">
                        Fitur-fitur
                    </p>
                    <p>Berbagai kemudahan hanya dalam 1 jangakauan saja.</p>
                    <div className="grid grid-cols-2 justify-center gap-2 my-4 sm:grid-cols-5">
                        <div className="p-4 rounded-md text-start bg-primary-ulgreen border border-green-300 flex flex-col justify-between dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300 transition-all duration-150">
                            <div>
                                <div className="rounded-md bg-primary text-white w-fit p-2 mb-10">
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
                                            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                        />
                                    </svg>
                                </div>
                                <p className="font-semibold text-primary-green dark:text-primary-ulgreen">
                                    Sambung ayat
                                </p>
                                <p className="text-sm text-primary-green dark:text-primary-ulgreen">
                                    Tingkatkan hafalan anda
                                </p>
                            </div>
                            <Link
                                className="flex items-center text-primary-green text-sm font-semibold mt-6 dark:text-primary-lgreen"
                                to="/sambung-ayat"
                            >
                                <p>Coba sekarang</p>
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
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                        <div className="bg-primary-ulgreen p-4 rounded-md text-start border border-green-300 flex flex-col justify-between dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300 transition-all duration-150">
                            <div>
                                <div className="rounded-md bg-primary text-white w-fit p-2 mb-10">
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
                                            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                                        />
                                    </svg>
                                </div>
                                <p className="font-semibold text-primary-green dark:text-primary-ulgreen">
                                    Menghafal quran
                                </p>
                                <p className="text-sm text-primary-green dark:text-primary-ulgreen">
                                    Menghafal dengan mandiri
                                </p>
                            </div>
                            <Link
                                className="flex items-center text-primary-green text-sm font-semibold mt-6 dark:text-primary-lgreen"
                                to="/menghafal-quran"
                            >
                                <p>Coba sekarang</p>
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
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                        <div className="bg-primary-ulgreen p-4 rounded-md text-start border border-green-300 flex flex-col justify-between dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300 transition-all duration-150">
                            <div>
                                <div className="rounded-md bg-primary text-white w-fit p-2 mb-10">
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
                                            d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                                        />
                                    </svg>
                                </div>
                                <p className="font-semibold text-primary-green dark:text-primary-ulgreen">
                                    Tebak surah
                                </p>
                                <p className="text-sm text-primary-green dark:text-primary-ulgreen">
                                    Keseruan menebak surah
                                </p>
                            </div>
                            <Link
                                className="flex items-center text-primary-green text-sm font-semibold mt-6 dark:text-primary-lgreen"
                                to="/tebak-surah"
                            >
                                <p>Coba sekarang</p>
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
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                        <div className="bg-primary-ulgreen p-4 rounded-md text-start border border-green-300 flex flex-col justify-between dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300 transition-all duration-150">
                            <div>
                                <div className="rounded-md bg-primary text-white w-fit p-2 mb-10">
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
                                            d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                                        />
                                    </svg>
                                </div>
                                <p className="font-semibold text-primary-green dark:text-primary-ulgreen">
                                    Fun Facts keislaman
                                </p>
                                <p className="text-sm text-primary-green dark:text-primary-ulgreen">
                                    Meningkatkan wawasan islam
                                </p>
                            </div>
                            <Link
                                className="flex items-center text-primary-green text-sm font-semibold mt-6 dark:text-primary-lgreen"
                                to="/fun-facts"
                            >
                                <p>Coba sekarang</p>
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
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                        <div className="bg-primary-ulgreen p-4 rounded-md text-start border border-green-300 flex flex-col justify-between dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300 transition-all duration-150 col-span-2 sm:col-auto">
                            <div>
                                <div className="rounded-md bg-primary text-white w-fit p-2 mb-10">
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
                                            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"
                                        />
                                    </svg>
                                </div>
                                <p className="font-semibold text-primary-green dark:text-primary-ulgreen">
                                    Quotes of the day
                                </p>
                                <p className="text-sm text-primary-green dark:text-primary-ulgreen">
                                    Kata-kata penuhi harimu
                                </p>
                            </div>
                            <Link
                                className="flex items-center text-primary-green text-sm font-semibold mt-6 dark:text-primary-lgreen"
                                to="/qotd"
                            >
                                <p>Coba sekarang</p>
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
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-20 p-2 sm:p-0">
                <div>
                    <p className="text-center font-poppins font-semibold mb-10 text-2xl md:text-4xl">
                        Hal yang sering ditanyakan
                    </p>
                    <div className="max-w-lg mx-auto">
                        <div className="collapse collapse-arrow">
                            <input
                                type="radio"
                                name="my-accordion-2"
                                defaultChecked="checked"
                            />
                            <div className="collapse-title font-semibold">
                                Apa itu QuraLearn?
                            </div>
                            <div className="collapse-content !pb-1">
                                <p>
                                    QuraLearn adalah sebuah aplikasi yang
                                    dirancang khusus untuk membantu pengguna
                                    dalam memahami, mempelajari, dan menghafal
                                    Al-Qur&apos;an. Aplikasi ini menyediakan
                                    berbagai fitur seperti pembelajaran ayat,
                                    juz, serta latihan untuk membantu Anda dalam
                                    mengembangkan pemahaman Al-Qur&apos;an.
                                </p>
                            </div>
                            <div className="divider my-0" />
                        </div>
                        <div className="collapse collapse-arrow">
                            <input type="radio" name="my-accordion-2" />
                            <div className="collapse-title font-semibold">
                                Apakah QuraLearn tersedia secara gratis?
                            </div>
                            <div className="collapse-content !pb-1">
                                <p>
                                    Ya, QuraLearn dapat diunduh dan digunakan
                                    secara gratis. Kami menyediakan pilihan
                                    berlangganan premium dengan fitur tambahan,
                                    tetapi versi dasarnya dapat digunakan tanpa
                                    biaya.
                                </p>
                            </div>
                            <div className="divider my-0" />
                        </div>
                        <div className="collapse collapse-arrow">
                            <input type="radio" name="my-accordion-2" />
                            <div className="collapse-title font-semibold">
                                Bagaimana saya dapat menggunakan QuraLearn?
                            </div>
                            <div className="collapse-content !pb-1">
                                <p>
                                    Anda dapat langsung mengakses website
                                    QuraLearn untuk menggunakan aplikasi ini,
                                    dan Anda akan dapat menjelajahi fitur-fitur
                                    yang tersedia. Selamat menghafal!
                                </p>
                            </div>
                            <div className="divider my-0" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
