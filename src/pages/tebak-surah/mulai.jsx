import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Select from "react-select";
import { Link } from "react-router-dom";

// LOCAL COMPS
import HelpModal from "../../components/modals/HelpModal";

const options = [
    { value: "ASC", label: "Mudah ke sulit" },
    { value: "DESC", label: "Sulit ke mudah" },
    { value: "random", label: "Acak" },
];

const optionsSurah = [
    { value: "1", label: "Al-Fatihah" },
    { value: "2", label: "Al-Baqarah" },
    { value: "3", label: "Ali-'Imran" },
    { value: "4", label: "An-Nisa'" },
    { value: "5", label: "Al-Ma'idah" },
    { value: "6", label: "Al-An'am" },
    { value: "7", label: "Al-A'raf" },
    { value: "8", label: "Al-Anfal" },
    { value: "9", label: "At-Tawbah" },
    { value: "10", label: "Yunus" },
    { value: "11", label: "Hud" },
    { value: "12", label: "Yusuf" },
    { value: "13", label: "Ar-Ra'd" },
    { value: "14", label: "Ibrahim" },
    { value: "15", label: "Al-Hijr" },
];

const getWidthStyles = (width) => ({
    control: (provided, state) => ({
        ...provided,
        border:
            state.isFocused || state.isHovered || state.isSelected
                ? "1px solid green"
                : provided.border,
        boxShadow:
            state.isFocused || state.isHovered || state.isSelected
                ? "0 0 5px #BDEBB8"
                : provided.boxShadow,
        borderRadius: "0.375rem",
        outline: "none",
        ":hover": {
            border:
                state.isFocused || state.isSelected
                    ? "1px solid green"
                    : "1px solid #ccc",
        },
        "@media (min-width: 640px)": {
            minWidth: width,
            maxWidth: width,
        },
        "@media (max-width: 640px)": {
            width: "100%",
        },
    }),
    dropdownIndicator: (provided, state) => ({
        ...provided,
        color: state.isFocused || state.isHovered ? "#BDEBB8" : provided.color,
    }),
    option: (provided, state) => ({
        ...provided,
        fontSize: "0.875rem",
        background: state.isFocused || state.isSelected ? "#70A769" : "#FFF",
        color: state.isFocused || state.isSelected ? "#FFF" : "#000",
        ":hover": {
            background: "#E9FFE7",
            color: "#000",
        },
    }),
});

const customStylesMetode1 = getWidthStyles("220px"); // Contoh lebar 220px
const customStylesMetode2 = getWidthStyles("350px"); // Contoh lebar 150px

export default function TebakSurahMulai() {
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";
    }, []);

    return (
        <>
            <Navbar />

            <section className="bg-primary-green">
                {/* <div className="absolute -right-16 -top-8 -z-10">
                    <img
                        src="images/assets/eclipse.png"
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div> */}
                <div className="container mx-auto py-10 px-2 sm:px-0">
                    <div className="text-white flex items-center gap-2 mb-5">
                        <div>
                            <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                Juz 1
                            </p>
                        </div>
                    </div>
                    <div className="sm:flex">
                        <Select
                            isSearchable={false}
                            placeholder="Pilih metode"
                            options={options}
                            styles={customStylesMetode1}
                        />
                    </div>
                </div>
            </section>

            <section className="container mx-auto my-10 p-2 sm:p-0">
                <div className="flex justify-between items-center mb-5">
                    <button className="btn bg-primary-ulgreen text-primary py-2 px-3 h-fit min-h-fit text-sm hover:bg-primary-lgreen">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 text-primary-green"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18"
                            />
                        </svg>
                        Kembali
                    </button>
                    <p className="font-poppins font-semibold text-sm text-center sm:text-base">
                        Surah apakah dari ayat berikut
                    </p>
                    <Link
                        to="/tebak-surah/hasil"
                        className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                    >
                        Lewati
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 text-white"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                            />
                        </svg>
                    </Link>
                </div>
                <div className="flex justify-between items-start mb-5">
                    <p className="text-3xl text-end sm:text-4xl !leading-[55px]">
                        يَسْـَٔلُوْنَكَ مَاذَآ اُحِلَّ لَهُمْۗ قُلْ اُحِلَّ
                        لَكُمُ الطَّيِّبٰتُۙ وَمَا عَلَّمْتُمْ مِّنَ
                        الْجَوَارِحِ مُكَلِّبِيْنَ تُعَلِّمُوْنَهُنَّ مِمَّا
                        عَلَّمَكُمُ اللّٰهُ فَكُلُوْا مِمَّآ اَمْسَكْنَ
                        عَلَيْكُمْ وَاذْكُرُوا اسْمَ اللّٰهِ عَلَيْهِ
                        ۖوَاتَّقُوا اللّٰهَ ۗاِنَّ اللّٰهَ سَرِيْعُ الْحِسَابِ
                    </p>
                </div>
                <div className="flex justify-center items-center gap-2 my-3">
                    <button
                        className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        onClick={showModal}
                    >
                        Bantuan
                    </button>
                    <button className="btn bg-primary-ulgreen text-primary py-2 px-2 text-sm h-fit min-h-fit me-2 hover:bg-primary-lgreen">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 text-primary-green"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
                            />
                        </svg>
                    </button>
                </div>
                <p className="text-center font-poppins font-semibold mb-3">
                    Jawab
                </p>
                <div className="flex justify-center gap-2">
                    <Select
                        placeholder="Pilih surah..."
                        options={optionsSurah}
                        styles={customStylesMetode2}
                        className="w-full sm:w-auto"
                    />
                    <button className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit">
                        Kirim
                    </button>
                </div>
            </section>

            {modalVisible && <HelpModal hideModal={hideModal} />}

            <Footer />
        </>
    );
}
