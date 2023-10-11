import React, { useEffect } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";

// ASSETS
import backgroundCta from "../../assets/images/quran_bg.jpg";

export default function FunFacts() {
    useEffect(() => {
        document.title = "Fun facts | QuraLearn";
    }, []);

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
                    <div className="mb-2">
                        <p className="text-white font-poppins font-semibold text-2xl md:text-4xl">
                            Fun Facts Keislaman
                        </p>
                    </div>
                    <p className="text-gray-300 mb-3">
                        Fitur ini menyediakan ilmu-ilmu yang mungkin anda belum
                        mengetahui sebelumnya.
                    </p>
                    <div className="flex justify-center items-center gap-2 mb-6">
                        <Link
                            to="/fun-facts/detil"
                            className="btn btn-primary text-white py-2 px-3 text-sm h-fit min-h-fit"
                        >
                            Mulai
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
