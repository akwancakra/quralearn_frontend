import { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";
import PropTypes from "prop-types";
import WebFont from "webfontloader";

// LOCAL ASSETS
import ImageOptionModal from "./modals/ImageOptionModal";

export default function FabricImageEditor({ canvas }) {
    const [modalVisible, setModalVisible] = useState(false);

    const [color, setColor] = useState("#000");
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [selectedFont, setSelectedFont] = useState("Arial");

    const showModal = () => {
        setModalVisible(true);
    };

    const hideModal = () => {
        setModalVisible(false);
    };

    const canvasRef = useRef(null);

    const addText = () => {
        const text = new fabric.IText("Your text...", {
            left: 50,
            top: 50,
            fontSize: 24,
            fontFamily: selectedFont,
            fill: color,
            fontWeight: isBold ? "bold" : "normal",
            fontStyle: isItalic ? "italic" : "normal",
        });
        canvas.current.add(text);
    };

    const handleColorChange = (e) => {
        const color = e.target.value;
        setColor(color);

        const activeObject = canvas.current.getActiveObject();
        if (activeObject) {
            changeTextColor(color);
        }
    };

    const changeTextColor = (color) => {
        const activeObject = canvas?.current?.getActiveObject();
        if (activeObject && activeObject?.text) {
            activeObject.set("fill", color);
            canvas.current.renderAll();
        }
    };

    const boldText = () => {
        setIsBold(!isBold);
        const activeObject = canvas.current.getActiveObject();
        if (activeObject && activeObject?.text) {
            activeObject.set("fontWeight", !isBold ? "bold" : "normal");
            canvas.current.requestRenderAll(); // Menggunakan requestRenderAll untuk rendering yang lebih efisien
        }
    };

    const italicText = () => {
        setIsItalic(!isItalic);
        const activeObject = canvas.current.getActiveObject();
        if (activeObject && activeObject?.text) {
            activeObject.set("fontStyle", !isItalic ? "italic" : "normal");
            canvas.current.requestRenderAll();
        }
    };

    // ==========================
    // IMAGES
    // ==========================

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.src = e.target.result;
                img.onload = () => {
                    addImage(img);
                };
            };
            reader.readAsDataURL(file);

            e.target.value = null;
        } else if (e) {
            console.log(e);
        }
    };

    const addImage = (image) => {
        const date = new Date();
        const imgInstance = new fabric.Image(image, {
            left: 50,
            top: 50,
            scaleX: 0.5,
            scaleY: 0.5,
            name: `image_${date.getDay() + "-" + date.getMilliseconds()}`,
        });
        canvas.current.add(imgInstance);
    };

    const setBackground = (fileBackground) => {
        // const file = e?.target?.files[0];
        const file = fileBackground;
        if (typeof file !== "string") {
            const reader = new FileReader();
            reader.onload = (e) => {
                const imageUrl = e.target.result;
                saveBackground(imageUrl);
            };
            reader.readAsDataURL(file);
        } else {
            saveBackground(fileBackground);
        }
    };

    const saveBackground = (imageUrl) => {
        fabric.Image.fromURL(imageUrl, (img) => {
            const canvasWidth = canvas.current.width;
            const canvasHeight = canvas.current.height;

            // Hitung skala yang diperlukan agar gambar selalu mencakup seluruh canvas
            const scaleX = canvasWidth / img.width;
            const scaleY = canvasHeight / img.height;
            const scale = Math.max(scaleX, scaleY);

            // Hitung posisi X dan Y agar gambar selalu berada di tengah canvas
            const centerX = canvasWidth / 2;
            const centerY = canvasHeight / 2;

            // Setel skala, posisi X, dan posisi Y untuk gambar latar belakang
            img.set({
                scaleX: scale,
                scaleY: scale,
                left: centerX,
                top: centerY,
                originX: "center",
                originY: "center",
            });

            // Set the image as background
            canvas.current.setBackgroundImage(
                img,
                canvas.current.renderAll.bind(canvas.current),
                {
                    left: centerX,
                    top: centerY,
                    originX: "center",
                    originY: "center",
                }
            );
        });
    };

    const handleCopy = (e) => {
        if (e.ctrlKey && e.key === "c") {
            e.preventDefault();
            copyObject();
        }
    };

    const handlePaste = (e) => {
        if (e.ctrlKey && e.key === "v") {
            e.preventDefault();
            pasteObject();
        }
    };

    const copyObject = () => {
        const activeObject = canvas.current.getActiveObject();
        if (activeObject) {
            activeObject.clone(function (cloned) {
                canvas.current.copiedObject = cloned;
            });
        }
    };

    const pasteObject = () => {
        if (canvas.current.copiedObject) {
            canvas.current.copiedObject.clone(function (cloned) {
                canvas.current.add(cloned);
                canvas.current.renderAll();
            });
        }
    };

    const deleteSelectedObject = () => {
        const activeObject = canvas?.current?.getActiveObject();
        if (activeObject?._objects?.length > 0) {
            if (confirm("Apakah anda yakin?")) {
                canvas.current.discardActiveObject();
                canvas.current.remove(...activeObject._objects);
            }
        } else {
            canvas.current.remove(activeObject);
        }
    };

    const handleFontChange = (e) => {
        const newFont = e.target.value;

        // Mengambil objek teks yang sedang dipilih pada canvas.current
        const activeObject = canvas.current.getActiveObject();

        if (activeObject && activeObject?.text) {
            // Mengatur jenis font baru untuk objek teks yang dipilih
            activeObject.set("fontFamily", newFont);

            // Render ulang canvas.current
            canvas.current.requestRenderAll();
        }

        setSelectedFont(newFont);
    };

    useEffect(() => {
        WebFont.load({
            google: {
                families: [
                    "Arial",
                    "Droid Sans",
                    "Droid Serif",
                    "Sans Serif",
                    "Lilita One",
                    "Sacramento",
                    "Luckiest Guy",
                    "Handlee",
                ],
            },
        });

        canvas.current = new fabric.Canvas(canvasRef.current, {
            width: 281.16,
            height: 500,
            backgroundColor: "#FFFFFF",
            opacity: 1,
        });

        window.addEventListener("keydown", handleCopy);
        window.addEventListener("keydown", handlePaste);

        return () => {
            window.removeEventListener("keydown", handleCopy);
            window.removeEventListener("keydown", handlePaste);

            canvas.current.dispose();
        };
    }, []);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Delete") {
            deleteSelectedObject();
        }
    });

    return (
        <div className="flex flex-col items-center mb-2">
            <div className="w-fit flex flex-col items-center">
                <div className="rounded-lg overflow-hidden">
                    <canvas id="canvas" ref={canvasRef} className="mb-3" />
                </div>

                <div className="flex justify-center gap-2 mt-3 mb-3 sm:mb-0">
                    <div className="btn-group">
                        <button
                            onClick={addText}
                            className="btn bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400 py-2 px-2 h-fit min-h-fit text-sm"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="bi bi-fonts w-5 h-5 text-primary-green dark:text-gray-300"
                                viewBox="0 0 16 16"
                            >
                                <path d="M12.258 3h-8.51l-.083 2.46h.479c.26-1.544.758-1.783 2.693-1.845l.424-.013v7.827c0 .663-.144.82-1.3.923v.52h4.082v-.52c-1.162-.103-1.306-.26-1.306-.923V3.602l.431.013c1.934.062 2.434.301 2.693 1.846h.479L12.258 3z" />
                            </svg>
                        </button>
                        <button
                            onClick={boldText}
                            className={`btn ${
                                isBold
                                    ? "btn-primary"
                                    : "bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            } py-2 px-2 h-fit min-h-fit text-sm`}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                viewBox="0 0 16 16"
                                className={`bi bi-type-bold w-5 h-5 ${
                                    isBold
                                        ? "text-white"
                                        : "text-primary-green dark:text-gray-300"
                                }`}
                            >
                                <path d="M8.21 13c2.106 0 3.412-1.087 3.412-2.823 0-1.306-.984-2.283-2.324-2.386v-.055a2.176 2.176 0 0 0 1.852-2.14c0-1.51-1.162-2.46-3.014-2.46H3.843V13H8.21zM5.908 4.674h1.696c.963 0 1.517.451 1.517 1.244 0 .834-.629 1.32-1.73 1.32H5.908V4.673zm0 6.788V8.598h1.73c1.217 0 1.88.492 1.88 1.415 0 .943-.643 1.449-1.832 1.449H5.907z" />
                            </svg>
                        </button>
                        <button
                            onClick={italicText}
                            className={`btn ${
                                isItalic
                                    ? "btn-primary"
                                    : "bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                            } py-2 px-2 h-fit min-h-fit text-sm`}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className={`bi bi-type-italic w-5 h-5 ${
                                    isItalic
                                        ? "text-white"
                                        : "text-primary-green dark:text-gray-300"
                                }`}
                                viewBox="0 0 16 16"
                            >
                                <path d="M7.991 11.674 9.53 4.455c.123-.595.246-.71 1.347-.807l.11-.52H7.211l-.11.52c1.06.096 1.128.212 1.005.807L6.57 11.674c-.123.595-.246.71-1.346.806l-.11.52h3.774l.11-.52c-1.06-.095-1.129-.211-1.006-.806z" />
                            </svg>
                        </button>
                        <label
                            htmlFor="colorCop"
                            className="cursor-pointer h-full btn bg-primary-ulgreen text-primary hover:bg-primary-lgreen dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-400"
                        >
                            <div
                                className="p-2 rounded-full border"
                                style={{ backgroundColor: color }}
                            ></div>
                            <input
                                id="colorCop"
                                type="color"
                                className="invisible left-0 absolute"
                                onChange={handleColorChange}
                            />
                        </label>
                    </div>

                    <div className="hidden sm:block">
                        <select
                            className="select w-full py-2 px-2 h-fit min-h-fit pe-10 text-sm"
                            value={selectedFont}
                            onChange={handleFontChange}
                        >
                            <option value="Arial">Arial</option>
                            <option value="Roboto">Roboto</option>
                            <option value="Montserrat">Montserrat</option>
                            <option value="Poppins">Poppins</option>
                            <option value="Lilita One">Lilita One</option>
                            <option value="Sacramento">Sacramento</option>
                            <option value="Luckiest Guy">Luckiest Guy</option>
                            <option value="Handlee">Handlee</option>
                            <option value="Comic Sans MS">Comic Sans MS</option>
                            <option value="Times New Roman">
                                Times New Roman
                            </option>
                        </select>
                    </div>

                    <label
                        htmlFor="uploadImage"
                        className="btn bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400 py-2 px-2 text-sm h-fit min-h-fit"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-image w-5 h-5"
                            viewBox="0 0 16 16"
                        >
                            <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                            <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z" />
                        </svg>
                        <input
                            id="uploadImage"
                            className="hidden"
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                    </label>

                    <button
                        onClick={showModal}
                        className="btn btn-primary py-2 px-2 text-sm h-fit min-h-fit"
                    >
                        Background
                    </button>
                    {/* <label
                        htmlFor="uploadBackground"
                        className="btn btn-primary"
                    >
                        Background{" "}
                        <input
                            id="uploadBackground"
                            className="hidden"
                            type="file"
                            accept="image/*"
                            onChange={setBackground}
                        />
                    </label> */}
                </div>

                {/* MOBILE VERSION */}
                <div className="flex gap-2 w-full sm:hidden">
                    {/* <div className="btn-group">
                        <button className="btn bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400 py-2 px-2 text-sm h-fit min-h-fit">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="bi bi-arrow-counterclockwise w-5 h-5"
                                viewBox="0 0 16 16"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2v1z"
                                />
                                <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466z" />
                            </svg>
                        </button>
                        <button className="btn bg-primary-ulgreen hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400 py-2 px-2 text-sm h-fit min-h-fit">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="bi bi-arrow-clockwise w-5 h-5"
                                viewBox="0 0 16 16"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"
                                />
                                <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z" />
                            </svg>
                        </button>
                    </div> */}

                    <button
                        className="btn btn-error py-2 px-2 text-sm h-fit min-h-fit"
                        onClick={deleteSelectedObject}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            className="bi bi-x w-5 h-5"
                            viewBox="0 0 16 16"
                        >
                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
                        </svg>
                    </button>

                    <select
                        className="select w-full py-2 px-2 h-fit min-h-fit text-sm"
                        value={selectedFont}
                        onChange={handleFontChange}
                    >
                        <option value="Arial">Arial</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Montserrat">Montserrat</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Lilita One">Lilita One</option>
                        <option value="Sacramento">Sacramento</option>
                        <option value="Luckiest Guy">Luckiest Guy</option>
                        <option value="Handlee">Handlee</option>
                        <option value="Comic Sans MS">Comic Sans MS</option>
                        <option value="Times New Roman">Times New Roman</option>
                    </select>
                </div>
            </div>

            {modalVisible && (
                <ImageOptionModal
                    hideModal={hideModal}
                    setBackground={setBackground}
                />
            )}
        </div>
    );
}

FabricImageEditor.propTypes = {
    canvas: PropTypes.object.isRequired, // Contoh tipe prop, sesuaikan dengan tipe sebenarnya
};
