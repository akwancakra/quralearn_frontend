const trimTrailingSlash = (url) => (url ? url.replace(/\/+$/, "") : "");

export const apiBackendUrl = trimTrailingSlash(
    import.meta.env.VITE_API_BACKEND_URL ||
        "https://quralearn.eastus.cloudapp.azure.com:8000"
);

export const apiQuranAPi = trimTrailingSlash(
    import.meta.env.VITE_API_QURAN_URL ||
        "https://quralearn-quran-api.vercel.app"
);
