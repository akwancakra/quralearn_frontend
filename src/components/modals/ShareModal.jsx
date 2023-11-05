import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function ShareModal({
    hideModal,
    handleDownloadClick,
    title = "TITLE",
    text = "TEXT",
    showAll = true,
    disable = false,
    type = "OTHER",
    data,
}) {
    const copyLink = () => {
        const mainDomain = window.location.origin;

        let link;
        if (data?.surah?.number) {
            link =
                mainDomain +
                "/baca-quran/" +
                data?.surah?.number +
                "/" +
                data?.number?.inSurah;
        } else {
            link =
                mainDomain +
                "/baca-quran/" +
                data?.numberSurah +
                "/" +
                data?.number?.inSurah;
        }

        navigator.clipboard
            .writeText(link)
            .then(() => {
                showToast("Berhasil disalin", "Tautan telah berhasil disalin!");
            })
            .catch((err) => {
                console.log(err.message);
            });
    };

    const showToast = (title, options) => {
        toast(title, {
            description: options,
            duration: 2500,
        });
    };

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form
                method="dialog"
                className="modal-box sm:min-w-[320px] sm:w-fit"
            >
                <h3 className="font-semibold text-lg font-poppins mb-5">
                    Bagikan
                </h3>
                <div
                    className={`grid justify-center gap-3 ${
                        showAll ? "grid-cols-3" : "grid-cols-1"
                    }`}
                >
                    {showAll && (
                        <>
                            <Link
                                className="group flex flex-col items-center cursor-pointer"
                                to={`https://api.whatsapp.com/send/?text=*${title}*%0a%0a${text}%0a%0a🔗Kunjungi%20kami%0awww.quralearn.com&type=custom_url&app_absent=0`}
                                data-action="share/whatsapp/share"
                                target="_blank"
                            >
                                <div className="p-3 w-fit h-fit bg-gray-200 rounded-full sm:p-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="fill-gray-800 w-6 h-6 transition-all ease-in-out group-hover:fill-primary-green sm:w-8 sm:h-8"
                                    >
                                        <path d="M12.043 6.925a4.985 4.985 0 0 0-4.98 4.979c-.001.94.263 1.856.761 2.649l.118.188-.503 1.837 1.885-.494.181.108a4.97 4.97 0 0 0 2.535.693h.001a4.986 4.986 0 0 0 4.979-4.978 4.946 4.946 0 0 0-1.456-3.522 4.946 4.946 0 0 0-3.521-1.46zm2.928 7.118c-.125.35-.723.668-1.01.711a2.044 2.044 0 0 1-.943-.059 8.51 8.51 0 0 1-.853-.315c-1.502-.648-2.482-2.159-2.558-2.26-.074-.1-.61-.812-.61-1.548 0-.737.386-1.099.523-1.249a.552.552 0 0 1 .4-.186c.1 0 .199.001.287.005.092.004.215-.035.336.257.125.3.425 1.036.462 1.111.037.074.062.162.013.262-.05.101-.074.162-.15.25-.074.088-.157.195-.224.263-.075.074-.153.155-.066.305.088.149.388.64.832 1.037.572.51 1.055.667 1.204.743.15.074.237.063.325-.038.087-.101.374-.437.474-.586.1-.15.199-.125.337-.076.137.051.873.412 1.022.487.148.074.249.112.287.175.036.062.036.361-.088.711z" />
                                        <path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zm-7.96 14.896h-.002a5.98 5.98 0 0 1-2.862-.729L6 18l.85-3.104a5.991 5.991 0 0 1 5.19-8.983 5.95 5.95 0 0 1 4.238 1.757 5.95 5.95 0 0 1 1.751 4.237 5.998 5.998 0 0 1-5.989 5.989z" />
                                    </svg>
                                </div>
                                <p>Whatsapp</p>
                            </Link>
                            {/* <div className="group flex flex-col items-center cursor-pointer">
                                <div className="p-3 w-fit h-fit bg-gray-200 rounded-full sm:p-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="fill-gray-800 w-6 h-6 transition-all ease-in-out group-hover:fill-primary-green sm:w-8 sm:h-8"
                                    >
                                        <path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8.615v-6.96h-2.338v-2.725h2.338v-2c0-2.325 1.42-3.592 3.5-3.592.699-.002 1.399.034 2.095.107v2.42h-1.435c-1.128 0-1.348.538-1.348 1.325v1.735h2.697l-.35 2.725h-2.348V21H20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1z" />
                                    </svg>
                                </div>
                                <p>Facebook</p>
                            </div> */}
                            <Link
                                to={`https://x.com/intent/tweet?text=${title}%0a%0a${text}%0a%0a🔗Kunjungi%20kami%0awww.quralearn.com`}
                                className="group flex flex-col items-center cursor-pointer"
                                data-action="share/x/share"
                                target="_blank"
                            >
                                <div className="p-3 w-fit h-fit bg-gray-200 rounded-full sm:p-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        className="fill-gray-800 w-6 h-6 transition-all ease-in-out group-hover:fill-primary-green sm:w-8 sm:h-8"
                                    >
                                        <path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.249.037.499.062.761.062.361 0 .724-.05 1.061-.137a4.027 4.027 0 0 1-3.23-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.026 4.026 0 0 1 4.028-4.028c1.16 0 2.207.486 2.943 1.272a7.957 7.957 0 0 0 2.556-.973 4.02 4.02 0 0 1-1.771 2.22 8.073 8.073 0 0 0 2.319-.624 8.645 8.645 0 0 1-2.019 2.083z" />
                                    </svg>
                                </div>
                                <p>X</p>
                            </Link>
                        </>
                    )}

                    {type === "OTHER" ? (
                        <button
                            className="group flex flex-col items-center cursor-pointer"
                            disabled={disable}
                            onClick={handleDownloadClick}
                        >
                            <div className="p-3 w-fit h-fit bg-gray-200 rounded-full sm:p-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    className="fill-gray-800 w-6 h-6 transition-all ease-in-out group-hover:fill-primary-green sm:w-8 sm:h-8"
                                >
                                    <path d="m12 16 4-5h-3V4h-2v7H8z" />
                                    <path d="M20 18H4v-7H2v7c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2v-7h-2v7z" />
                                </svg>
                            </div>
                            <p>Unduh</p>
                        </button>
                    ) : (
                        <button
                            className="group flex flex-col items-center cursor-pointer"
                            disabled={disable}
                            onClick={copyLink}
                        >
                            <div className="p-3 w-fit h-fit bg-gray-200 rounded-full sm:p-4">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    className="fill-gray-800 w-6 h-6 transition-all ease-in-out group-hover:fill-primary-green sm:w-8 sm:h-8"
                                >
                                    <path d="M20 2H10a2 2 0 0 0-2 2v2h8a2 2 0 0 1 2 2v8h2a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"></path>
                                    <path d="M4 22h10c1.103 0 2-.897 2-2V10c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2zm2-10h6v2H6v-2zm0 4h6v2H6v-2z"></path>
                                </svg>
                            </div>
                            <p>Salin</p>
                        </button>
                    )}
                </div>
            </form>
            <form
                method="dialog"
                className="modal-backdrop"
                onClick={hideModal}
            >
                <button>close</button>
            </form>
        </dialog>
    );
}

ShareModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
    handleDownloadClick: PropTypes.func,
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    showAll: PropTypes.bool,
    disable: PropTypes.bool,
    type: PropTypes.string,
    data: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
};
