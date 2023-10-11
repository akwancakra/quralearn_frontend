import React, { useEffect, useRef, useState } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";
import axios from "axios";

// ASSETS
import backgroundCta from "../../assets/images/mosque_bg.jpg";

export default function TebakSurah() {
    const [visibleSurahCount, setVisibleSurahCount] = useState(12);

    const formRef = useRef();

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";
    }, []);

    const showMoreSurahs = () => {
        // Tambah 15 surah pada setiap klik "Lihat Lainnya"
        setVisibleSurahCount((prevCount) => prevCount + 12);
    };

    const handleStart = (e) => {
        e.preventDefault();

        // Dapatkan semua checkbox yang dicentang
        const checkedCheckboxes = Array.from(
            formRef.current.querySelectorAll('input[type="checkbox"]:checked')
        );

        // Lakukan sesuatu dengan checkbox yang dicentang, misalnya console.log
        checkedCheckboxes.forEach((checkbox) => {
            console.log(checkbox.id);
        });
    };

    // DATA JUZ DIDAPAT DARI
    // https://tafsirweb.com/78231-pembagian-juz-dalam-al-quran.html
    const juzLists = [
        {
            id: 1,
            name: "Juz 1",
            surahCount: 2,
            surahStart: 1,
            ayatStart: 1,
            surahEnd: 2,
            ayatEnd: 141,
        },
        {
            id: 2,
            name: "Juz 2",
            surahCount: 1,
            surahStart: 2,
            ayatStart: 142,
            surahEnd: 2,
            ayatEnd: 252,
        },
        {
            id: 3,
            name: "Juz 3",
            surahCount: 2,
            surahStart: 2,
            ayatStart: 253,
            surahEnd: 3,
            ayatEnd: 92,
        },
        {
            id: 4,
            name: "Juz 4",
            surahCount: 2,
            surahStart: 3,
            ayatStart: 93,
            surahEnd: 4,
            ayatEnd: 23,
        },
        {
            id: 5,
            name: "Juz 5",
            surahCount: 1,
            surahStart: 4,
            ayatStart: 24,
            surahEnd: 4,
            ayatEnd: 147,
        },
        {
            id: 6,
            name: "Juz 6",
            surahCount: 2,
            surahStart: 4,
            ayatStart: 148,
            surahEnd: 5,
            ayatEnd: 82,
        },
        {
            id: 7,
            name: "Juz 7",
            surahCount: 2,
            surahStart: 5,
            ayatStart: 83,
            surahEnd: 6,
            ayatEnd: 110,
        },
        {
            id: 8,
            name: "Juz 8",
            surahCount: 2,
            surahStart: 6,
            ayatStart: 111,
            surahEnd: 7,
            ayatEnd: 87,
        },
        {
            id: 9,
            name: "Juz 9",
            surahCount: 2,
            surahStart: 7,
            ayatStart: 88,
            surahEnd: 8,
            ayatEnd: 40,
        },
        {
            id: 10,
            name: "Juz 10",
            surahCount: 2,
            surahStart: 8,
            ayatStart: 41,
            surahEnd: 9,
            ayatEnd: 92,
        },
        {
            id: 11,
            name: "Juz 11",
            surahCount: 3,
            surahStart: 9,
            ayatStart: 93,
            surahEnd: 11,
            ayatEnd: 5,
        },
        {
            id: 12,
            name: "Juz 12",
            surahCount: 2,
            surahStart: 11,
            ayatStart: 6,
            surahEnd: 12,
            ayatEnd: 52,
        },
        {
            id: 13,
            name: "Juz 13",
            surahCount: 3,
            surahStart: 12,
            ayatStart: 53,
            surahEnd: 14,
            ayatEnd: 52,
        },
        {
            id: 14,
            name: "Juz 14",
            surahCount: 2,
            surahStart: 15,
            ayatStart: 1,
            surahEnd: 16,
            ayatEnd: 128,
        },
        {
            id: 15,
            name: "Juz 15",
            surahCount: 2,
            surahStart: 17,
            ayatStart: 1,
            surahEnd: 18,
            ayatEnd: 74,
        },
        {
            id: 16,
            name: "Juz 16",
            surahCount: 3,
            surahStart: 18,
            ayatStart: 75,
            surahEnd: 20,
            ayatEnd: 135,
        },
        {
            id: 17,
            name: "Juz 17",
            surahCount: 2,
            surahStart: 21,
            ayatStart: 1,
            surahEnd: 22,
            ayatEnd: 78,
        },
        {
            id: 18,
            name: "Juz 18",
            surahCount: 3,
            surahStart: 23,
            ayatStart: 1,
            surahEnd: 25,
            ayatEnd: 20,
        },
        {
            id: 19,
            name: "Juz 19",
            surahCount: 3,
            surahStart: 25,
            ayatStart: 21,
            surahEnd: 27,
            ayatEnd: 55,
        },
        {
            id: 20,
            name: "Juz 20",
            surahCount: 3,
            surahStart: 27,
            ayatStart: 56,
            surahEnd: 29,
            ayatEnd: 45,
        },
        {
            id: 21,
            name: "Juz 21",
            surahCount: 5,
            surahStart: 29,
            ayatStart: 46,
            surahEnd: 33,
            ayatEnd: 30,
        },
        {
            id: 22,
            name: "Juz 22",
            surahCount: 4,
            surahStart: 33,
            ayatStart: 31,
            surahEnd: 36,
            ayatEnd: 27,
        },
        {
            id: 23,
            name: "Juz 23",
            surahCount: 4,
            surahStart: 36,
            ayatStart: 28,
            surahEnd: 39,
            ayatEnd: 31,
        },
        {
            id: 24,
            name: "Juz 24",
            surahCount: 3,
            surahStart: 39,
            ayatStart: 32,
            surahEnd: 41,
            ayatEnd: 46,
        },
        {
            id: 25,
            name: "Juz 25",
            surahCount: 5,
            surahStart: 41,
            ayatStart: 47,
            surahEnd: 45,
            ayatEnd: 37,
        },
        {
            id: 26,
            name: "Juz 26",
            surahCount: 6,
            surahStart: 46,
            ayatStart: 1,
            surahEnd: 51,
            ayatEnd: 30,
        },
        {
            id: 27,
            name: "Juz 27",
            surahCount: 7,
            surahStart: 51,
            ayatStart: 31,
            surahEnd: 57,
            ayatEnd: 29,
        },
        {
            id: 28,
            name: "Juz 28",
            surahCount: 9,
            surahStart: 58,
            ayatStart: 1,
            surahEnd: 66,
            ayatEnd: 12,
        },
        {
            id: 29,
            name: "Juz 29",
            surahCount: 11,
            surahStart: 67,
            ayatStart: 1,
            surahEnd: 77,
            ayatEnd: 50,
        },
        {
            id: 30,
            name: "Juz 30",
            surahCount: 37,
            surahStart: 78,
            ayatStart: 1,
            surahEnd: 114,
            ayatEnd: 6,
        },
    ];

    return (
        <>
            <Navbar />

            <section className="relative h-screen max-h-[600px]">
                <div className="flex justify-center absolute inset-0 -z-10">
                    <img
                        src={backgroundCta}
                        alt="Al-qur'an background"
                        className="h-full w-full max-w-[2000px] object-cover"
                    />
                </div>
                <div className="text-center absolute inset-0 flex flex-col justify-end items-center bg-gradient-to-t from-gray-800 to-transparent">
                    <div className="mb-10">
                        <p className="text-white font-poppins font-semibold text-2xl md:text-4xl">
                            Tebak Surah
                        </p>
                        <p className="text-gray-300 mb-3">
                            Permainan mengasyikan dengan berdasarkan Al-Qur'an.
                        </p>
                    </div>
                </div>
            </section>

            <section className="container mx-auto mb-5 mt-10 p-2 sm:p-0">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Menebak surah
                    </p>
                </div>
                <p className="font-poppins font-semibold text-lg mb-3">
                    Pilih juz
                </p>
                <form ref={formRef} onSubmit={handleStart}>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-5">
                        {juzLists.slice(0, visibleSurahCount).map((juz) => (
                            <div key={juz.id}>
                                <input
                                    type="checkbox"
                                    id={juz.id}
                                    className="hidden peer"
                                />
                                <label
                                    htmlFor={juz.id}
                                    className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                                >
                                    <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base dark:group-hover:text-green-500">
                                        {juz.name}
                                    </p>
                                    <p className="text-sm sm:text-base">
                                        {juz.surahCount} surah
                                    </p>
                                </label>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center gap-2">
                        {visibleSurahCount <= 30 && (
                            <button
                                className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                onClick={showMoreSurahs}
                                type="button"
                            >
                                Tampilkan lebih
                            </button>
                        )}
                        <button className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit">
                            Mulai
                        </button>
                        {/* <Link
                            to="/tebak-surah/mulai"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Mulai
                        </Link> */}
                    </div>
                </form>
            </section>

            <section className="container mx-auto mb-5 mt-10 p-2 sm:p-0">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Cara bermain
                    </p>
                    <div className="grid col-auto justify-center items-start gap-3 mb-3 container px-2 sm:px-0 sm:grid-cols-3">
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">1</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Pilih Juz yang kamu ingin mainkan
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">2</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Klik "Mulai" untuk memulai permainan tebak surah
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">3</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Didalam kamu bisa mengatur kesulitan permainan.
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">4</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Tebak surah siap dimainkan, pilihlah jawaban
                                yang menurut kamu benar
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">5</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Setelah selsai kamu akan ditampilkan hasil tebak
                                surah kamu
                            </p>
                        </div>
                        <div className="bg-primary-ulgreen border border-primary-dgreen px-4 py-3 rounded-lg h-full transition-all duration-150 dark:bg-base-100 dark:hover:bg-base-200 dark:border-green-300">
                            <div className="font-poppins font-semibold p-2 w-8 h-8 flex justify-center items-center bg-primary mb-3 text-white rounded-md">
                                <p className="m-0 p-0">6</p>
                            </div>
                            <p className="text-primary-dgreen text-start dark:text-green-100">
                                Kamu dapat membagikan hasil menebak surahmu ke
                                sosial media ataupun ke teman-teman mu
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center items-start gap-3 px-3" />
                </div>
            </section>

            <Footer />
        </>
    );
}
