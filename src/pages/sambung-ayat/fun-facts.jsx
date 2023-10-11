import React, { useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import Select from "react-select";

// ASSETS
import memphisCircle from "../../assets/images/assets/eclipse.png";
import imgPreview from "../../assets/images/mosque_bg.jpg";

const options = [
    { value: "urut", label: "Berurutan" },
    { value: "acak", label: "Acak" },
];

const optionsAyat = [
    { value: "1", label: "Ayat 1" },
    { value: "2", label: "Ayat 2" },
    { value: "3", label: "Ayat 3" },
    { value: "4", label: "Ayat 4" },
    { value: "5", label: "Ayat 5" },
    { value: "6", label: "Ayat 6" },
    { value: "7", label: "Ayat 7" },
    { value: "8", label: "Ayat 8" },
    { value: "9", label: "Ayat 9" },
    { value: "10", label: "Ayat 10" },
    { value: "11", label: "Ayat 11" },
    { value: "12", label: "Ayat 12" },
    { value: "13", label: "Ayat 13" },
    { value: "14", label: "Ayat 14" },
    { value: "15", label: "Ayat 15" },
    { value: "16", label: "Ayat 16" },
    { value: "17", label: "Ayat 17" },
    { value: "18", label: "Ayat 18" },
    { value: "19", label: "Ayat 19" },
    { value: "20", label: "Ayat 20" },
    { value: "21", label: "Ayat 21" },
    { value: "22", label: "Ayat 22" },
    { value: "23", label: "Ayat 23" },
    { value: "24", label: "Ayat 24" },
    { value: "25", label: "Ayat 25" },
    { value: "26", label: "Ayat 26" },
    { value: "27", label: "Ayat 27" },
    { value: "28", label: "Ayat 28" },
    { value: "29", label: "Ayat 29" },
    { value: "30", label: "Ayat 30" },
    { value: "31", label: "Ayat 31" },
    { value: "32", label: "Ayat 32" },
    { value: "33", label: "Ayat 33" },
    { value: "34", label: "Ayat 34" },
    { value: "35", label: "Ayat 35" },
    { value: "36", label: "Ayat 36" },
    { value: "37", label: "Ayat 37" },
    { value: "38", label: "Ayat 38" },
    { value: "39", label: "Ayat 39" },
    { value: "40", label: "Ayat 40" },
    { value: "41", label: "Ayat 41" },
    { value: "42", label: "Ayat 42" },
    { value: "43", label: "Ayat 43" },
    { value: "44", label: "Ayat 44" },
    { value: "45", label: "Ayat 45" },
    { value: "46", label: "Ayat 46" },
    { value: "47", label: "Ayat 47" },
    { value: "48", label: "Ayat 48" },
    { value: "49", label: "Ayat 49" },
    { value: "50", label: "Ayat 50" },
];

const customStylesAyat = {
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
            minWidth: "120px",
            maxWidth: "120px",
        },
        "@media (max-width: 640px)": {
            maxWidth: "100%",
        },
    }),
    dropdownIndicator: (provided, state) => ({
        ...provided,
        color: state.isFocused || state.isHovered ? "#BDEBB8" : provided.color,
    }),
    option: (provided, state) => ({
        ...provided,
        background: state.isFocused || state.isSelected ? "#70A769" : "#FFF",
        color: state.isFocused || state.isSelected ? "#FFF" : "#000",
        ":hover": {
            background: "#E9FFE7",
            color: "#000",
        },
    }),
};

const customStylesMetode = {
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
            minWidth: "220px",
            maxWidth: "220px",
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
        background: state.isFocused || state.isSelected ? "#70A769" : "#FFF",
        color: state.isFocused || state.isSelected ? "#FFF" : "#000",
        ":hover": {
            background: "#E9FFE7",
            color: "#000",
        },
    }),
};

export default function SambungAyatFunFacts() {
    useEffect(() => {
        document.title = "Sambung ayat | QuraLearn";
    }, []);

    return (
        <>
            <Navbar />

            <section className="bg-primary-green relative">
                {/* <div className="absolute -left-12 top-2">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div> */}
                <div className="container mx-auto py-10 px-2 sm:px-0">
                    <div className="text-white flex items-center gap-2 mb-5">
                        <div>
                            <p className="font-poppins font-semibold mb-2 text-3xl md:text-5xl">
                                Al-Ma&apos;idah
                            </p>
                        </div>
                        <div>
                            <p className="text-xs sm:text-base">120 Ayat</p>
                            <p className="text-xs sm:text-base sm:-mt-2">
                                Madaniyah
                            </p>
                        </div>
                    </div>
                    <div className="gap-2 sm:flex">
                        <div className="mb-3 flex items-center sm:mb-0">
                            <Select
                                placeholder="Ayat..."
                                options={optionsAyat}
                                styles={customStylesAyat}
                                className="flex-grow w-[40%] sm:w-auto"
                            />
                            <span className="flex justify-center w-[10%] sm:mx-2 sm:block">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-6 h-6 text-white mx-2 sm:mx-0"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                                    />
                                </svg>
                            </span>
                            <Select
                                placeholder="Ayat..."
                                options={optionsAyat}
                                styles={customStylesAyat}
                                className="flex-grow w-[40%] sm:w-auto"
                            />
                        </div>

                        <Select
                            isSearchable={false}
                            placeholder="Pilih metode"
                            options={options}
                            styles={customStylesMetode}
                        />
                    </div>
                </div>
            </section>

            <section className="container mx-auto my-10 p-2 relative sm:p-0">
                <div className="absolute right-1/2 top-3 -z-10">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36 opacity-50"
                        draggable="false"
                    />
                </div>
                <div className="flex flex-col justify-center items-center gap-y-4 text-center">
                    <p className="font-poppins font-semibold text-2xl">
                        Tahukah kamu
                    </p>
                    <img
                        src={imgPreview}
                        alt="preview"
                        className="sm:max-w-lg max-h-80 object-cover rounded-lg"
                    />
                    <p className="text-sm max-w-2xl sm:text-base">
                        Tahukah kamu bahwa Indonesia adalah negara dengan jumlah
                        penduduk Muslim terbanyak di dunia? Menurut data World
                        Population Review tahun 2021, ada sekitar 231 juta orang
                        di Indonesia yang memeluk agama Islam. Jumlah ini
                        mencapai 86,93% dari total populasi Indonesia pada akhir
                        20212 Jumlah ini juga jauh lebih banyak dari
                        negara-negara lain yang mayoritas penduduknya Muslim,
                        seperti Pakistan, India, Bangladesh, dan Nigeria
                    </p>
                    <Link
                        to="/sambung-ayat/hasil"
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
            </section>

            <Footer />
        </>
    );
}
