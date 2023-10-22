import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <>
            <Navbar />

            <div className="flex flex-col my-44 justify-center items-center">
                <p className="font-semibold font-poppins text-6xl mb-3">Ups!</p>
                <p className="mb-2">Halaman tidak ditemukan</p>
                <Link to="/" className="btn btn-primary">
                    Kembali ke beranda
                </Link>
            </div>

            <Footer />
        </>
    );
}
