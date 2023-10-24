import PropTypes from "prop-types";

export default function HelpButton({ isErrorFetch, showHelpModal }) {
    return (
        <div className="fixed right-3 bottom-3">
            <button
                className={`${
                    isErrorFetch
                        ? "hidden invisible"
                        : "btn bg-primary-ulgreen rounded-full hover:bg-primary-lgreen text-primary dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400 py-2 px-2 text-sm h-fit min-h-fit me-2"
                }`}
                disabled={isErrorFetch}
                onClick={showHelpModal}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                    />
                </svg>
            </button>
        </div>
    );
}

HelpButton.propTypes = {
    isErrorFetch: PropTypes.bool.isRequired,
    showHelpModal: PropTypes.func.isRequired,
};
