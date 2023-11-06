// LOCAL
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import memphisCircle from "../assets/images/assets/eclipse.png";
import { useEffect } from "react";

export default function Disclaimer() {
    useEffect(() => {
        document.title = "Disclaimer | Quralearn";
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Navbar />

            <div className="relative bg-primary-lgreen w-full py-16 text-center dark:bg-green-600 overflow-hidden">
                <div className="absolute left-24 top-9 z-0">
                    <div className="flex gap-1 mb-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                    </div>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                    </div>
                </div>

                <div className="absolute right-36 bottom-14 z-0">
                    <div className="flex gap-1 mb-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                    </div>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                        <div className="h-2 w-2 p-1 rounded-full bg-primary dark:bg-primary-lgreen" />
                    </div>
                </div>

                <div className="absolute left-32 -bottom-20 z-0">
                    <img
                        src={memphisCircle}
                        alt="eclipse memphis"
                        className="w-36"
                        draggable="false"
                    />
                </div>

                <p className="font-semibold font-poppins text-5xl text-green-700 dark:text-primary-ulgreen z-10">
                    DISCLAIMER
                </p>
            </div>

            <section className="container mx-auto my-14 p-2 overflow-x-hidden max-w-4xl">
                <h1 className="font-semibold font-poppins mb-2 text-2xl">
                    Quralearn
                </h1>

                <p className="mb-3">
                    Harap membaca disclaimer ini dengan seksama sebelum
                    menggunakan aplikasi Quralearn.
                </p>

                <div className="mb-3">
                    <h3>1. Informasi Umum</h3>
                    <p>
                        Quralearn adalah aplikasi yang menyediakan layanan
                        terkait dengan Al-Quran online. Aplikasi ini disediakan
                        atas dasar persetujuan pengguna terhadap ketentuan dan
                        kondisi yang tercantum dalam disclaimer ini.
                    </p>
                </div>

                <div className="mb-3">
                    <h3>2. Batasan Tanggung Jawab</h3>
                    <p>
                        Quralearn menyediakan informasi yang terkait dengan{" "}
                        sambung ayat, menghafal quran, tebak surah, fun facts,
                        dan quotes. Kami sudah usahakan semaksimal mungkin atas
                        kebenaran data dan informasi yang kami akan sajikan.
                    </p>
                </div>

                <div className="mb-3">
                    <h3>
                        3. Penggunaan <b>Sheikh Mishary Rashid</b> sebagai Acuan
                    </h3>
                    <p>
                        Quralearn menggunakan rekaman suara dan metode membaca
                        yang diambil sebagai acuan dari{" "}
                        <b>Sheikh Mishary Rashid Alafasy</b>, seorang qari
                        terkenal yang dikenal akan kualitas bacaan dan
                        keahliannya dalam membaca Al-Quran. Penggunaan Sheikh
                        Mishary Rashid sebagai acuan bertujuan untuk memberikan
                        pengalaman membaca dan mendengarkan yang baik kepada
                        pengguna.
                    </p>
                </div>

                <div className="mb-3">
                    <h3>4. Penggunaan Metode dan Kecepatan Membaca</h3>
                    <p>
                        Metode membaca dan kecepatan membaca yang digunakan
                        dalam aplikasi ini dirancang berdasarkan rata-rata
                        durasi dan kecepatan{" "}
                        <b>pembaca serta penghafal Al-Quran di Indonesia</b> dan
                        juga digabung dengan kecepatan membaca oleh{" "}
                        <b>Sheikh Mishary Rashid Alafasy</b>. Tujuan penggunaan
                        metode ini adalah untuk memberikan pengalaman membaca
                        Al-Quran yang sesuai dengan praktik dan kebiasaan
                        pengguna di Indonesia.
                    </p>
                </div>

                <div className="mb-3">
                    <h3>5. Penilaian Benar atau Salah Ayat</h3>
                    <p>
                        Pada fitur Sambung Ayat, hasil penilaian benar atau
                        salah atas jawaban yang diberikan oleh pengguna
                        didasarkan pada kesamaan antara teks jawaban yang
                        dihasilkan dari pengenalan suara dengan teks Ayat
                        Al-Quran yang ditargetkan. Aplikasi kami menetapkan{" "}
                        <b>batas minimal kesamaan</b> antara jawaban pengguna
                        dan teks Ayat Al-Quran <b>sebesar 80%</b> sebagai
                        standar kebenaran. Dengan pendekatan ini, kami berusaha
                        untuk memberikan penilaian seakurat mungkin dalam
                        menilai kualitas jawaban pengguna, yang membantu dalam
                        proses penghafalan Al-Quran.
                    </p>
                </div>

                <p className="mb-3">
                    Dengan mengakses atau menggunakan aplikasi Quralearn, Anda
                    dianggap telah membaca, memahami, dan menyetujui disclaimer
                    ini. Jika Anda tidak menyetujui disclaimer ini, harap
                    berhenti menggunakan aplikasi ini.
                </p>

                <p className="mb-3">
                    Terima kasih atas perhatiannya. Semoga aplikasi Quralearn
                    bermanfaat bagi Anda.
                </p>

                <div>
                    <em>
                        Hormat kami,
                        <br />
                        Pengembang aplikasi quralearn
                        <ul>
                            <li>1. Akbar Wira Nugraha</li>
                            <li>2. Akwan Cakra</li>
                            <li>3. Krisna Santosa</li>
                        </ul>
                    </em>
                </div>

                {/* <div className="mt-5">
                    <p>
                        <strong>Versi Terakhir:</strong> -
                    </p>
                    <p>
                        <strong>Terakhir Diperbarui:</strong> -
                    </p>
                </div> */}
            </section>

            <Footer />
        </>
    );
}
