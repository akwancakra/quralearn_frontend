import { useEffect } from "react";
import PropTypes from "prop-types";

// LOCAL ASSETS
import bgShare from "../../assets/images/assets/bg-tebak-surah.png";

export default function ImageGenModal({
    hideModalGene,
    resultRef,
    data,
    handleDownloadClick,
}) {
    useEffect(() => {
        // Perbarui gambar latar belakang menggunakan CSS saat backgroundImageUrl berubah
        resultRef.current.style.backgroundImage = `url('${bgShare}')`;
    }, []);

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form method="dialog" className="modal-box sm:w-fit">
                <h3 className="font-semibold text-lg font-poppins mb-5">
                    Unduh
                </h3>
                <div className="divider my-0"></div>
                <p className="text-base-100 dark:text-gray-300 mb-3">
                    Langsung klik unduh gambar
                </p>
                <div className="flex flex-col justify-center items-center relative text-center">
                    <div
                        ref={resultRef}
                        className="bg-cover bg-no-repeat w-[315px] h-[683px] mb-3"
                    >
                        <p className="text-3xl font-semibold font-poppins text-white mt-[120px]">
                            {data.title}
                        </p>
                        <p className="text-3xl font-semibold font-poppins text-white mt-32">
                            {data.description}
                        </p>
                        <p className="text-3xl font-semibold font-poppins text-white mt-12">
                            {data.speed}
                        </p>
                        <p className="text-md font-poppins text-white mt-20">
                            {data.date}
                        </p>
                    </div>
                    <button
                        className="btn btn-primary text-white py-2 px-3 mb-5 text-sm w-fit h-fit min-h-fit sm:mb-0"
                        onClick={handleDownloadClick}
                    >
                        Unduh gambar
                    </button>
                </div>
            </form>
            <form
                method="dialog"
                className="modal-backdrop"
                onClick={hideModalGene}
            >
                <button>close</button>
            </form>
        </dialog>
    );
}

ImageGenModal.propTypes = {
    hideModalGene: PropTypes.func.isRequired,
    resultRef: PropTypes.object.isRequired,
    data: PropTypes.object.isRequired,
    handleDownloadClick: PropTypes.func.isRequired,
};
