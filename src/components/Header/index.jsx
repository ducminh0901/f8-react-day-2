import { NavLink } from "react-router-dom";

function Header() {
    return (
        <header style={styles.header}>
            <h2 style={styles.logo}>🌟 My Website</h2>
            <nav style={styles.nav}>
                <NavLink
                    to="/"
                    style={({ isActive }) => ({
                        ...styles.link,
                        color: isActive ? "#007bff" : "#fff",
                    })}
                    end
                >
                    Home
                </NavLink>
                <NavLink
                    to="/news"
                    style={({ isActive }) => ({
                        ...styles.link,
                        color: isActive ? "#007bff" : "#fff",
                    })}
                >
                    News
                </NavLink>
                <NavLink
                    to="/about"
                    style={({ isActive }) => ({
                        ...styles.link,
                        color: isActive ? "#007bff" : "#fff",
                    })}
                >
                    About
                </NavLink>
            </nav>
        </header>
    );
}

const styles = {
    header: {
        background: "#222",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
    },
    logo: {
        margin: 0,
    },
    nav: {
        display: "flex",
        gap: "2rem",
    },
    link: {
        textDecoration: "none",
        fontSize: "1.1rem",
        transition: "all 0.3s ease",
    },
};

export default Header;
