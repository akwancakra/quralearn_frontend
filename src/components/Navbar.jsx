import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { useReactiveVar } from "@apollo/client";
import axios from "axios";

// LOCAL COMPS
import { themeVar } from "../assets/js/themeState";
import { checkAuthVar } from "../assets/js/authState";
import { apiBackendUrl } from "../env";
import ImgDefault from "../assets/images/user.webp";
import CustomOverlay from "./CustomOverlay";

export default function Navbar({ classAdds = "" }) {
    const [authData, setAuthData] = useState(null);
    const [show, setShow] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const themes = useReactiveVar(themeVar);
    const checkAuthenticate = useReactiveVar(checkAuthVar);

    const handleTheme = () => {
        let selectedTheme;
        if (themes == "light") {
            selectedTheme = "dark";
        } else {
            selectedTheme = "light";
        }

        localStorage.setItem("theme", selectedTheme);
        themeVar(selectedTheme);
    };

    const handleLogout = async () => {
        setIsLoading(true);

        console.log(authData);
        const apiUrl = `${apiBackendUrl}/api/v1/auth/logout`;
        await axios
            .post(
                apiUrl,
                { refresh_token: authData?.refresh_token },
                {
                    headers: {
                        "Content-Type": "application/json",
                        "ngrok-skip-browser-warning": true,
                    },
                }
            )
            .then(() => {
                localStorage.removeItem("usrdat");
                checkAuthVar([]);
                setAuthData(null);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error("Terjadi kesalahan:", err);
                // setMessage(err?.response?.data?.detail || err.message);
                setIsLoading(false);
            });
    };

    useEffect(() => {
        if (checkAuthenticate) {
            setAuthData(checkAuthenticate);
        }
    }, [checkAuthenticate]);

    return (
        <>
            <CustomOverlay visible={isLoading} />
            <nav
                className={`${classAdds + " "}bg-base${
                    show && " sticky top-0 bg-base-100 z-50"
                }`}
            >
                <div className="container mx-auto px-2 sm:px-6 lg:px-8">
                    <div className="relative flex h-16 items-center justify-between">
                        <div className="inset-y-0 left-0 flex items-center sm:hidden">
                            {/* Mobile menu button*/}
                            <button
                                type="button"
                                className="relative inline-flex items-center justify-center rounded-md p-2  text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                                aria-controls="mobile-menu"
                                aria-expanded="false"
                                onClick={() => setShow(!show)}
                                id="hamburger-menu"
                            >
                                <span className="absolute -inset-0.5" />
                                <span className="sr-only">Open main menu</span>
                                {/*
                                Icon when menu is closed.
                        
                                    Menu open: "hidden", Menu closed: "block"
                                */}

                                <svg
                                    className={`${
                                        !show ? "block" : "hidden"
                                    } h-6 w-6`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                                    />
                                </svg>
                                {/*
                                Icon when menu is open.
                        
                                    Menu open: "block", Menu closed: "hidden"
                                */}
                                <svg
                                    className={`${
                                        show ? "block" : "hidden"
                                    } h-6 w-6`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                        <div className="flex flex-1 items-center ms-2 sm:ms-0 sm:items-stretch sm:justify-start">
                            <div className="flex flex-shrink-0 items-center">
                                <Link
                                    className="font-poppins font-semibold"
                                    to="/"
                                >
                                    QuraLearn
                                </Link>
                            </div>
                            <div className="hidden md:ml-6 sm:ml-4 sm:block">
                                <div className="flex space-x-4">
                                    {/* Current: "bg-gray-900 text-white", Default: "text-gray-300 hover:bg-gray-700 hover:text-white" */}
                                    <Link
                                        className="text-gray-700 rounded-md px-3 py-2 text-sm font-medium transition-all ease-in-out hover:bg-gray-100 dark:hover:bg-base-100 dark:text-gray-400"
                                        to="/"
                                    >
                                        Beranda
                                    </Link>
                                    <Link
                                        className="!ml-0 whitespace-nowrap text-gray-700 rounded-md px-3 py-2 text-sm font-medium transition-all ease-in-out hover:bg-gray-100 dark:hover:bg-base-100 dark:text-gray-400"
                                        to="/baca-quran"
                                    >
                                        Baca quran
                                    </Link>
                                    <div className="dropdown !ml-0 cursor-pointer">
                                        <div className="flex items-center w-full h-full">
                                            <label
                                                tabIndex={0}
                                                className="text-gray-700 rounded-md text-sm font-medium cursor-pointer transition-all ease-in-out px-3 py-2 hover:bg-gray-100 dark:hover:bg-base-100 dark:text-gray-400"
                                            >
                                                Fitur
                                            </label>
                                        </div>
                                        <ul
                                            tabIndex={0}
                                            className="dropdown-content z-10 menu p-2 shadow-md bg-base-100 rounded-box w-52"
                                        >
                                            <li>
                                                <Link to="/sambung-ayat">
                                                    Sambung ayat
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/menghafal-quran">
                                                    Menghafal Qur&apos;An
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/tebak-surah">
                                                    Tebak Surah
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="/fun-facts">
                                                    Fun Facts
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="dropdown !ml-0 cursor-pointer">
                                        <div className="flex items-center w-full h-full">
                                            <label
                                                tabIndex={0}
                                                className="text-gray-700 rounded-md text-sm font-medium cursor-pointer transition-all ease-in-out px-3 py-2 hover:bg-gray-100 dark:hover:bg-base-100 dark:text-gray-400"
                                            >
                                                Quoting
                                            </label>
                                        </div>
                                        <ul
                                            tabIndex={0}
                                            className="dropdown-content z-10 menu p-2 shadow-md bg-base-100 rounded-box w-52"
                                        >
                                            <li>
                                                <Link to="/qotd">Quotes</Link>
                                            </li>
                                            <li>
                                                <Link to="/qotd/create">
                                                    Buat quote
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-end">
                            <div className="hidden items-center gap-2 sm:flex">
                                {authData?.isLoggedIn ? (
                                    <div className="dropdown dropdown-end !ml-0 cursor-pointer">
                                        <div className="flex items-center w-full h-full">
                                            <label
                                                tabIndex={0}
                                                // className="p-2 shadow-md menu menu-compact dropdown-content bg-base-100 rounded-lg w-52"
                                                className="btn btn-ghost btn-circle avatar rounded-full cursor-pointer transition-all ease-in-out p-0 h-12 min-h-12"
                                            >
                                                <div className="w-8 rounded-full">
                                                    <img
                                                        src={ImgDefault}
                                                        alt="Profile photo"
                                                    />
                                                </div>
                                            </label>
                                        </div>
                                        <ul
                                            tabIndex={0}
                                            className="dropdown-content z-10 menu p-2 shadow-md bg-base-100 rounded-box w-52"
                                        >
                                            {authData?.username && (
                                                <div className="text-gray-700 rounded-md break-words px-3 py-2 text-sm font-medium transition-all ease-in-out dark:text-gray-400 cursor-text">
                                                    Halo,{" "}
                                                    <b>{authData?.username}</b>
                                                </div>
                                            )}
                                            <li>
                                                <button
                                                    onClick={() =>
                                                        handleTheme()
                                                    }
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
                                                    <p>
                                                        {themes == "light"
                                                            ? "Tema terang"
                                                            : "Tema gelap"}
                                                    </p>
                                                </button>
                                            </li>
                                            <li>
                                                <button
                                                    onClick={() =>
                                                        handleLogout()
                                                    }
                                                >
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
                                                            d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
                                                        />
                                                    </svg>
                                                    <p>Keluar</p>
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            className="btn btn-ghost text-gray-600 py-2 px-3 text-sm h-fit min-h-fit dark:text-gray-400"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            to="/register"
                                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                                        >
                                            Daftar
                                        </Link>
                                        <button
                                            className="btn p-2 h-fit min-h-fit rounded-full text-sm"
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
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                {/* Mobile menu, show/hide based on menu state. */}
                <div
                    className={`${
                        show
                            ? "bg-opacity-100 visible"
                            : "bg-opacity-0 invisible h-0"
                    } transition-all duration-150 absolute z-10 w-full bg-base-100 rounded-b-lg overflow-hidden sm:hidden shadow-lg`}
                    id="mobile-menu"
                >
                    <div className="space-y-3 px-2 pb-3 pt-2">
                        {/* Current: "bg-gray-900 text-white", Default: "text-gray-300 hover:bg-gray-700 hover:text-white" */}
                        {authData?.username && (
                            <div className="text-gray-700 break-words rounded-md px-3 py-2 text-sm font-medium transition-all ease-in-out dark:text-gray-400">
                                Halo, <b>{authData?.username}</b>
                            </div>
                        )}
                        <Link
                            className="text-gray-700 block rounded-md px-3 py-2 transition-all duration-75 ease-in-out text-sm hover:bg-gray-100 dark:hover:bg-base-200 dark:text-gray-400"
                            to="/"
                        >
                            Beranda
                        </Link>
                        <Link
                            className="text-gray-700 block rounded-md px-3 py-2 transition-all duration-75 ease-in-out text-sm hover:bg-gray-100 dark:hover:bg-base-200 dark:text-gray-400"
                            to="/baca-quran"
                        >
                            Baca quran
                        </Link>
                        {/* <a
                        href="#"
                        class="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                        >Fitur</a
                    > */}
                        <div className="collapse collapse-arrow rounded-md transition-all duration-75 ease-in-out hover:bg-gray-100 dark:hover:bg-base-200 dark:text-gray-400">
                            <input
                                type="radio"
                                name="my-accordion-2"
                                className="min-h-0"
                            />
                            <div className="collapse-title text-sm py-2 px-3 min-h-0">
                                Fitur
                            </div>
                            <div className="collapse-content">
                                <Link
                                    to="/sambung-ayat"
                                    className="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                                >
                                    Sambung ayat
                                </Link>
                                <Link
                                    to="/menghafal-quran"
                                    className="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                                >
                                    Menghafal Qur&apos;an
                                </Link>
                                <Link
                                    to="/tebak-surah"
                                    className="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                                >
                                    Tebak surah
                                </Link>
                                <Link
                                    to="/fun-facts"
                                    className="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                                >
                                    Fun facts
                                </Link>
                            </div>
                        </div>
                        <div className="collapse collapse-arrow rounded-md transition-all duration-75 ease-in-out hover:bg-gray-100 dark:hover:bg-base-200 dark:text-gray-400">
                            <input
                                type="radio"
                                name="my-accordion-2"
                                className="min-h-0"
                            />
                            <div className="collapse-title text-sm py-2 px-3 min-h-0">
                                Quoting
                            </div>
                            <div className="collapse-content">
                                <Link
                                    to="/qotd"
                                    className="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                                >
                                    Quotes
                                </Link>
                                <Link
                                    to="/qotd/create"
                                    className="hover:bg-gray-700 hover:text-white block rounded-md px-3 py-2 text-sm"
                                >
                                    Buat quote
                                </Link>
                            </div>
                        </div>
                        <div
                            className="flex justify-between cursor-pointer text-gray-700 rounded-md mb-2 px-3 py-2 transition-all duration-75 ease-in-out text-sm hover:bg-gray-100 dark:hover:bg-base-200 dark:text-gray-400"
                            onClick={() => handleTheme()}
                        >
                            <p>Tema {themes == "light" ? "Terang" : "Gelap"}</p>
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
                        </div>
                        <span className="grid grid-cols-2 gap-2">
                            {authData?.isLoggedIn ? (
                                <button
                                    className="btn btn-ghost hover:bg-gray-700 hover:text-white col-span-2 text-gray-600 py-2 px-3 text-sm h-fit min-h-fit dark:text-gray-300"
                                    onClick={handleLogout}
                                >
                                    Keluar
                                </button>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="btn btn-ghost hover:bg-gray-700 hover:text-white text-gray-600 py-2 px-3 text-sm h-fit min-h-fit dark:text-gray-300"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                                    >
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </span>
                    </div>
                </div>
            </nav>
        </>
    );
}

Navbar.propTypes = {
    classAdds: PropTypes.string,
};
