import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
            <footer className="bg-primary-lgreen dark:bg-green-600">
                <div className="container mx-auto py-10 px-2">
                    <div className="sm:flex items-center justify-between sm:px-0">
                        <div className="text-primary-dgreen mb-3 sm:mb-0 dark:text-primary-ulgreen">
                            <p className="font-semibold text-lg mb-3">
                                QuraLearn
                            </p>
                            <div className="md:flex md:gap-4">
                                <div className="mb-2 flex gap-4 text-sm sm:mb-2">
                                    <span>
                                        <a
                                            href="https://www.youtube.com/watch?v=iyWlz7BOBlE"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            Video Demo
                                        </a>
                                    </span>
                                    <span>
                                        <Link to="/sambung-ayat">
                                            Sambung ayat
                                        </Link>
                                    </span>
                                </div>
                                <div className="flex gap-4 text-sm">
                                    <span>
                                        <Link
                                            to="https://forms.gle/YSuzaYuxgnojkpoD6"
                                            target="_blank"
                                        >
                                            Saran & Masukan
                                        </Link>
                                    </span>
                                    <span>
                                        <Link to="/disclaimer">Disclaimer</Link>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <form>
                            {/* <div className="flex items-end gap-2">
                                <div className="form-control w-full">
                                    <label className="label ps-0">
                                        <span className="label-text text-gray-600 text-xs dark:text-gray-300">
                                            Dapatkan informasi terbaru
                                        </span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="your@mail.com"
                                        className="input bg-white input-bordered w-full py-2 px-3 text-sm h-fit text-gray-500 dark:bg-gray-700 dark:text-gray-300"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                                >
                                    Ikuti
                                </button>
                            </div> */}
                        </form>
                    </div>
                    <div className="divider" />
                    <div className="text-center">
                        <p className="text-sm text-primary-green dark:text-primary-lgreen">
                            Dibuat dengan ❤️ oleh PostMen
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}
