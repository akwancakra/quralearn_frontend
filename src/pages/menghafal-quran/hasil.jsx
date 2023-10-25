import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReactiveVar } from "@apollo/client";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import axios from "axios";

// LOCAL COMPS
import { selectedDataVar } from "../../assets/js/selectedDataState";
import { checkAuthVar } from "../../assets/js/authState";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ShareModal from "../../components/modals/ShareModal";
import bgMenghafalQuran from "../../assets/images/assets/bg-menghafal-quran.png";
import surahList from "../../assets/json/L_surahList.json";
import { apiBackendUrl } from "../../env";
import CustomOverlay from "../../components/CustomOverlay";
import DonateModal from "../../components/modals/DonateModal";

export default function MenghafalQuranHasil() {
    const [isLoading, setIsLoading] = useState(false);

    const [modalDonateVisible, setModalDonateVisible] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const [authData, setAuthData] = useState(null);
    const [title, setTitle] = useState("TBD");
    const [duration, setDuration] = useState("TBD");
    const [message, setMessage] = useState(null);

    const checkAuthenticate = useReactiveVar(checkAuthVar);
    const selectedDatas = useReactiveVar(selectedDataVar);
    const navigate = useNavigate();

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

    const getMaxDisplayItems = () => {
        return selectedDatas?.type == "surah" ? 4 : 8;
    };

    const truncateAndJoin = (data, maxItems) => {
        if (data.length <= maxItems) {
            if (selectedDatas?.type == "juz") {
                return data.map((item) => "Juz " + item[0]?.id).join(", ");
            }
            return data.map((item) => item.nama).join(", ");
        } else {
            let truncatedNames;
            const truncatedData = data.slice(0, maxItems);
            if (selectedDatas?.type == "juz") {
                truncatedNames = truncatedData
                    .map((item) => item[0]?.id)
                    .join(", ");
            } else {
                truncatedNames = truncatedData
                    .map((item) => item.nama)
                    .join(", ");
            }
            return truncatedNames + " ...";
        }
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

    const getWholeDuration = (start, end) => {
        const timeDifference = new Date(end) - new Date(start);

        // Menghitung jam, menit, dan detik dari perbedaan waktu
        const hours = Math.floor(timeDifference / 3600000); // 1 jam = 3600000 milidetik
        const minutes = Math.floor((timeDifference % 3600000) / 60000); // 1 menit = 60000 milidetik
        const seconds = Math.floor((timeDifference % 60000) / 1000); // 1 detik = 1000 milidetik

        // Membuat format waktu
        let formattedTime = "";
        if (hours > 0) {
            formattedTime = `${hours} Jam ${minutes} Menit`;
        } else if (minutes > 0) {
            formattedTime = `${minutes} Menit ${seconds} Detik`;
        } else {
            formattedTime = `${seconds} Detik`;
        }

        return formattedTime;
    };

    const getStartAndEndTime = (data) => {
        // Mendapatkan quizStart dari data pertama
        const firstData = data[0];
        const quizStart = firstData?.quizStart;

        // Mendapatkan quizEnd dari data terakhir
        const lastData = data[data.length - 1];
        const quizEnd = lastData?.quizEnd;

        return getWholeDuration(quizStart, quizEnd);
    };

    const handleDownloadClick = () => {
        // Mengambil elemen gambar latar belakang
        const backgroundImage = new Image();
        backgroundImage.src = bgMenghafalQuran;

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

            context.font = 'bold 60px "poppins", sans-serif';
            context.fillStyle = "white";
            context.textAlign = "center";
            context.textBaseline = "top";

            const textTitle = title;
            const textDuration = duration;
            const textDate = getLocalDate(selectedDatas?.quizStart);

            const x = width / 2; // Posisi horizontal tengah
            const yT = 390; // Margin atas
            const yD = 930;
            const yDt = 1365;
            const maxWidth = width - 40; // Lebar maksimum

            // Menggambar teks dengan word break
            drawTextWithWordBreak(textTitle, x, yT, maxWidth, 70);
            drawTextWithWordBreak(textDuration, x, yD, maxWidth, 70);

            context.font = '40px "poppins", sans-serif';
            drawTextWithWordBreak(textDate, x, yDt, maxWidth, 50);

            // Mengonversi canvas menjadi gambar
            const dataURL = canvas.toDataURL("image/png");

            // Buat elemen tautan unduhan yang disembunyikan
            const downloadLink = document.createElement("a");
            downloadLink.href = dataURL;
            downloadLink.download = "menghafal-quranku.png"; // Nama file unduhan
            downloadLink.style.display = "none";

            // Menambahkan elemen tautan ke body
            document.body.appendChild(downloadLink);

            // Klik tautan unduhan untuk memulai unduhan otomatis
            downloadLink.click();

            // Hapus elemen tautan setelah selesai
            document.body.removeChild(downloadLink);
        };
    };

    const lewatHandler = async () => {
        setIsLoading(true);
        const res = await saveData();
        setIsLoading(false);

        if (res) {
            localStorage.removeItem("selectedData");
            selectedDataVar(null);

            navigate("/menghafal-quran");
        }
    };

    const saveData = async () => {
        try {
            const rightTitle =
                selectedDatas?.data.length > 1 || selectedDatas?.type == "juz"
                    ? "Selesai"
                    : "Ayat " +
                      selectedDatas?.data[0].ayatStart +
                      "-" +
                      selectedDatas?.data[0].ayatEnd;

            if (authData?.isLoggedIn) {
                const formData = {
                    judul: title,
                    durasi: duration,
                    judul_kanan: rightTitle,
                };

                await axios.post(
                    `${apiBackendUrl}/api/v1/quran/hafalan`,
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
                if (title && duration) {
                    // Mengambil data lama dari localStorage (jika ada)
                    const oldData =
                        JSON.parse(localStorage.getItem("menghafal-quran")) ||
                        [];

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
                        rightTitle,
                        duration,
                        date,
                    };

                    // Menggabungkan data lama dengan data baru
                    oldData.push(newData);

                    // Menyimpan data yang sudah digabungkan kembali ke localStorage
                    localStorage.setItem(
                        "menghafal-quran",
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
        document.title = "Menghafal Qur'an | QuraLearn";

        // SHOW DONATE MODAL
        showModalDonate();

        setIsLoading(true);
        const titleNew =
            selectedDatas?.data?.length > 0
                ? selectedDatas?.type == "surah"
                    ? truncateAndJoin(selectedDatas?.data, getMaxDisplayItems())
                    : selectedDatas?.type == "juz"
                    ? truncateAndJoin(selectedDatas?.data, getMaxDisplayItems())
                    : "Belum memilih"
                : "Belum memilih";
        setTitle(titleNew);
        setDuration(
            getWholeDuration(selectedDatas?.quizStart, selectedDatas?.quizEnd)
        );
        setIsLoading(false);
    }, []);

    useEffect(() => {
        if (checkAuthenticate) {
            setAuthData(checkAuthenticate);
            console.log(checkAuthenticate);
        }
    }, [checkAuthenticate]);

    return (
        <>
            <CustomOverlay visible={isLoading} />
            <Navbar />

            <section className="container mx-auto mb-4 mt-14 p-2 sm:mb-6 max-w-4xl">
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
                    {isLoading ? (
                        <>
                            <Skeleton className="w-full h-64" />
                        </>
                    ) : (
                        <div className="overflow-x-scroll overflow-hidden rounded-lg border border-gray-300 sm:overflow-x-hidden mb-5 dark:border-gray-500">
                            <table className="table sm:table-fixed">
                                {/* head */}
                                <thead>
                                    <tr>
                                        <th className="text-base px-8">
                                            {selectedDatas?.type == "surah"
                                                ? "Surah"
                                                : "Juz"}
                                        </th>
                                        <th className="text-base px-4">
                                            Durasi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-center">
                                    {selectedDatas?.data?.map((data, key) => (
                                        <tr key={key}>
                                            <td colSpan="2">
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
                                                                        {selectedDatas?.type ==
                                                                        "surah"
                                                                            ? "Surah"
                                                                            : "Juz"}
                                                                    </th>
                                                                    <th className="text-base">
                                                                        Durasi
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td className="font-semibold">
                                                                        {selectedDatas?.type ==
                                                                        "juz"
                                                                            ? "Juz " +
                                                                              data[0]
                                                                                  ?.id
                                                                            : getSurahName(
                                                                                  data?.id
                                                                              )}
                                                                    </td>
                                                                    <td className="font-semibold">
                                                                        {selectedDatas?.type ==
                                                                        "surah"
                                                                            ? getWholeDuration(
                                                                                  data?.quizStart,
                                                                                  data?.quizEnd
                                                                              )
                                                                            : getStartAndEndTime(
                                                                                  data
                                                                              )}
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
                                                                    {selectedDatas?.type ==
                                                                        "juz" && (
                                                                        <th className="text-sm">
                                                                            Surah
                                                                        </th>
                                                                    )}
                                                                    <th className="text-sm">
                                                                        Ayat
                                                                    </th>
                                                                    <th className="text-sm">
                                                                        Durasi
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {selectedDatas?.type ==
                                                                "surah"
                                                                    ? data?.ayats?.map(
                                                                          (
                                                                              ayat,
                                                                              key
                                                                          ) => (
                                                                              <tr
                                                                                  key={
                                                                                      key
                                                                                  }
                                                                              >
                                                                                  <td>
                                                                                      {
                                                                                          ayat.number
                                                                                      }
                                                                                  </td>
                                                                                  <td>
                                                                                      {getWholeDuration(
                                                                                          ayat?.quizStart,
                                                                                          ayat?.quizEnd
                                                                                      )}
                                                                                  </td>
                                                                              </tr>
                                                                          )
                                                                      )
                                                                    : data?.length >
                                                                          0 &&
                                                                      data?.map(
                                                                          (
                                                                              surah,
                                                                              key
                                                                          ) => (
                                                                              <tr
                                                                                  key={
                                                                                      key
                                                                                  }
                                                                              >
                                                                                  <td>
                                                                                      {getSurahName(
                                                                                          surah.surahId
                                                                                      )}
                                                                                  </td>
                                                                                  <td>
                                                                                      {surah.ayatStart +
                                                                                          "-" +
                                                                                          surah.ayatEnd}
                                                                                  </td>
                                                                                  <td>
                                                                                      {getWholeDuration(
                                                                                          surah.quizStart,
                                                                                          surah.quizEnd
                                                                                      )}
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
                    )}
                </div>
                {isLoading ? (
                    <>
                        <Skeleton className="w-full h-64" />
                    </>
                ) : (
                    <div className="border border-gray-300 rounded-md px-6 py-4 mb-3 sm:mb-5 dark:border-gray-500">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-xs sm:text-sm">Pengguna</p>
                                <p className="font-semibold font-poppins text-sm sm:text-lg">
                                    {title}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs sm:text-sm text-end">
                                    {selectedDatas?.quizStart
                                        ? getLocalDate(selectedDatas?.quizStart)
                                        : "Tanggal tidak valid"}
                                </p>
                                <p className="text-end">
                                    {selectedDatas?.data.length > 1 ||
                                    selectedDatas?.type == "juz"
                                        ? "Selesai"
                                        : "Ayat " +
                                          selectedDatas?.data[0].ayatStart +
                                          "-" +
                                          selectedDatas?.data[0].ayatEnd}
                                </p>
                            </div>
                        </div>
                        <div className="divider" />
                        <div>
                            <p>Rangkuman</p>
                            <div className="sm:flex justify-around items-center mb-3">
                                <div className="text-center my-5 sm:my-0">
                                    <p className="text-sm">Durasi</p>
                                    <p className="font-semibold font-poppins text-primary-green text-4xl dark:text-primary-lgreen">
                                        {duration}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                <div className="flex justify-center items-center gap-2">
                    <p className="font-semibold">Bagikan</p>
                    <button
                        onClick={showModal}
                        className="btn bg-primary-ulgreen text-primary py-3 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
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
                    title="[📖Quralearn%20menghafal%20quran]"
                    text={`Aku%20habis%20menghafal%20quran%20dengan%20fitur%20yang%20keren%20nih!%0a%0aBerikut%20hasil%20aku%0a${title}%0aDurasi%0a${duration}%0a%0aMari%20menghafal%20quran%20yuk`}
                />
            )}

            <Footer />
        </>
    );
}

// EXPORT IMAGE
// const handleDownloadClick = () => {
//     // Mengambil elemen gambar latar belakang
//     const backgroundImage = new Image();
//     backgroundImage.src = bgMenghafalQuran;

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
//         const textDuration = duration;
//         const textDate = getLocalDate(selectedDatas?.quizStart);

//         const x = width / 2; // Posisi horizontal tengah
//         const yT = 390; // Margin atas
//         const yD = 930;
//         const yDt = 1365;

//         context.fillText(textTitle, x, yT);
//         context.fillText(textDuration, x, yD);

//         context.font = '40px "poppins", sans-serif'; // Font dan ukuran teks
//         context.fillText(textDate, x, yDt);

//         // Mengonversi canvas menjadi gambar
//         const dataURL = canvas.toDataURL("image/png");

//         // Buat elemen tautan unduhan yang disembunyikan
//         const downloadLink = document.createElement("a");
//         downloadLink.href = dataURL;
//         downloadLink.download = "menghafal-quran.png"; // Nama file unduhan
//         downloadLink.style.display = "none";

//         // Menambahkan elemen tautan ke body
//         document.body.appendChild(downloadLink);

//         // Klik tautan unduhan untuk memulai unduhan otomatis
//         downloadLink.click();

//         // Hapus elemen tautan setelah selesai
//         document.body.removeChild(downloadLink);
//     };
// };

// Fungsi untuk menghapus seluruh data selectedDatas pada useReactiveVar dan localStorage
