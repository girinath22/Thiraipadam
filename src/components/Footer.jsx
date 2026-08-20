import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-brand">
          Thirai<span>padam</span>
        </p>

        <p className="footer-credit">
          Presented by <span>Dark Entertainment</span>
        </p>

        <a
          href="https://www.instagram.com/YOUR_USERNAME_HERE"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-insta"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
          </svg>
          Follow us on Instagram
        </a>

        <p className="footer-copy">
          © {new Date().getFullYear()} Thiraipadam — Buy or Rent Your Favorite Films
        </p>
      </div>
    </footer>
  );
}

export default Footer;