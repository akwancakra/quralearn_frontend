export default function TabItem({ type = "surah", title, subTitle }) {
    if (typeof title !== "string" || typeof subTitle !== "string") {
        throw new Error("title dan subTitle harus berupa string");
    }

    return (
        <>
            <input
                type="checkbox"
                id={`${type}-option`}
                className="hidden peer"
            />
            <label
                htmlFor="surah-option"
                className="group border cursor-pointer border-gray-300 px-3 py-4 rounded-md flex justify-between transition-all ease-in-out hover:border-primary-green peer-checked:border-primary-dgreen peer-checked:text-primary-green"
            >
                <p className="font-semibold transition-all ease-in-out group-hover:text-primary-green text-sm sm:text-base">
                    {title}
                </p>
                <p className="text-sm sm:text-base">{subTitle}</p>
            </label>
        </>
    );
}
