import { LazyLoadImage } from "react-lazy-load-image-component";
import PropTypes from "prop-types";

import { apiBackendUrl } from "../../env";

export default function QotdCard({ quote, detailQuoteHandler, truncateText }) {
    return (
        <div
            className="relative rounded-lg cursor-pointer bg-gray-300 h-80 overflow-hidden sm:h-96"
            onClick={() => detailQuoteHandler(quote)}
        >
            <LazyLoadImage
                src={apiBackendUrl + quote?.image}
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
    );
}

QotdCard.propTypes = {
    quote: PropTypes.object.isRequired,
    detailQuoteHandler: PropTypes.func.isRequired,
    truncateText: PropTypes.func.isRequired,
};
