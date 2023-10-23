import { LazyLoadImage } from "react-lazy-load-image-component";
import PropTypes from "prop-types";

// import { apiBackendUrl } from "../../env";
import defaultImage from "../../assets/images/assets/image-not-found.jpg";

export default function QotdCardDetail({
    quote,
    textColor,
    bgColorTransparent,
    imgUrl,
}) {
    // console.log("Source", imgUrl);

    return (
        <>
            <LazyLoadImage
                src={imgUrl ? imgUrl : defaultImage}
                alt="Preview image"
                className="w-full"
                draggable={false}
            />
            <div className="absolute text-center min-h-[500px] max-h-[550px] sm:min-w-[300px] max-w-[400px] flex justify-center !items-center">
                <p className="font-semibold font-poppins text-center text-lg sm:text-2xl">
                    <span
                        className="backdrop-blur"
                        style={{
                            backgroundColor: bgColorTransparent,
                            color: textColor,
                        }}
                    >
                        {quote?.description
                            ? quote?.description
                            : "Tidak ada teks"}
                    </span>
                </p>
            </div>
        </>
    );
}

QotdCardDetail.propTypes = {
    quote: PropTypes.object.isRequired,
    textColor: PropTypes.string.isRequired,
    bgColorTransparent: PropTypes.string.isRequired,
    imgUrl: PropTypes.string.isRequired,
};
