// ------- DATA OPTIONS AYAT -------
// const optionsAyat = [
//     { value: "1", label: "Ayat 1" },
//     { value: "2", label: "Ayat 2" },
//     { value: "3", label: "Ayat 3" },
//     { value: "4", label: "Ayat 4" },
//     { value: "5", label: "Ayat 5" },
//     { value: "6", label: "Ayat 6" },
//     { value: "7", label: "Ayat 7" },
//     { value: "8", label: "Ayat 8" },
//     { value: "9", label: "Ayat 9" },
//     { value: "10", label: "Ayat 10" },
//     { value: "11", label: "Ayat 11" },
//     { value: "12", label: "Ayat 12" },
//     { value: "13", label: "Ayat 13" },
//     { value: "14", label: "Ayat 14" },
//     { value: "15", label: "Ayat 15" },
//     { value: "16", label: "Ayat 16" },
//     { value: "17", label: "Ayat 17" },
//     { value: "18", label: "Ayat 18" },
//     { value: "19", label: "Ayat 19" },
//     { value: "20", label: "Ayat 20" },
//     { value: "21", label: "Ayat 21" },
//     { value: "22", label: "Ayat 22" },
//     { value: "23", label: "Ayat 23" },
//     { value: "24", label: "Ayat 24" },
//     { value: "25", label: "Ayat 25" },
//     { value: "26", label: "Ayat 26" },
//     { value: "27", label: "Ayat 27" },
//     { value: "28", label: "Ayat 28" },
//     { value: "29", label: "Ayat 29" },
//     { value: "30", label: "Ayat 30" },
//     { value: "31", label: "Ayat 31" },
//     { value: "32", label: "Ayat 32" },
//     { value: "33", label: "Ayat 33" },
//     { value: "34", label: "Ayat 34" },
//     { value: "35", label: "Ayat 35" },
//     { value: "36", label: "Ayat 36" },
//     { value: "37", label: "Ayat 37" },
//     { value: "38", label: "Ayat 38" },
//     { value: "39", label: "Ayat 39" },
//     { value: "40", label: "Ayat 40" },
//     { value: "41", label: "Ayat 41" },
//     { value: "42", label: "Ayat 42" },
//     { value: "43", label: "Ayat 43" },
//     { value: "44", label: "Ayat 44" },
//     { value: "45", label: "Ayat 45" },
//     { value: "46", label: "Ayat 46" },
//     { value: "47", label: "Ayat 47" },
//     { value: "48", label: "Ayat 48" },
//     { value: "49", label: "Ayat 49" },
//     { value: "50", label: "Ayat 50" },
// ];

// ------- DATA TOAST -------
// const showToast = () => {
//     toast("My cancel toast", {
//         duration: 2000,
//         action: {
//             label: "Close",
//             onClick: () => "",
//         },
//     });
// };


// MENDAPATKAN AYAT RANDOM
const getRandomAyatFromSurahs = () => {
    // const randomAyat = [];

    // surahData.map((surah) => {
    // const { nama, ayatEnd } = surah;

    let minAyatCount, maxAyatCount;
    if (currentData.ayatEnd <= 10) {
        minAyatCount = 2;
        maxAyatCount = 3;
    } else if (currentData.ayatEnd <= 20) {
        minAyatCount = 4;
        maxAyatCount = 5;
    } else if (currentData.ayatEnd <= 30) {
        minAyatCount = 6;
        maxAyatCount = 8;
    } else if (currentData.ayatEnd <= 50) {
        minAyatCount = 10;
        maxAyatCount = 15;
    } else if (currentData.ayatEnd <= 100) {
        minAyatCount = 20;
        maxAyatCount = 30;
    } else if (currentData.ayatEnd <= 150) {
        minAyatCount = 30;
        maxAyatCount = 45;
    } else if (currentData.ayatEnd <= 200) {
        minAyatCount = 40;
        maxAyatCount = 60;
    } else if (currentData.ayatEnd <= 250) {
        minAyatCount = 50;
        maxAyatCount = 75;
    } else {
        minAyatCount = 60;
        maxAyatCount = 90;
    }

    const numberOfAyatToGet =
        Math.floor(Math.random() * (maxAyatCount - minAyatCount + 1)) +
        minAyatCount;

    const selectedAyat = [];
    while (
        selectedAyat.length < numberOfAyatToGet &&
        selectedAyat.length < currentData.ayatEnd
    ) {
        const randomAyahNumber =
            Math.floor(Math.random() * (currentData.ayatEnd - 1)) + 1;
        if (!selectedAyat.includes(randomAyahNumber)) {
            selectedAyat.push(randomAyahNumber);
        }
    }

    selectedAyat.sort((a, b) => a - b);

    // randomAyat.push({
    //     nama: currentData.nama,
    //     ayatNumbers: selectedAyat,
    // });
    // // });

    return selectedAyat;
};


