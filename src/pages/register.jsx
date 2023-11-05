import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { toast } from "sonner";

// ASSETS
import { apiBackendUrl } from "../env";
import backgroundCta from "../assets/images/aesthetic_bg.jpg";

const validationSchema = Yup.object().shape({
    username: Yup.string()
        .required("Username wajib diisi")
        .min(3, "Username harus terdiri dari minimal 3 karakter")
        .max(20, "Username tidak boleh lebih dari 20 karakter"),
    password: Yup.string().required("Password wajib diisi"),
    // .min(8, "Password harus terdiri dari minimal 8 karakter"),
    // .matches(
    //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    //     "Password harus mengandung setidaknya satu huruf kecil, satu huruf besar, satu angka, dan satu karakter khusus"
    // ),
    passwordConfirmation: Yup.string()
        .oneOf(
            [Yup.ref("password"), null],
            "Konfirmasi password harus sama dengan password"
        )
        .required("Konfirmasi password wajib diisi"),
});

export default function Register() {
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Buat akun | QuraLearn";
    }, []);

    const formik = useFormik({
        initialValues: {
            username: "",
            fullName: "John Doe",
            password: "",
            passwordConfirmation: "",
        },
        validationSchema,
        onSubmit: async (values) => {
            setIsLoading(true);
            try {
                const apiUrl = `${apiBackendUrl}/api/v1/auth/register`;

                const registData = {
                    username: values.username,
                    full_name: values.fullName,
                    password: values.password,
                    confirm_password: values.passwordConfirmation,
                };

                // Kirim data ke API
                await axios
                    .post(apiUrl, registData, {
                        headers: {
                            "Content-Type": "application/json",
                            "ngrok-skip-browser-warning": true,
                        },
                    })
                    .then(() => {
                        showToast("Berhasil", "Akun berhasil dibuat!");
                        navigate("/login");
                    })
                    .catch((err) => {
                        console.error("Terjadi kesalahan:", err);
                        showToast(
                            "Gagal",
                            err?.response?.data?.detail || err.message
                        );
                        setMessage(err?.response?.data?.detail || err.message);
                    });

                setIsLoading(false);
            } catch (error) {
                console.error("Terjadi kesalahan:", error);
                setIsLoading(false);
            }
        },
    });

    const showToast = (title, options) => {
        toast(title, {
            description: options,
            duration: 2500,
        });
    };

    return (
        <>
            <div className="w-full min-h-screen flex sm:overflow-y-auto sm:h-screen md:overflow-y-hidden">
                <div className="w-1/2 h-full relative hidden sm:block">
                    <span className="h-full w-full bg-black opacity-30 absolute" />
                    <LazyLoadImage
                        src={backgroundCta}
                        alt="Gambar login"
                        className="object-cover w-full h-full"
                    />
                </div>
                <div className="w-full sm:w-1/2 bg-base-100 flex items-center justify-center">
                    <div className="w-10/12 sm:w-10/12 lg:w-1/2">
                        <div className="flex flex-col border-opacity-50">
                            <div>
                                <form onSubmit={formik.handleSubmit}>
                                    <div className="mb-3">
                                        <p className="font-semibold text-2xl font-poppins">
                                            Buat Akun
                                        </p>
                                        <p>
                                            Selamat mencoba, silakan isi kolom
                                            berikut
                                        </p>
                                    </div>

                                    {message && (
                                        <div
                                            className="px-4 py-3 w-full max-w-lg mb-5 text-sm text-yellow-800 rounded-lg bg-yellow-50 dark:bg-opacity-0 dark:text-yellow-300 ring-1 ring-yellow-400 flex items-center gap-1"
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

                                    <div className="mb-3">
                                        <div className="relative mb-3">
                                            <div className="w-8 h-8 bg-primary-lgreen rounded-lg absolute top-2 left-2 flex items-center justify-center text-primary-green">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="currentColor"
                                                    className="w-6 h-6"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z"
                                                    />
                                                </svg>
                                            </div>
                                            <input
                                                type="text"
                                                name="username"
                                                value={formik.values.username}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                placeholder="Username..."
                                                className="input input-bordered w-full h-12 rounded-lg ps-12 border-primary-green transition ease-in-out duration-150"
                                            />
                                            {formik.touched.username &&
                                                formik.errors.username && (
                                                    <div className="text-xs text-error mt-2">
                                                        {formik.errors.username}
                                                    </div>
                                                )}
                                        </div>
                                        <div className="relative mb-3">
                                            <div className="w-8 h-8 bg-primary-lgreen rounded-lg absolute top-2 left-2 flex items-center justify-center text-primary-green">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="currentColor"
                                                    className="w-6 h-6"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
                                                    />
                                                </svg>
                                            </div>
                                            <input
                                                type="password"
                                                name="password"
                                                value={formik.values.password}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                placeholder="Password..."
                                                className="input input-bordered w-full h-12 ps-12 rounded-lg border-primary-green transition ease-in-out duration-150"
                                            />
                                            {formik.touched.password &&
                                                formik.errors.password && (
                                                    <div className="text-xs text-error mt-2">
                                                        {formik.errors.password}
                                                    </div>
                                                )}
                                        </div>
                                        <div className="relative">
                                            <div className="w-8 h-8 bg-primary-lgreen rounded-lg absolute top-2 left-2 flex items-center justify-center text-primary-green">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="currentColor"
                                                    className="w-6 h-6"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
                                                    />
                                                </svg>
                                            </div>
                                            <input
                                                type="password"
                                                name="passwordConfirmation"
                                                value={
                                                    formik.values
                                                        .passwordConfirmation
                                                }
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                                placeholder="Konfirmasi password..."
                                                className="input input-bordered w-full h-12 ps-12 rounded-lg border-primary-green transition ease-in-out duration-150"
                                            />
                                            {formik.touched
                                                .passwordConfirmation &&
                                                formik.errors
                                                    .passwordConfirmation && (
                                                    <div className="text-xs text-error mt-2">
                                                        {
                                                            formik.errors
                                                                .passwordConfirmation
                                                        }
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                    <button
                                        className={`btn ${
                                            isLoading
                                                ? "btn-accent"
                                                : "btn-primary"
                                        } px-3 py-2 text-sm min-h-fit h-10 font-poppins w-full mb-3`}
                                        type="submit"
                                        disabled={isLoading}
                                    >
                                        {isLoading && (
                                            <span className="loading loading-spinner loading-sm"></span>
                                        )}
                                        Buat Akun
                                    </button>
                                </form>
                            </div>
                            <div className="divider text-sm">ATAU</div>
                            <div>
                                <div className="mb-3">
                                    <div
                                        className="w-full tooltip tooltip-warning"
                                        data-tip="Dalam proses"
                                    >
                                        <button
                                            className="btn bg-accent w-full py-2 px-3 text-sm h-fit min-h-fit"
                                            disabled
                                        >
                                            {/* bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400*/}
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width={24}
                                                height={24}
                                                viewBox="0 0 24 24"
                                                className="fill-gray-300 dark:fill-gray-700"
                                                // fill-primary dark:fill-gray-200
                                            >
                                                <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z" />
                                            </svg>
                                            Google
                                        </button>
                                    </div>
                                </div>
                                <div className="text-center mb-3">
                                    <p className="text-sm">
                                        Sudah memiliki akun?{" "}
                                        <Link
                                            to="/login"
                                            className="text-primary-green"
                                        >
                                            Masuk
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

{
    /* <div className="relative">
                                        <div className="w-8 h-8 bg-primary-lgreen rounded-lg absolute top-2 left-2 flex items-center justify-center text-primary-green">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="1.5"
                                                stroke="currentColor"
                                                className="w-6 h-6"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                                />
                                            </svg>
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Email..."
                                            className="input input-bordered w-full mb-3 h-12 ps-12 rounded-lg border-primary-green transition ease-in-out duration-150"
                                        />
                                    </div> */
}
