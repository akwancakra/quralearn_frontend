import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Template() {
    return (
        <>
            <Navbar />

            <div className="p-2">
                <p className="font-semibold font-poppins text-lg">
                    Hello semua
                </p>
            </div>

            <Footer />
        </>
    );
}