// const juzLists = [
    //     {
    //         id: 1,
    //         name: "Juz 1",
    //         surahCount: 2,
    //         surahStart: 1,
    //         ayatStart: 1,
    //         surahEnd: 2,
    //         ayatEnd: 141,
    //     },
    //     {
    //         id: 2,
    //         name: "Juz 2",
    //         surahCount: 1,
    //         surahStart: 2,
    //         ayatStart: 142,
    //         surahEnd: 2,
    //         ayatEnd: 252,
    //     },
    //     {
    //         id: 3,
    //         name: "Juz 3",
    //         surahCount: 2,
    //         surahStart: 2,
    //         ayatStart: 253,
    //         surahEnd: 3,
    //         ayatEnd: 92,
    //     },
    //     {
    //         id: 4,
    //         name: "Juz 4",
    //         surahCount: 2,
    //         surahStart: 3,
    //         ayatStart: 93,
    //         surahEnd: 4,
    //         ayatEnd: 23,
    //     },
    //     {
    //         id: 5,
    //         name: "Juz 5",
    //         surahCount: 1,
    //         surahStart: 4,
    //         ayatStart: 24,
    //         surahEnd: 4,
    //         ayatEnd: 147,
    //     },
    //     {
    //         id: 6,
    //         name: "Juz 6",
    //         surahCount: 2,
    //         surahStart: 4,
    //         ayatStart: 148,
    //         surahEnd: 5,
    //         ayatEnd: 82,
    //     },
    //     {
    //         id: 7,
    //         name: "Juz 7",
    //         surahCount: 2,
    //         surahStart: 5,
    //         ayatStart: 83,
    //         surahEnd: 6,
    //         ayatEnd: 110,
    //     },
    //     {
    //         id: 8,
    //         name: "Juz 8",
    //         surahCount: 2,
    //         surahStart: 6,
    //         ayatStart: 111,
    //         surahEnd: 7,
    //         ayatEnd: 87,
    //     },
    //     {
    //         id: 9,
    //         name: "Juz 9",
    //         surahCount: 2,
    //         surahStart: 7,
    //         ayatStart: 88,
    //         surahEnd: 8,
    //         ayatEnd: 40,
    //     },
    //     {
    //         id: 10,
    //         name: "Juz 10",
    //         surahCount: 2,
    //         surahStart: 8,
    //         ayatStart: 41,
    //         surahEnd: 9,
    //         ayatEnd: 92,
    //     },
    //     {
    //         id: 11,
    //         name: "Juz 11",
    //         surahCount: 3,
    //         surahStart: 9,
    //         ayatStart: 93,
    //         surahEnd: 11,
    //         ayatEnd: 5,
    //     },
    //     {
    //         id: 12,
    //         name: "Juz 12",
    //         surahCount: 2,
    //         surahStart: 11,
    //         ayatStart: 6,
    //         surahEnd: 12,
    //         ayatEnd: 52,
    //     },
    //     {
    //         id: 13,
    //         name: "Juz 13",
    //         surahCount: 3,
    //         surahStart: 12,
    //         ayatStart: 53,
    //         surahEnd: 14,
    //         ayatEnd: 52,
    //     },
    //     {
    //         id: 14,
    //         name: "Juz 14",
    //         surahCount: 2,
    //         surahStart: 15,
    //         ayatStart: 1,
    //         surahEnd: 16,
    //         ayatEnd: 128,
    //     },
    //     {
    //         id: 15,
    //         name: "Juz 15",
    //         surahCount: 2,
    //         surahStart: 17,
    //         ayatStart: 1,
    //         surahEnd: 18,
    //         ayatEnd: 74,
    //     },
    //     {
    //         id: 16,
    //         name: "Juz 16",
    //         surahCount: 3,
    //         surahStart: 18,
    //         ayatStart: 75,
    //         surahEnd: 20,
    //         ayatEnd: 135,
    //     },
    //     {
    //         id: 17,
    //         name: "Juz 17",
    //         surahCount: 2,
    //         surahStart: 21,
    //         ayatStart: 1,
    //         surahEnd: 22,
    //         ayatEnd: 78,
    //     },
    //     {
    //         id: 18,
    //         name: "Juz 18",
    //         surahCount: 3,
    //         surahStart: 23,
    //         ayatStart: 1,
    //         surahEnd: 25,
    //         ayatEnd: 20,
    //     },
    //     {
    //         id: 19,
    //         name: "Juz 19",
    //         surahCount: 3,
    //         surahStart: 25,
    //         ayatStart: 21,
    //         surahEnd: 27,
    //         ayatEnd: 55,
    //     },
    //     {
    //         id: 20,
    //         name: "Juz 20",
    //         surahCount: 3,
    //         surahStart: 27,
    //         ayatStart: 56,
    //         surahEnd: 29,
    //         ayatEnd: 45,
    //     },
    //     {
    //         id: 21,
    //         name: "Juz 21",
    //         surahCount: 5,
    //         surahStart: 29,
    //         ayatStart: 46,
    //         surahEnd: 33,
    //         ayatEnd: 30,
    //     },
    //     {
    //         id: 22,
    //         name: "Juz 22",
    //         surahCount: 4,
    //         surahStart: 33,
    //         ayatStart: 31,
    //         surahEnd: 36,
    //         ayatEnd: 27,
    //     },
    //     {
    //         id: 23,
    //         name: "Juz 23",
    //         surahCount: 4,
    //         surahStart: 36,
    //         ayatStart: 28,
    //         surahEnd: 39,
    //         ayatEnd: 31,
    //     },
    //     {
    //         id: 24,
    //         name: "Juz 24",
    //         surahCount: 3,
    //         surahStart: 39,
    //         ayatStart: 32,
    //         surahEnd: 41,
    //         ayatEnd: 46,
    //     },
    //     {
    //         id: 25,
    //         name: "Juz 25",
    //         surahCount: 5,
    //         surahStart: 41,
    //         ayatStart: 47,
    //         surahEnd: 45,
    //         ayatEnd: 37,
    //     },
    //     {
    //         id: 26,
    //         name: "Juz 26",
    //         surahCount: 6,
    //         surahStart: 46,
    //         ayatStart: 1,
    //         surahEnd: 51,
    //         ayatEnd: 30,
    //     },
    //     {
    //         id: 27,
    //         name: "Juz 27",
    //         surahCount: 7,
    //         surahStart: 51,
    //         ayatStart: 31,
    //         surahEnd: 57,
    //         ayatEnd: 29,
    //     },
    //     {
    //         id: 28,
    //         name: "Juz 28",
    //         surahCount: 9,
    //         surahStart: 58,
    //         ayatStart: 1,
    //         surahEnd: 66,
    //         ayatEnd: 12,
    //     },
    //     {
    //         id: 29,
    //         name: "Juz 29",
    //         surahCount: 11,
    //         surahStart: 67,
    //         ayatStart: 1,
    //         surahEnd: 77,
    //         ayatEnd: 50,
    //     },
    //     {
    //         id: 30,
    //         name: "Juz 30",
    //         surahCount: 37,
    //         surahStart: 78,
    //         ayatStart: 1,
    //         surahEnd: 114,
    //         ayatEnd: 6,
    //     },
    // ];


// REACT SELECT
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
            minWidth: "130px",
            maxWidth: "130px",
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
        fontSize: "0.875rem",
        background: state.isFocused || state.isSelected ? "#70A769" : "#FFF",
        color: state.isFocused || state.isSelected ? "#FFF" : "#000",
        ":hover": {
            background: "#E9FFE7",
            color: "#000",
        },
    }),
};