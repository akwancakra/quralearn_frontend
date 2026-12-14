import { Analytics } from "@vercel/analytics/react";
import { useReactiveVar } from "@apollo/client";
import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { SkeletonTheme } from "react-loading-skeleton";
import "regenerator-runtime/runtime";

import { themeVar } from "./assets/js/themeState";
import CustomOverlay from "./components/CustomOverlay";
import NotAuthenticated from "./middleware/NotAuthenticated";
import Accessible from "./middleware/Accessible";

// LOCAL PAGES (lazy-loaded for route-level code splitting)
const LandingPage = lazy(() => import("./pages"));
const SambungAyat = lazy(() => import("./pages/sambung-ayat"));
const SambungAyatMulai = lazy(() => import("./pages/sambung-ayat/mulai"));
const SambungAyatHasil = lazy(() => import("./pages/sambung-ayat/hasil"));
const MenghafalQuran = lazy(() => import("./pages/menghafal-quran"));
const MenghafalQuranMulai = lazy(() => import("./pages/menghafal-quran/mulai"));
const MenghafalQuranHasil = lazy(() => import("./pages/menghafal-quran/hasil"));
const TebakSurah = lazy(() => import("./pages/tebak-surah"));
const TebakSurahMulai = lazy(() => import("./pages/tebak-surah/mulai"));
const TebakSurahHasil = lazy(() => import("./pages/tebak-surah/hasil"));
const FunFacts = lazy(() => import("./pages/fun-facts"));
const FunFactsDetil = lazy(() => import("./pages/fun-facts/[id]"));
const Qotd = lazy(() => import("./pages/qotd"));
const QotdDetil = lazy(() => import("./pages/qotd/[id]"));
const QotdCreate = lazy(() => import("./pages/qotd/create"));
const Login = lazy(() => import("./pages/login"));
const Register = lazy(() => import("./pages/register"));
const NotFound = lazy(() => import("./pages/notfound"));
const Disclaimer = lazy(() => import("./pages/disclaimer"));
const BacaQuran = lazy(() => import("./pages/baca-quran"));
const BacaQuranMulai = lazy(() => import("./pages/baca-quran/mulai"));
const BacaQuranDetil = lazy(() => import("./pages/baca-quran/detil"));

const App = () => {
    const theme = useReactiveVar(themeVar);

    useEffect(() => {
        const prefersDarkTheme =
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;
        const systemTheme = prefersDarkTheme ? "dark" : "light";
        const resolvedTheme = theme === "system" ? systemTheme : theme;

        const htmlElement = document.querySelector("html");
        htmlElement.setAttribute("data-theme", resolvedTheme);
        htmlElement.classList.remove("dark", "light");
        htmlElement.classList.add(resolvedTheme);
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
                    <Suspense fallback={<CustomOverlay visible={true} />}>
                        <Routes>
                            <Route path="*" element={<NotFound />} />
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/disclaimer" element={<Disclaimer />} />

                            <Route path="/baca-quran" element={<BacaQuran />} />
                            <Route path="/baca-quran/:id" element={<BacaQuranMulai />} />
                            <Route path="/baca-quran/:id/:ayat" element={<BacaQuranDetil />} />

                            <Route path="/sambung-ayat" element={<SambungAyat />} />
                            <Route
                                path="/sambung-ayat/mulai"
                                element={
                                    <Accessible
                                        render={<SambungAyatMulai />}
                                        type="sambung-ayat"
                                    />
                                }
                            />
                            <Route
                                path="/sambung-ayat/hasil"
                                element={
                                    <Accessible
                                        render={<SambungAyatHasil />}
                                        type="sambung-ayat"
                                    />
                                }
                            />

                            <Route path="/menghafal-quran" element={<MenghafalQuran />} />
                            <Route
                                path="/menghafal-quran/mulai"
                                element={
                                    <Accessible
                                        render={<MenghafalQuranMulai />}
                                        type="menghafal-quran"
                                    />
                                }
                            />
                            <Route
                                path="/menghafal-quran/hasil"
                                element={
                                    <Accessible
                                        render={<MenghafalQuranHasil />}
                                        type="menghafal-quran"
                                    />
                                }
                            />

                            <Route path="/tebak-surah" element={<TebakSurah />} />
                            <Route
                                path="/tebak-surah/mulai"
                                element={
                                    <Accessible
                                        render={<TebakSurahMulai />}
                                        type="tebak-surah"
                                    />
                                }
                            />
                            <Route
                                path="/tebak-surah/hasil"
                                element={
                                    <Accessible
                                        render={<TebakSurahHasil />}
                                        type="tebak-surah"
                                    />
                                }
                            />

                            <Route path="/fun-facts" element={<FunFacts />} />
                            <Route path="/fun-facts/:id" element={<FunFactsDetil />} />
                            <Route path="/qotd" element={<Qotd />} />
                            <Route path="/qotd/:id" element={<QotdDetil />} />
                            <Route path="/qotd/create" element={<QotdCreate />} />
                            <Route
                                path="/login"
                                element={<NotAuthenticated render={<Login />} />}
                            />
                            <Route
                                path="/register"
                                element={<NotAuthenticated render={<Register />} />}
                            />
                        </Routes>
                    </Suspense>
                </Router>
            </SkeletonTheme>
        </div>
    );
};

export default App;
