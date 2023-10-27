import { useEffect, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// LOCAL
import { apiQuranAPi } from "../../env";
// import defaultImage from "../../assets/images/assets/image-not-found.jpg";

export default function QotdCard({ quote, detailQuoteHandler, truncateText }) {
    const [imgUrl, setImgUrl] = useState(null);
    const [isLoading] = useState(false);

    const getImageFile = () => {
        if (quote?.image) {
            const lastIndex = quote.image.lastIndexOf("/");
            const fileName = quote.image.substring(lastIndex + 1);

            setImgUrl(fileName);
        }
    };

    useEffect(() => {
        getImageFile();
    }, []);

    // const blobToDataURL = (blob) => {
    //     return new Promise((resolve, reject) => {
    //         const reader = new FileReader();
    //         reader.onload = () => resolve(reader.result);
    //         reader.onerror = reject;
    //         reader.readAsDataURL(blob);
    //     });
    // };

    // const getImage = async () => {
    //     const requestOptions = {
    //         headers: {
    //             "Content-Type": "application/json",
    //             "ngrok-skip-browser-warning": true,
    //         },
    //     };

    //     // Ambil gambar dari URL
    //     try {
    //         const response = await fetch(
    //             apiBackendUrl + quote?.image,
    //             requestOptions
    //         );
    //         const blob = await response.blob();

    //         // Konversi blob ke data URL
    //         const dataUrl = await blobToDataURL(blob);
    //         setImgUrl(dataUrl);
    //     } catch (err) {
    //         console.log("Kesalahan saat mendapatkan gambar:", err);
    //     }
    // };

    // useEffect(() => {
    //     // setIsLoading(true);
    //     // async function fetchData() {
    //     //     if (!imgUrl) {
    //     //         await getImage();
    //     //     }
    //     //     setIsLoading(false);
    //     // }
    //     // fetchData();
    // }, []);

    return (
        <>
            {isLoading ? (
                <Skeleton className="relative rounded-lg cursor-pointer h-80 overflow-hidden sm:h-96" />
            ) : (
                <div
                    className="relative rounded-lg cursor-pointer bg-gray-300 h-80 overflow-hidden sm:h-96"
                    onClick={() => detailQuoteHandler(quote)}
                >
                    <LazyLoadImage
                        // src={imgUrl}
                        src={
                            quote?.image &&
                            apiQuranAPi + "/image/quote/" + imgUrl
                        }
                        alt="Quote image"
                        draggable="false"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-0 w-full flex items-end bg-gradient-to-t from-black to-transparent">
                        <p className="p-3 font-poppins font-semibold text-white">
                            {truncateText(quote?.title, 20)}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}

QotdCard.propTypes = {
    quote: PropTypes.object.isRequired,
    detailQuoteHandler: PropTypes.func.isRequired,
    truncateText: PropTypes.func.isRequired,
};
