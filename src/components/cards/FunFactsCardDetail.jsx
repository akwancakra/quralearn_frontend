import { LazyLoadImage } from "react-lazy-load-image-component";
import PropTypes from "prop-types";

import defaultImage from "../../assets/images/assets/image-not-found.jpg";
// import { apiBackendUrl } from "../../env";
// import { apiBackendUrl } from "../../env";

export default function FunFactsCardDetail({ funfact, imgUrl }) {
    return (
        <>
            <LazyLoadImage
                src={imgUrl ? imgUrl : defaultImage}
                // src={
                //     funfact?.image
                //         ? apiBackendUrl + funfact?.image
                //         : defaultImage
                // }
                alt="Preview image"
                className="rounded-lg max-w-lg max-h-80 object-center object-cover bg-center h-full w-full"
                draggable={false}
            />

            <p className="text-white text-center sm:max-w-2xl">
                {funfact?.description || "Tidak ada deskripsi"}
            </p>
        </>
    );
}

FunFactsCardDetail.propTypes = {
    funfact: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
        .isRequired,
    imgUrl: PropTypes.string.isRequired,
};
