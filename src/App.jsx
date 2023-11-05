import { Analytics } from "@vercel/analytics/react";
import { useReactiveVar } from "@apollo/client";
import { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { SkeletonTheme } from "react-loading-skeleton";
import "regenerator-runtime/runtime";

// import * as Middleware from "./middleware/App";
// import { useReactiveVar } from "@apollo/client";
import { themeVar } from "./assets/js/themeState";
// import { apiBackendUrl } from "./env";
// import { ngrokVisitVar } from "./assets/js/ngrokVisitState";

// LOCAL PAGES
import LandingPage from "./pages";
import SambungAyat from "./pages/sambung-ayat";
import MenghafalQuran from "./pages/menghafal-quran";
import TebakSurah from "./pages/tebak-surah";
import FunFacts from "./pages/fun-facts";
import Qotd from "./pages/qotd";
import SambungAyatMulai from "./pages/sambung-ayat/mulai";
import SambungAyatHasil from "./pages/sambung-ayat/hasil";
import MenghafalQuranMulai from "./pages/menghafal-quran/mulai";
import MenghafalQuranHasil from "./pages/menghafal-quran/hasil";
import TebakSurahMulai from "./pages/tebak-surah/mulai";
import TebakSurahHasil from "./pages/tebak-surah/hasil";
import FunFactsDetil from "./pages/fun-facts/[id]";
import QotdDetil from "./pages/qotd/[id]";
import QotdCreate from "./pages/qotd/create";
import Login from "./pages/login";
import Register from "./pages/register";
import NotFound from "./pages/notfound";
// import VisitModal from "./components/modals/VisitModal";
import NotAuthenticated from "./middleware/NotAuthenticated";
import Accessible from "./middleware/Accessible";
import Disclaimer from "./pages/disclaimer";
import BacaQuran from "./pages/baca-quran";
import BacaQuranMulai from "./pages/baca-quran/mulai";
import BacaQuranDetil from "./pages/baca-quran/detil";

// const pages = import.meta.glob("./pages/**/*.jsx", { eager: true });

// const routes = [];
// for (const path of Object.keys(pages)) {
//     const fileName = path.match(/\.\/pages\/(.*)\.jsx$/)?.[1];
//     if (!fileName) {
//         continue;
//     }

//     const normalizedPathName = fileName.includes("$")
//         ? fileName.replace("$", ":")
//         : fileName.replace(/\/index/, "");

//     routes.push({
//         path:
//             fileName === "index" ? "/" : `/${normalizedPathName.toLowerCase()}`,
//         Element: pages[path].default,
//         loader: pages[path]?.loader,
//         action: pages[path]?.action,
//         ErrorBoundary: pages[path]?.ErrorBoundary,
//     });
// }

// const router = createBrowserRouter(
//     routes.map(({ Element, ErrorBoundary, ...rest }) => ({
//         ...rest,
//         element: (
//             <>
//                 <Toaster closeButton />
//                 <Element />
//             </>
//         ),
//         ...(ErrorBoundary && { errorElement: <ErrorBoundary /> }),
//     }))
// );

const App = () => {
    // const [showVisitModal, setShowVisitModal] = useState(false);

    const theme = useReactiveVar(themeVar);
    // const ngrokVisit = useReactiveVar(ngrokVisitVar);

    // const showModal = () => {
    //     setShowVisitModal(true);
    // };

    // const hideModal = () => {
    //     setShowVisitModal(false);
    // };

    // const visitHanlder = () => {
    //     localStorage.setItem(
    //         "ngrokVisit",
    //         JSON.stringify({ visited: true, url: apiBackendUrl })
    //     );
    //     ngrokVisitVar({ visited: true, url: apiBackendUrl });
    // };

    // useEffect(() => {
    //     if (apiBackendUrl != ngrokVisit?.url || !ngrokVisit) {
    //         showModal(); // Tampilkan modal jika kondisi terpenuhi
    //     }
    // }, [ngrokVisit]);

    useEffect(() => {
        const prefersDarkTheme =
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;
        const systemTheme = prefersDarkTheme ? "dark" : "light";

        document
            .querySelector("html")
            .setAttribute(
                "data-theme",
                theme === "system" ? systemTheme : theme
            );

        const htmlElement = document.querySelector("html");
        htmlElement.classList.remove("dark", "light");
        htmlElement.classList.add(theme === "system" ? systemTheme : theme);
    }, [theme]);

    return (
        <div className="App">
            <Analytics />

            <Toaster
                closeButton
                toastOptions={{
                    className: "bg-base-100",
                }}
            />

            <SkeletonTheme
                baseColor={theme == "light" ? "#dedede" : "#343c45"}
                highlightColor={theme == "light" ? "#fff" : "#586573"}
            >
                <Router>
                    {/* <Suspense fallback={<div>Loading...</div>}> */}
                    <Routes>
                        <Route path="*" element={<NotFound />}></Route>
                        <Route path="/" element={<LandingPage />}></Route>
                        <Route
                            path="/disclaimer"
                            element={<Disclaimer />}
                        ></Route>

                        <Route
                            path="/baca-quran"
                            element={<BacaQuran />}
                        ></Route>
                        <Route
                            path="/baca-quran/:id"
                            element={<BacaQuranMulai />}
                        ></Route>
                        <Route
                            path="/baca-quran/:id/:ayat"
                            element={<BacaQuranDetil />}
                        ></Route>

                        <Route
                            path="/sambung-ayat"
                            element={<SambungAyat />}
                        ></Route>
                        <Route
                            path="/sambung-ayat/mulai"
                            element={
                                <Accessible
                                    render={<SambungAyatMulai />}
                                    type="sambung-ayat"
                                />
                            }
                        ></Route>
                        <Route
                            path="/sambung-ayat/hasil"
                            element={
                                <Accessible
                                    render={<SambungAyatHasil />}
                                    type="sambung-ayat"
                                />
                            }
                        ></Route>

                        <Route
                            path="/menghafal-quran"
                            element={<MenghafalQuran />}
                        ></Route>
                        <Route
                            path="/menghafal-quran/mulai"
                            element={
                                <Accessible
                                    render={<MenghafalQuranMulai />}
                                    type="menghafal-quran"
                                />
                            }
                        ></Route>
                        <Route
                            path="/menghafal-quran/hasil"
                            element={
                                <Accessible
                                    render={<MenghafalQuranHasil />}
                                    type="menghafal-quran"
                                />
                            }
                        ></Route>

                        <Route
                            path="/tebak-surah"
                            element={<TebakSurah />}
                        ></Route>
                        <Route
                            path="/tebak-surah/mulai"
                            element={
                                <Accessible
                                    render={<TebakSurahMulai />}
                                    type="tebak-surah"
                                />
                            }
                        ></Route>
                        <Route
                            path="/tebak-surah/hasil"
                            element={
                                <Accessible
                                    render={<TebakSurahHasil />}
                                    type="tebak-surah"
                                />
                            }
                        ></Route>

                        <Route path="/fun-facts" element={<FunFacts />}></Route>
                        <Route
                            path="/fun-facts/:id"
                            element={<FunFactsDetil />}
                        ></Route>
                        <Route path="/qotd" element={<Qotd />}></Route>
                        <Route path="/qotd/:id" element={<QotdDetil />}></Route>
                        <Route
                            path="/qotd/create"
                            element={<QotdCreate />}
                        ></Route>
                        <Route
                            path="/login"
                            element={<NotAuthenticated render={<Login />} />}
                        ></Route>
                        <Route
                            path="/register"
                            element={<NotAuthenticated render={<Register />} />}
                        ></Route>
                    </Routes>

                    {/* {showVisitModal && (
                        <VisitModal
                            hideModal={hideModal}
                            visitHanlder={visitHanlder}
                        />
                    )} */}
                    {/* </Suspense> */}
                </Router>
            </SkeletonTheme>
        </div>
    );
};

{
    /* <RouterProvider router={router} />; */
}
export default App;
