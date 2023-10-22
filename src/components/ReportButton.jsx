import { Link } from "react-router-dom";

export default function ReportButton() {
    return (
        <div className="fixed bottom-2 right-2 z-[999]">
            <Link
                to="https://forms.gle/YSuzaYuxgnojkpoD6"
                target="_blank"
                className="btn bg-primary-ulgreen text-primary py-2 px-3 text-sm h-fit min-h-fit shadow-lg hover:bg-primary-lgreen dark:bg-gray-700 dark:text-white dark:hover:bg-gray-800 dark:hover:border-gray-400"
            >
                Saran & Laporan
            </Link>
        </div>
    );
}
