import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "react-loading-skeleton/dist/skeleton.css";
import Select from "react-select";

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

export default function BacaQuran() {
    const [visibleSurahCount, setVisibleSurahCount] = useState(12);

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

    const showMoreSurahs = () => {
        // Tambah 15 surah pada setiap klik "Lihat Lainnya"
        setVisibleSurahCount((prevCount) => prevCount + 12);
    };

    useEffect(() => {
        document.title = "Baca Qur'an | QuraLearn";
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
                    {surahLists.slice(0, visibleSurahCount).map((surah) => (
                        <Link
                            key={surah.surahId}
                            id={surah.surahId}
                            to={`/baca-quran/${surah.surahId}`}
                        >
                            <label
                                htmlFor={surah.surahId}
                                className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                            >
                                <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base dark:group-hover:text-green-500">
                                    {surah.name}
                                </p>
                                <p className="text-sm sm:text-base">
                                    {surah.ayatCount} ayat
                                </p>
                            </label>
                        </Link>
                    ))}
                </div>
                <div className="flex justify-center gap-2">
                    {visibleSurahCount <= 114 && (
                        <button
                            className={`btnbg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400 py-2 px-3 h-fit min-h-fit text-sm`}
                            onClick={showMoreSurahs}
                            type="button"
                        >
                            Tampilkan lebih
                        </button>
                    )}
                </div>
            </section>

            <Footer />
        </>
    );
}
