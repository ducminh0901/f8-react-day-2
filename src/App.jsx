import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import News from "./pages/News";
import About from "./pages/About";

function App() {
    return (
        <BrowserRouter>
            <div className="wrapper" style={styles.wrapper}>
                <Header />

                <main style={styles.main}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/news" element={<News />} />
                        <Route path="/about" element={<About />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    );
}

const styles = {
    wrapper: {
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: "#f5f5f5",
    },
    main: {
        flex: 1,
        padding: "2rem",
    },
};

export default App;
