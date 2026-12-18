import "../css/footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-content">

                <div>
                    <h2>BusBook</h2>
                    <p>Your journey, our responsibility.</p>
                </div>

                <div>
                    <h3>Quick Links</h3>
                    <a href="/">Home</a>
                    <a href="/booking">Book Tickets</a>
                    <a href="/about">About Us</a>
                </div>

                <div>
                    <h3>Contact Us</h3>
                    <p>Email: support@busbook.com</p>
                    <p>Phone: +91 9876543210</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 BusBook. All Rights Reserved.</p>
            </div>

        </footer>
    );
}

export default Footer;