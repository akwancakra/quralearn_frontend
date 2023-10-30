import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useReactiveVar } from "@apollo/client";
import axios from "axios";

// LOCAL COMPS
import { selectedDataVar } from "../../assets/js/selectedDataState";
import { checkAuthVar } from "../../assets/js/authState";
import bgTebakSurah from "../../assets/images/assets/bg-tebak-surah.png";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ShareModal from "../../components/modals/ShareModal";
import surahList from "../../assets/json/L_surahList.json";
import { apiBackendUrl } from "../../env";
import CustomOverlay from "../../components/CustomOverlay";
import DonateModal from "../../components/modals/DonateModal";

export default function TebakSurahHasil() {
    const [isLoading, setIsLoading] = useState(false);

    const [modalDonateVisible, setModalDonateVisible] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [title, setTitle] = useState("TBD");
    const [resultDatas, setResultDatas] = useState([]);
    const [finalResults, setFinalResults] = useState([]);
    const [allSpeed, setAllSpeed] = useState("TBD");

    const [authData, setAuthData] = useState(null);
    const [message, setMessage] = useState(null);

    const checkAuthenticate = useReactiveVar(checkAuthVar);
    const selectedDatas = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();
    const location = useLocation();
    const receivedData = location.state;

    // SHOWING MODAL
    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const showModalDonate = () => {
        setModalDonateVisible(true);
    };

    const hideModalDonate = () => {
        setModalDonateVisible(false);
    };

    // Fungsi untuk mengelompokkan data resultDatas
    const groupAyatByJuz = () => {
        const groupedAyat = [];

        selectedDatas.data.forEach((range) => {
            const group = resultDatas.filter((ayat) => ayat.juzId == range.id);

            // Menghitung jumlah ayat yang benar (correct) dan salah (incorrect)
            const correctAyat = group.filter((ayat) => ayat.correct).length;
            const wrongAyat = group.filter((ayat) => !ayat.correct).length;

            const juzLabel = range.id; // Menggunakan range.id sebagai label nomor juz

            // Menambahkan kecepatan per ayat ke masing-masing ayat dalam grup
            group.forEach((ayat) => {
                ayat.speed = getAyatSpeed(ayat);
            });

            groupedAyat.push({
                juz: juzLabel,
                correctAyat, // Menambahkan jumlah ayat benar
                wrongAyat, // Menambahkan jumlah ayat salah
                data: group,
            });
        });

        // Ayat yang tidak termasuk dalam range tertentu (surahStart - surahEnd)
        const ungroupedAyat = resultDatas.filter((ayat) => {
            return !selectedDatas.data.some(
                (range) =>
                    ayat.surahId >= range.surahStart &&
                    ayat.surahId <= range.surahEnd
            );
        });

        // Menambahkan data yang tidak termasuk dalam range
        if (ungroupedAyat.length > 0) {
            groupedAyat.push(ungroupedAyat);
        }

        return groupedAyat;
    };

    // GETTING SPEED COMPLETENESS
    const getWholeSpeed = () => {
        let speed = "";

        const ket = [];
        finalResults?.map((surah) => {
            ket.push(getJuzSpeed(surah?.data));
        });

        // Menghitung nilai numerik untuk setiap keterangan
        const numericValues = ket.map((keterangan) => {
            switch (keterangan) {
                case "Sangat baik":
                    return 4;
                case "Baik":
                    return 3;
                case "Cukup baik":
                    return 2;
                case "Buruk":
                    return 1;
                default:
                    return 0; // Nilai default jika keterangan tidak dikenali
            }
        });

        // Menghitung rata-rata
        const sum = numericValues.reduce((total, value) => total + value, 0);
        const average = sum / numericValues.length;

        console.log(finalResults, ket, sum, average);

        // Menentukan keterangan berdasarkan rata-rata
        if (average >= 3.5) {
            speed = "Sangat baik";
        } else if (average >= 2.5) {
            speed = "Baik";
        } else if (average >= 1.5) {
            speed = "Cukup baik";
        } else {
            speed = "Buruk";
        }
        // Menghitung selisih waktu dalam menit
        // const quizStart = new Date(selectedDatas.quizStart);
        // const quizEnd = new Date(selectedDatas.quizEnd);
        // const timeDifference = (quizEnd - quizStart) / (1000 * 60); // Menyatakan selisih waktu dalam menit

        // // Menghitung kecepatan
        // let speed = "";
        // if (timeDifference <= 1.5 * selectedDatas.data.length) {
        //     speed = "Sangat baik";
        // } else if (timeDifference <= 2 * selectedDatas.data.length) {
        //     speed = "Baik";
        // } else if (timeDifference <= 2.5 * selectedDatas.data.length) {
        //     speed = "Cukup baik";
        // } else {
        //     speed = "Kurang";
        // }

        setAllSpeed(speed);
    };

    const getJuzSpeed = (data) => {
        // Menghitung selisih waktu dalam menit
        if (data?.length > 0) {
            // const quizStart = new Date(data[0].quizStart);
            // const quizEnd = new Date(data[data.length - 1].quizEnd);
            // const timeDifference = (quizEnd - quizStart) / (1000 * 60); // Menyatakan selisih waktu dalam menit

            // // Menghitung kecepatan
            // if (timeDifference <= 1.5) {
            //     return "Sangat baik";
            // } else if (timeDifference <= 2) {
            //     return "Baik";
            // } else if (timeDifference <= 2.5) {
            //     return "Cukup baik";
            // } else {
            //     return "Kurang";
            // }
            const ket = [];
            data.map((ayat) => {
                ket.push(getAyatSpeed(ayat));
            });

            // Menghitung nilai numerik untuk setiap keterangan
            const numericValues = ket.map((keterangan) => {
                switch (keterangan) {
                    case "Sangat baik":
                        return 4;
                    case "Baik":
                        return 3;
                    case "Cukup baik":
                        return 2;
                    case "Buruk":
                        return 1;
                    default:
                        return 0; // Nilai default jika keterangan tidak dikenali
                }
            });

            // Menghitung rata-rata
            const sum = numericValues.reduce(
                (total, value) => total + value,
                0
            );
            const average = sum / numericValues.length;

            // Menentukan keterangan berdasarkan rata-rata
            if (average >= 3.5) {
                return "Sangat baik";
            } else if (average >= 2.5) {
                return "Baik";
            } else if (average >= 1.5) {
                return "Cukup baik";
            } else {
                return "Buruk";
            }
        }
        return "TBD";
    };

    const getAyatSpeed = (ayat) => {
        // Menghitung selisih waktu dalam menit
        const quizStart = new Date(ayat.quizStart);
        const quizEnd = new Date(ayat.quizEnd);
        const elapsedSeconds = (quizEnd - quizStart) / (1000 * 60); // Menyatakan selisih waktu dalam menit

        // Menghitung kecepatan
        // console.log(ayat, quizStart, quizEnd);
        let speed;
        if (elapsedSeconds >= 1 && elapsedSeconds <= 2) {
            speed = "Baik";
        } else if (elapsedSeconds < 1) {
            speed = "Sangat baik";
        } else if (elapsedSeconds >= 3 && elapsedSeconds <= 5) {
            speed = "Cukup baik";
        } else {
            speed = "Buruk";
        }

        return speed;
    };

    const getKetepatanKeterangan = () => {
        let correctAyat = 0;
        let wrongAyat = 0;

        finalResults.forEach((juz) => {
            correctAyat += juz.correctAyat;
            wrongAyat += juz.wrongAyat;
        });

        const totalAyat = correctAyat + wrongAyat;
        const accuracy = correctAyat / totalAyat;

        let ketepatan = "";

        if (accuracy >= 0.9) {
            ketepatan = "Sangat baik";
        } else if (accuracy >= 0.7) {
            ketepatan = "Baik";
        } else if (accuracy >= 0.5) {
            ketepatan = "Cukup";
        } else {
            ketepatan = "Kurang";
        }

        return ketepatan;
    };

    const getLocalDate = (date) => {
        return new Date(date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const getSurahName = (surahId) => {
        const surah = surahList.find((item) => item.surahId == surahId);
        return surah.name;
    };

    // Fungsi untuk menghapus seluruh data selectedDatas pada useReactiveVar dan localStorage
    const lewatHandler = async () => {
        setIsLoading(true);
        const res = await saveData();
        setIsLoading(false);

        if (res) {
            localStorage.removeItem("selectedData");
            selectedDataVar(null);

            navigate("/tebak-surah");
        }
    };

    const saveData = async () => {
        try {
            const description = getKetepatanKeterangan();

            if (authData?.isLoggedIn) {
                const formData = {
                    judul: title,
                    kecepatan: allSpeed,
                    ketepatan: description,
                    tipe: "TEBAK_SURAH",
                };

                await axios.post(
                    `${apiBackendUrl}/api/v1/quran/kuis`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${authData?.access_token}`,
                            "Content-Type": "application/json",
                            "ngrok-skip-browser-warning": true,
                        },
                    }
                );
            } else {
                if (title && allSpeed) {
                    // Mengambil data lama dari localStorage (jika ada)
                    const oldData =
                        JSON.parse(localStorage.getItem("tebak-surah")) || [];

                    // Mencari ID yang belum digunakan
                    let newId = 1;
                    while (oldData.some((item) => item.id === newId)) {
                        newId++;
                    }

                    // Membuat objek data baru dengan ID yang unik
                    const date = getLocalDate(selectedDatas?.quizStart);
                    const newData = {
                        id: newId,
                        title,
                        allSpeed,
                        description,
                        date,
                    };

                    // Menggabungkan data lama dengan data baru
                    oldData.push(newData);

                    // Menyimpan data yang sudah digabungkan kembali ke localStorage
                    localStorage.setItem(
                        "tebak-surah",
                        JSON.stringify(oldData)
                    );
                }
            }

            return true;
        } catch (err) {
            console.error("Terjadi kesalahan:", err);
            setMessage(err?.response?.data?.detail || err.message);
            return false;
        }
    };

    useEffect(() => {
        document.title = "Tebak surah | QuraLearn";

        // SHOW DONATE MODAL
        showModalDonate();

        if (receivedData) {
            // console.log(receivedData.currentAyat, selectedDatas);
            setResultDatas(receivedData.currentAyat);
            setTitle(receivedData.title);
        }
    }, []);

    useEffect(() => {
        if (receivedData) {
            const groupedAyatByJuz = groupAyatByJuz();
            setFinalResults(groupedAyatByJuz);
            // console.log(groupedAyatByJuz, resultDatas);
            getWholeSpeed();
        }
    }, [resultDatas]);

    useEffect(() => {
        if (checkAuthenticate) {
            setAuthData(checkAuthenticate);
        }
    }, [checkAuthenticate]);

    const handleDownloadClick = () => {
        // Mengambil elemen gambar latar belakang
        const backgroundImage = new Image();
        backgroundImage.src = bgTebakSurah;

        backgroundImage.onload = () => {
            // Mendapatkan dimensi gambar latar belakang
            const width = backgroundImage.width;
            const height = backgroundImage.height;

            // Membuat canvas dengan dimensi yang sesuai
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext("2d");

            // Menggambar gambar latar belakang ke canvas
            context.drawImage(backgroundImage, 0, 0, width, height);

            // Fungsi untuk menggambar teks dengan word break
            const drawTextWithWordBreak = (
                text,
                x,
                y,
                maxWidth,
                lineHeight
            ) => {
                const words = text.split(" ");
                let line = "";

                for (let n = 0; n < words.length; n++) {
                    const testLine = line + words[n] + " ";
                    const metrics = context.measureText(testLine);
                    const testWidth = metrics.width;

                    if (testWidth > maxWidth && n > 0) {
                        context.fillText(line, x, y);
                        line = words[n] + " ";
                        y += lineHeight;
                    } else {
                        line = testLine;
                    }
                }

                context.fillText(line, x, y);
            };

            context.font = 'bold 50px "poppins", sans-serif';
            context.fillStyle = "white";
            context.textAlign = "center";
            context.textBaseline = "top";

            const textTitle = title;
            const textSpeed = allSpeed;
            const textDescription = getKetepatanKeterangan();
            const textDate = getLocalDate(selectedDatas?.quizStart);

            const x = width / 2;
            const yT = 290;
            const yS = 605;
            const yD = 785;
            const yDt = 1010;
            const maxWidth = width - 40; // Lebar maksimum

            // Menggambar teks dengan word break
            drawTextWithWordBreak(textTitle, x, yT, maxWidth, 70);
            drawTextWithWordBreak(textDescription, x, yS, maxWidth, 70);
            drawTextWithWordBreak(textSpeed, x, yD, maxWidth, 70);

            context.font = '35px "poppins", sans-serif';
            drawTextWithWordBreak(textDate, x, yDt, maxWidth, 50);

            // Mengonversi canvas menjadi gambar
            const dataURL = canvas.toDataURL("image/png");

            // Buat elemen tautan unduhan yang disembunyikan
            const downloadLink = document.createElement("a");
            downloadLink.href = dataURL;
            downloadLink.download = "tebak-suraku.png"; // Nama file unduhan
            downloadLink.style.display = "none";

            // Menambahkan elemen tautan ke body
            document.body.appendChild(downloadLink);

            // Klik tautan unduhan untuk memulai unduhan otomatis
            downloadLink.click();

            // Hapus elemen tautan setelah selesai
            document.body.removeChild(downloadLink);
        };
    };

    window.addEventListener("beforeunload", function (e) {
        // Munculkan pesan peringatan
        e.returnValue = "Apakah Anda yakin ingin meninggalkan halaman ini?";
    });

    return (
        <>
            <CustomOverlay visible={isLoading} />
            <Navbar />

            <section className="container mx-auto mb-6 mt-14 p-2 max-w-4xl">
                <div className="flex-col flex justify-between items-center sm:items-start sm:flex-row">
                    <div />
                    <div className="text-center flex flex-col items-center mb-2 sm:mb-5">
                        <p className="font-poppins font-semibold max-w-3xl text-2xl md:text-4xl">
                            {title}
                        </p>
                        <p className="text-primary-green dark:text-primary-lgreen">
                            Selesai
                        </p>
                    </div>
                    <button
                        className="btn btn-primary text-white py-2 px-3 mb-5 text-sm w-fit h-fit min-h-fit sm:mb-0"
                        type="button"
                        onClick={lewatHandler}
                    >
                        Lewati & simpan
                    </button>
                </div>

                {message && (
                    <div
                        className="px-4 py-3 w-full mb-5 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-0 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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
                )}

                <div>
                    <p className="font-poppins font-semibold text-xl mb-3">
                        Rangkuman
                    </p>
                    <div className="overflow-x-scroll overflow-hidden rounded-lg border border-gray-300 sm:overflow-x-hidden mb-5 dark:border-gray-500">
                        <table className="table sm:table-fixed">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th className="text-base">Juz</th>
                                    <th className="text-base">Kecepatan</th>
                                    <th className="text-base">Jwb. benar</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* ITERASI PER-JUZ */}
                                {finalResults?.map((data, key) => (
                                    <tr key={key}>
                                        <td colSpan="3">
                                            <div className="collapse rounded-none border-none p-0">
                                                <input
                                                    type="radio"
                                                    name="juz-accordion"
                                                    className="h-10 min-h-0 peer"
                                                />
                                                <div className="collapse-title p-0 min-h-0 h-fit peer-checked:bg-primary-lgreen dark:peer-checked:bg-primary">
                                                    <table className="table sm:table-fixed">
                                                        <thead className="hidden">
                                                            <tr>
                                                                <th className="text-base">
                                                                    Juz
                                                                </th>
                                                                <th className="text-base">
                                                                    Ketepatan
                                                                </th>
                                                                <th className="text-base">
                                                                    Jwb. benar
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td className="font-semibold">
                                                                    {"Juz " +
                                                                        data.juz}
                                                                </td>
                                                                <td className="font-semibold">
                                                                    {getJuzSpeed(
                                                                        data?.data
                                                                    )}
                                                                </td>
                                                                <td className="font-semibold">
                                                                    {
                                                                        data.correctAyat
                                                                    }
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                {/* ITERASI PER-AYAT */}
                                                <div className="collapse-content p-0">
                                                    <table className="table sm:table-fixed">
                                                        <thead>
                                                            <tr>
                                                                <th className="text-sm">
                                                                    Surah
                                                                </th>
                                                                <th className="text-sm">
                                                                    Ayat
                                                                </th>
                                                                <th className="text-sm">
                                                                    Ketepatan
                                                                </th>
                                                                <th className="text-sm">
                                                                    Kecepatan
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {data?.data?.map(
                                                                (ayat, key) => (
                                                                    <tr
                                                                        key={
                                                                            key
                                                                        }
                                                                    >
                                                                        <td>
                                                                            {getSurahName(
                                                                                ayat.surahId
                                                                            )}
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                ayat.number
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            {ayat.correct
                                                                                ? "Benar"
                                                                                : "Salah"}
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                ayat.speed
                                                                            }
                                                                        </td>
                                                                    </tr>
                                                                )
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="border border-gray-300 rounded-md px-6 py-4 mb-5 dark:border-gray-500">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-xs sm:text-sm">Pengguna</p>
                            <p className="font-semibold font-poppins text-sm sm:text-lg">
                                {title}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs sm:text-sm text-end">
                                {selectedDatas?.quizStart
                                    ? getLocalDate(selectedDatas.quizStart)
                                    : "Tanggal tidak valid"}
                            </p>

                            <p className="font-semibold font-poppins text-sm sm:text-lg text-end">
                                Selesai
                            </p>
                        </div>
                    </div>
                    <div className="divider" />
                    <div>
                        <p>Rangkuman</p>
                        <div className="sm:flex justify-around items-center mb-3">
                            <div className="text-center my-5 sm:my-0">
                                <p className="text-sm">Kecepatan</p>
                                <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                    {allSpeed}
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm">Ketepatan</p>
                                <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                    {getKetepatanKeterangan()}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-2">
                    <p className="font-semibold">Bagikan</p>
                    <button
                        onClick={showModal}
                        className="btn bg-primary-ulgreen text-primary py-3 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 text-primary-green dark:text-gray-300"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z"
                            />
                        </svg>
                    </button>
                </div>
            </section>

            {!modalVisible && modalDonateVisible && (
                <DonateModal hideModal={hideModalDonate} />
            )}

            {!modalDonateVisible && modalVisible && (
                <ShareModal
                    hideModal={hideModal}
                    handleDownloadClick={handleDownloadClick}
                    title="[📖Quralearn%20tebak%20surah]"
                    text={`Aku%20habis%20bermain%20tebak%20surah%20nih!%0a%0aBerikut%20hasil%20aku%0a${title}%0aKecepatan%0a${allSpeed}%0a%0aKetepatan%0a${getKetepatanKeterangan()}%0a%0aMari%20bermain%20tebak%20surah%20yukk`}
                />
            )}

            <Footer />
        </>
    );
}

// EXPORT IMGAE
// const handleDownloadClick = () => {
//     // Mengambil elemen gambar latar belakang
//     const backgroundImage = new Image();
//     backgroundImage.src = bgTebakSurah;

//     backgroundImage.onload = () => {
//         // Mendapatkan dimensi gambar latar belakang
//         const width = backgroundImage.width;
//         const height = backgroundImage.height;

//         // Membuat canvas dengan dimensi yang sesuai
//         const canvas = document.createElement("canvas");
//         canvas.width = width;
//         canvas.height = height;
//         const context = canvas.getContext("2d");

//         // Menggambar gambar latar belakang ke canvas
//         context.drawImage(backgroundImage, 0, 0, width, height);

//         // Menggambar teks atau elemen lainnya ke canvas
//         context.font = 'bold 60px "poppins", sans-serif'; // Font dan ukuran teks
//         context.fillStyle = "white"; // Warna teks
//         context.textAlign = "center"; // Posisi horizontal tengah
//         context.textBaseline = "top"; // Posisi vertikal atas (margin atas)

//         const textTitle = title;
//         const textSpeed = allSpeed;
//         const textDescription = getKetepatanKeterangan();
//         const textDate = getLocalDate(selectedDatas?.quizStart);

//         const x = width / 2; // Posisi horizontal tengah
//         const yT = 390; // Margin atas
//         const yS = 820;
//         const yD = 1050;
//         const yDt = 1365;

//         context.fillText(textTitle, x, yT);
//         context.fillText(textDescription, x, yD);
//         context.fillText(textSpeed, x, yS);

//         context.font = '40px "poppins", sans-serif'; // Font dan ukuran teks
//         context.fillText(textDate, x, yDt);

//         // Mengonversi canvas menjadi gambar
//         const dataURL = canvas.toDataURL("image/png");

//         // Buat elemen tautan unduhan yang disembunyikan
//         const downloadLink = document.createElement("a");
//         downloadLink.href = dataURL;
//         downloadLink.download = "tebak-surahku.png"; // Nama file unduhan
//         downloadLink.style.display = "none";

//         // Menambahkan elemen tautan ke body
//         document.body.appendChild(downloadLink);

//         // Klik tautan unduhan untuk memulai unduhan otomatis
//         downloadLink.click();

//         // Hapus elemen tautan setelah selesai
//         document.body.removeChild(downloadLink);
//     };
// };
