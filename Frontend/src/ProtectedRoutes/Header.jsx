import "../css/header.css";

function Header() {
    return (
        <header className="header">
            <div className="logo">BusBook</div>

            <nav>
                <a href="/">Home</a>
                <a href="/book">Book Tickets</a>
                <a href="/about">About</a>
            </nav>

            <div className="header-buttons">
                <a href="/login">Login</a>
                <a href="/registration" className="register-btn">Register</a>
            </div>
        </header>
    );
}

export default Header;