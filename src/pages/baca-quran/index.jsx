import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

// LOCAL ASSETS
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import surahLists from "../../assets/json/L_surahList.json";

const customStyles = {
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
};

const settings = {
    // type: "",
    width: "100%",
    gap: ".5rem",
    perPage: 6,
    rewind: false,
    arrows: false,
    pagination: false,
    breakpoints: {
        1024: {
            perPage: 5,
        },
        768: {
            perPage: 4,
        },
        640: {
            perPage: 2,
        },
    },
};

export default function BacaQuran() {
    const [bacaHistory, setBacaHistory] = useState(null);
    const navigate = useNavigate();

    const options = surahLists.map((surah) => {
        return {
            value: surah.surahId,
            label:
                surah.surahId +
                ". " +
                surah.name +
                " - " +
                surah.ayatCount +
                " ayat",
        };
    });

    useEffect(() => {
        document.title = "Baca Qur'an | QuraLearn";

        let bookmark = JSON.parse(localStorage.getItem("baca-bookmark")) || []; // Ambil data bookmark atau inisialisasi dengan objek kosong
        setBacaHistory(bookmark);
    }, []);

    return (
        <>
            <Navbar />

            <section className="container mx-auto mb-5 mt-14 p-2 max-w-4xl">
                <div className="text-center flex flex-col items-center mb-5">
                    <p className="font-poppins font-semibold mb-2 text-2xl md:text-4xl">
                        Membaca Al-Quran
                    </p>
                </div>

                {bacaHistory?.length > 0 && (
                    <div className="mb-5">
                        <p className="font-poppins font-semibold text-lg mb-3">
                            Penanda
                        </p>

                        <Splide options={settings}>
                            {bacaHistory.map((ayat, index) => (
                                <SplideSlide
                                    key={index}
                                    className="group p-2 border rounded-md w-full border-gray-300 dark:border-gray-500 hover:border-primary-green dark:hover:border-green-400"
                                >
                                    <Link
                                        to={`/baca-quran/${ayat.numberSurah}/${ayat.number.inSurah}`}
                                        className="h-full flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex justify-between items-center gap-2 mb-3">
                                                <span className="break-words max-w-[80%] font-poppins text-sm text-gray-400 dark:text-gray-400">
                                                    {ayat.name.translation.id}
                                                </span>
                                                <span className="font-poppins max-w-[20%] text-sm text-gray-400 dark:text-gray-400">
                                                    {ayat.numberSurah}
                                                </span>
                                            </div>
                                            <p className="font-poppins font-semibold">
                                                {ayat.name.transliteration.id}
                                            </p>
                                        </div>
                                        <div className="p-2 mt-3 text-center bg-gray-200 transition-all dark:bg-gray-600 group-hover:bg-green-100 group-hover:dark:bg-green-600">
                                            <p className="font-surahnames text-2xl sm:text-3xl">
                                                {ayat.numberSurah
                                                    .toString()
                                                    .padStart(3, "0")}
                                            </p>
                                            <p className="font-poppins text-sm">
                                                Ayat {ayat.number.inSurah}
                                            </p>
                                        </div>
                                    </Link>
                                </SplideSlide>
                            ))}
                        </Splide>
                    </div>
                )}

                <p className="font-poppins font-semibold text-lg mb-3">
                    Pilih surah
                </p>

                <div className="mb-3">
                    <Select
                        id="selectSurah"
                        name="surah"
                        placeholder="Surah..."
                        className="my-react-select-container flex-grow w-full"
                        classNamePrefix="my-react-select"
                        options={options}
                        styles={customStyles}
                        onChange={(e) => {
                            navigate(`/baca-quran/${e.value}`);
                        }}
                    />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-5">
                    {surahLists.map((surah) => (
                        <Link
                            key={surah.surahId}
                            id={surah.surahId}
                            to={`/baca-quran/${surah.surahId}`}
                        >
                            <label
                                htmlFor={surah.surahId}
                                className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                            >
                                <div>
                                    <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base dark:group-hover:text-green-500">
                                        {surah.name}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {surah.revelation}
                                    </p>
                                </div>

                                <div className="text-center">
                                    <p className="font-surahnames text-2xl sm:text-3xl">
                                        {surah.surahId
                                            .toString()
                                            .padStart(3, "0")}
                                    </p>
                                    <p className="text-sm sm:text-xs">
                                        {surah.ayatCount} ayat
                                    </p>
                                </div>
                            </label>
                        </Link>
                    ))}
                </div>
            </section>

            <Footer />
        </>
    );
}
