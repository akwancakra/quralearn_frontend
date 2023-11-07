import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";

// IMAGES
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import backgroundCta from "../assets/images/quran-reading.jpg";
import imgQuran from "../assets/images/quran-landing.jpg";
import imgQuran2 from "../assets/images/quran-cta.jpg";
import imgQuran3 from "../assets/images/quran-mothernchild.jpg";
import comingSoon from "../assets/images/assets/coming_soon.png";
import yrla from "../assets/images/assets/YYSN_yrla.jpg";
import yqhi from "../assets/images/assets/YYSN_yqhi.png";
import { apiBackendUrl } from "../env";
// USER
import avaDev1 from "../assets/images/user_dev 1.jpg";
import avaDev2 from "../assets/images/user_dev 2.jpg";
import avaDev3 from "../assets/images/user_dev 3.jpg";

const validationSchema = Yup.object().shape({
    email: Yup.string()
        .email("Email harus sesuai!")
        .required("Email wajib diisi!"),
});

export default function LandingPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const formik = useFormik({
        initialValues: {
            email: "",
        },
        validationSchema,
        onSubmit: async (values) => {
            setIsLoading(true);

            try {
                await axios
                    .post(
                        `${apiBackendUrl}/api/v1/miscellaneous/waiting_list`,
                        {
                            email: values.email,
                        },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                "ngrok-skip-browser-warning": true,
                            },
                        }
                    )
                    .then(() => {
                        setMessage({
                            info: true,
                            msg: "Email berhasil didaftarkan!",
                        }); // Set status jika berhasil
                    })
                    .catch((error) => {
                        if (error.response && error.response.status === 409) {
                            setMessage({
                                info: false,
                                msg: "Email sudah terdaftar!",
                            }); // Set status jika email sudah terdaftar
                        }
                    })
                    .finally(() => {
                        setIsLoading(false);
                    });
            } catch (err) {
                console.log(err);
                setIsLoading(false);
            }
        },
    });

    const handleEmailChange = () => {
        // Hapus pesan saat email berubah
        setMessage(null);
    };

    useEffect(() => {
        document.title = "Beranda | QuraLearn";
    }, []);

    return (
        <>
            <Navbar />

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
                        <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                            Tingkatkan hafalan
                        </h1>
                        <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                            Al-Qur&apos;an sekarang
                        </h1>
                    </div>
                    <h2 className="text-gray-600 mb-3 dark:text-gray-300">
                        Penghafalan Al-Qur&apos;an semakin mudah dengan{" "}
                        <i>Speech Recognition.</i>
                    </h2>

                    <div className="flex justify-center items-center gap-2">
                        <Link
                            to="/sambung-ayat"
                            className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        >
                            Coba sekarang
                        </Link>
                        <a
                            href="https://youtu.be/Ihj06dJrUyg"
                            rel="noreferrer"
                            target="_blank"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Tonton demo
                        </a>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-20 mt-14 p-2 overflow-x-hidden">
                <div className="text-center flex flex-col items-center">
                    <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                        Tentang kami
                    </h1>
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
                        Aplikasi kami memiliki fitur speech <i>recognition</i>{" "}
                        berbasis <i>machine learning</i> untuk mengenali dan
                        mengevaluasi bacaan Al-Qur&apos;an pengguna. Fitur ini
                        sangat bermanfaat bagi para penghafal Al-Qur&apos;an.
                        Aplikasi kami juga dilengkapi dengan fitur menarik
                        seperti tebak surah, fun facts keislaman dan quotes.
                        Kami membuat aplikasi ini dengan ridho dari Allah SWT,
                        kami ingin membantu para penghafal Al-Qur&apos;an dan
                        seluruh penduduk islam di Indonesia.
                    </p>
                </div>
            </section>

            <section className="container mx-auto mb-20 p-2 max-w-4xl">
                <div className="text-center">
                    <div className="mb-4 sm:mb-10">
                        <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                            Partner kami
                        </h1>
                        <h2>
                            Kerja sama kami bangun agar membuat QuraLearn dapat
                            terus berkembang dan dikembangkan
                        </h2>
                    </div>

                    <div className="my-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="flex flex-col items-center justify-center">
                                <LazyLoadImage
                                    src={yrla}
                                    alt="Coming soon features"
                                    className="max-h-28 mb-3"
                                />
                                <Link
                                    className="text-center font-poppins font-semibold text-lg"
                                    target="_blank"
                                    to="https://rahmatanlilalamin.or.id/"
                                >
                                    Yayasan Rahmatan Lil &apos;Alamin
                                </Link>
                            </div>
                            <div className="divider my-2 sm:hidden"></div>
                            <div className="flex flex-col items-center justify-center">
                                <LazyLoadImage
                                    src={yqhi}
                                    alt="Coming soon features"
                                    className="max-h-28 mb-3"
                                />
                                <Link
                                    className="text-center font-poppins font-semibold text-lg"
                                    target="_blank"
                                    to="https://qolbuhasanah.org"
                                >
                                    Yayasan Qolbu Hasanah Indonesia
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-20 p-2 max-w-4xl">
                <div className="text-center">
                    <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                        Fitur-fitur
                    </h1>
                    <p>Berbagai kemudahan hanya dalam 1 jangakauan saja.</p>
                    <div className="grid grid-cols-2 justify-center gap-2 my-4 sm:grid-cols-3 md:grid-cols-6">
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
                                            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"
                                        />
                                    </svg>
                                </div>
                                <p className="font-semibold text-primary-green dark:text-primary-ulgreen">
                                    Membaca quran
                                </p>
                                <p className="text-sm text-primary-green dark:text-primary-ulgreen">
                                    Sebuah bacaan yang baik
                                </p>
                            </div>
                            <Link
                                className="flex items-center text-primary-green text-sm font-semibold mt-6 dark:text-primary-lgreen"
                                to="/baca-quran"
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
                        <div className="bg-primary-ulgreen p-4 rounded-md text-start border border-green-300 flex flex-col justify-between dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300 transition-all duration-150">
                            <div>
                                <div className="rounded-md bg-primary text-white w-fit p-2 mb-10">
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
                                            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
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

            <section className="container mx-auto mb-20 p-2 max-w-4xl">
                <div className="text-center">
                    <div className="mb-4 sm:mb-10">
                        <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                            Segera hadir
                        </h1>
                        <h2>
                            Kami akan segera membuat aplikasi QuraLearn berbasis
                            android & iOS
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex justify-center items-center">
                            <LazyLoadImage
                                src={comingSoon}
                                alt="Coming soon features"
                                className="max-h-72 sm:max-h-none"
                            />
                        </div>
                        <div className="text-start">
                            <div className="mb-3">
                                <h2 className="font-poppins font-semibold text-xl mb-3">
                                    Bergabung dalam Antrian Penunggu Aplikasi
                                    QuraLearn
                                </h2>
                                <p>
                                    Jangan lewatkan kesempatan untuk bergabung
                                    dengan antrian penunggu kami. Dapatkan akses
                                    eksklusif ke Aplikasi QuraLearn segera
                                    setelah diluncurkan.
                                </p>
                            </div>
                            <form onSubmit={formik.handleSubmit}>
                                {message && !message?.info ? (
                                    <div
                                        className="px-4 py-3 w-full max-w-lg mb-3 mt-5 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-0 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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
                                        {message?.msg}
                                    </div>
                                ) : (
                                    message &&
                                    message?.info && (
                                        <div
                                            className="px-4 py-3 w-full max-w-lg mb-3 mt-5 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-opacity-0 dark:text-green-300 ring-1 ring-green-400 flex items-center gap-1"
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
                                                    d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                                                />
                                            </svg>

                                            {message?.msg}
                                        </div>
                                    )
                                )}

                                <div className="flex items-end gap-2">
                                    <div className="form-control w-full">
                                        <label className="label px-0">
                                            <span className="label-text">
                                                Alamat Email
                                            </span>
                                        </label>
                                        <input
                                            required
                                            type="email"
                                            name="email" // Atur name sesuai dengan nama properti di initialValues
                                            placeholder="contoh@mail.com"
                                            value={formik.values.email}
                                            onChange={(e) => {
                                                handleEmailChange(); // Panggil fungsi handleEmailChange saat email berubah
                                                formik.handleChange(e); // Handle perubahan pada formik
                                            }}
                                            onBlur={formik.handleBlur}
                                            className="input input-bordered w-full"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className={`btn ${
                                            isLoading
                                                ? "btn-accent"
                                                : "btn-primary"
                                        }`}
                                        disabled={isLoading}
                                    >
                                        Kirim
                                    </button>
                                </div>
                                {formik.touched.email &&
                                    formik.errors.email && (
                                        <div className="text-sm text-error mt-2">
                                            {formik.errors.email}
                                        </div>
                                    )}
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-20 p-2 max-w-4xl">
                <div className="grid grid-cols-1 sm:grid-cols-2">
                    <div className="text-center mb-10 sm:text-start sm:mb-0">
                        <h1 className="font-poppins font-semibold text-2xl md:text-4xl">
                            Temui tim kami
                        </h1>
                        <h2>
                            Tim kami yang berdedikasi dan berpengalaman siap
                            memberikan yang terbaik untuk Anda di QuraLearn.
                        </h2>
                        <br />
                        <h2>
                            Kami berkomitmen untuk menyediakan pengalaman
                            pembelajaran yang unik dan bermanfaat, dan kami
                            terus bekerja untuk meningkatkan layanan kami.
                        </h2>
                    </div>

                    <div>
                        <div className="p-3 mb-3 flex gap-3">
                            <LazyLoadImage
                                src={avaDev2}
                                alt="profile image"
                                className="rounded-full object-cover h-24 sm:h-28"
                            />
                            <div className="flex flex-col justify-between">
                                <div>
                                    <p className="font-semibold font-poppins text-lg">
                                        Akbar Wira Nugraha
                                    </p>
                                    <p>Website support</p>
                                    <p className="text-sm dark:text-gray-400 sm:mt-2">
                                        Stay Hallal
                                    </p>
                                </div>
                                <ul className="flex space-x-2 sm:mt-0">
                                    <li>
                                        <Link
                                            to="https://instagram.com/akbarwirann"
                                            target="_blank"
                                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="currentColor"
                                                className="w-4 h-4 bi bi-instagram"
                                                viewBox="0 0 16 16"
                                            >
                                                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
                                            </svg>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="divider my-0"></div>
                        <div className="p-3 mb-3 flex gap-3">
                            <LazyLoadImage
                                src={avaDev1}
                                alt="profile image"
                                className="rounded-full object-cover h-24 sm:h-28"
                            />
                            <div className="flex flex-col justify-between">
                                <div>
                                    <p className="font-semibold font-poppins text-lg">
                                        Akwan Cakra
                                    </p>
                                    <p>Front-end developer</p>
                                    <p className="text-sm dark:text-gray-400 sm:mt-2">
                                        Keep focus.
                                    </p>
                                </div>
                                <ul className="flex space-x-2 sm:mt-0">
                                    <li>
                                        <Link
                                            to="https://twitter.com/wanarkc"
                                            target="_blank"
                                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                            </svg>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://github.com/akwancakra"
                                            target="_blank"
                                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="divider my-0"></div>
                        <div className="p-3 mb-3 flex gap-3">
                            <LazyLoadImage
                                src={avaDev3}
                                alt="profile image"
                                className="rounded-full object-cover h-24 sm:h-28"
                            />
                            <div className="flex flex-col justify-between">
                                <div>
                                    <p className="font-semibold font-poppins text-lg">
                                        Krisna Santosa
                                    </p>
                                    <p>Back-end developer</p>
                                    <p className="text-sm dark:text-gray-400 sm:mt-2">
                                        Thinker and Problems Solver
                                    </p>
                                </div>
                                <ul className="flex space-x-2 sm:mt-0">
                                    <li>
                                        <Link
                                            to="https://facebook.com/krisna.santosa.7"
                                            target="_blank"
                                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="currentColor"
                                                className="w-6 h-6 bi bi-facebook"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                                            </svg>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://instagram.com/krisna.santosa_15"
                                            target="_blank"
                                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="currentColor"
                                                className="w-6 h-6 bi bi-instagram"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
                                            </svg>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="https://github.com/KrisnaSantosa15"
                                            target="_blank"
                                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="currentColor"
                                                className="w-6 h-6 bi bi-github"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                                            </svg>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-20 p-2 sm:p-0">
                <div>
                    <h1 className="text-center font-poppins font-semibold mb-10 text-2xl md:text-4xl">
                        Hal yang sering ditanyakan
                    </h1>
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
                                    Ya, QuraLearn dapat digunakan seluruhnya
                                    secara gratis.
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
