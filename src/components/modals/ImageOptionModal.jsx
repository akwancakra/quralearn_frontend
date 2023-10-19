import PropTypes from "prop-types";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useRef, useState } from "react";

// LOCAL COMPONENTS
import bg1 from "../../assets/images/assets/qotd (5).png";
import bg2 from "../../assets/images/assets/qotd (6).png";
import bg3 from "../../assets/images/assets/qotd (7).png";
import bg4 from "../../assets/images/assets/qotd (8).png";
import bg5 from "../../assets/images/assets/qotd (9).png";
import bg6 from "../../assets/images/assets/qotd (10).png";
import bg7 from "../../assets/images/assets/qotd (11).png";
import bg8 from "../../assets/images/assets/qotd (12).png";

const backgroundImages = [bg1, bg2, bg3, bg4, bg5, bg6, bg7, bg8];

export default function ImageOptionModal({ hideModal, setBackground }) {
    const [backgroundImage, setBackgroundImage] = useState(null);
    const formRef = useRef();

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = (e) => {
                const imageUrl = e.target.result;
                setBackgroundImage(imageUrl); // Mengatur gambar sebagai latar belakang
            };

            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const fileBackground =
            formRef.current.querySelector('input[type="file"]').files[0];

        const checkedImage = formRef.current.querySelector(
            'input[type="radio"]:checked'
        )?.value;
        if (fileBackground instanceof File) {
            setBackground(fileBackground);
            e.target.value = null;
        } else if (typeof checkedImage === "string") {
            setBackground(checkedImage);
        }
        hideModal();
    };

    return (
        <dialog className="modal modal-bottom modal-open sm:modal-middle">
            <form
                method="dialog"
                className="modal-box"
                onSubmit={handleSubmit}
                ref={formRef}
            >
                <div className="mb-8">
                    <h3 className="font-semibold font-poppins text-lg">
                        Pilih background
                    </h3>

                    <div className="divider my-3"></div>

                    <div className="grid grid-cols-3 gap-0">
                        <label
                            htmlFor="uploadBackground"
                            className={`w-full h-full flex justify-center items-center transition duration-75 ease-in-out cursor-pointer ${
                                backgroundImage != "" &&
                                "bg-gray-300 hover:bg-gray-400 dark:bg-gray-500 dark:hover:bg-gray-600"
                            }`}
                            style={{
                                backgroundImage: `url(${backgroundImage})`, // Mengatur gambar latar belakang
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        >
                            <div
                                className={
                                    backgroundImage != ""
                                        ? "bg-black/40 w-full h-full flex justify-center items-center"
                                        : ""
                                }
                            >
                                <p className="text-center text-sm sm:text-base">
                                    {backgroundImage != ""
                                        ? "Siap diunggah"
                                        : "Unggah gambar"}
                                </p>
                                <input
                                    id="uploadBackground"
                                    className="hidden"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
                        </label>
                        {backgroundImages &&
                            backgroundImages.map((img, key) => (
                                <div key={key}>
                                    <input
                                        id={key}
                                        type="radio"
                                        name="backgroundChoice"
                                        className="hidden peer"
                                        value={img}
                                    />
                                    <label
                                        htmlFor={key}
                                        className="group border cursor-pointer border-gray-300 p-2 flex transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:brightness-50 peer-checked:text-primary-green dark:border-gray-500 dark:hover:border-green-400 dark:peer-checked:border-green-300 dark:peer-checked:text-green-400"
                                    >
                                        <LazyLoadImage
                                            src={img}
                                            className="w-full"
                                        />
                                    </label>
                                </div>
                            ))}
                    </div>
                </div>

                <div className="modal-action">
                    <button
                        className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit hover:bg-primary-lgreen dark:border-gray-700 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        type="button"
                        onClick={hideModal}
                    >
                        Batal
                    </button>
                    <button className="btn btn-primary py-2 px-3 text-sm h-fit min-h-fit">
                        Pilih
                    </button>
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

ImageOptionModal.propTypes = {
    hideModal: PropTypes.func.isRequired,
    setBackground: PropTypes.func.isRequired,
};
