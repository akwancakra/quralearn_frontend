import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

export default function ImageBackgroundDetector({ imageUrl }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        const image = new Image();
        image.crossOrigin = "Anonymous";
        image.src = imageUrl;

        image.onload = () => {
            // Draw the image onto the canvas
            ctx.drawImage(image, 0, 0);

            // Get the pixel data of the top-left corner (position: 0,0)
            const pixelData = ctx.getImageData(0, 0, 1, 1).data;

            // Extract RGB values from the pixel data
            const [red, green, blue] = pixelData;

            // Convert RGB values to hex code
            const hexCode = rgbToHex(red, green, blue);

            console.log("Background color:", hexCode);
        };
    }, [imageUrl]);

    // Helper function to convert RGB values to hex code
    const rgbToHex = (r, g, b) =>
        `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;

    return <canvas ref={canvasRef} />;
}

ImageBackgroundDetector.propTypes = {
    imageUrl: PropTypes.string.isRequired,
};

// tps://natureconservancy-h.assetsadobe.com/is/image/content/dam/tnc/nature/en/photos/w/o/WOPA160517_D056-resized.jpg?crop=864%2C0%2C1728%2C2304&wid=600&hei=800&scl=2.88
