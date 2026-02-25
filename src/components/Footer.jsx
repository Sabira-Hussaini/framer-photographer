

export default function Footer() {
  return (
    <footer className="footer">
      {/* Left Part */}
      <div className="footer-left">
      
 <h1 className="titleFrame">
  <span className="titleCorner cornerTopLeft"></span>
  <span className="titleCorner cornerTopRight"></span>
  Aperture
  <span className="titleCorner cornerBottomLeft"></span>
  <span className="titleCorner cornerBottomRight"></span>
</h1>

        <p>
          Professional photography portfolio template <br/>that helps creatives
          showcase their work with <br/>elegant simplicity and visual impact.
        </p>
        <span>Created by Hamza Ehsan © 2025</span>
      </div>

      
      <div className="footer-right">
        <div className="footer-column">
          <h2>Pages</h2>
          <ul>
            <li>Home</li>
            <li>Portfolio</li>
            <li>Blog</li>
            <li>About</li>
          </ul>
        </div>
        <div className="footer-column">
          <h2>Information</h2>
          <ul>
            <li>Contact</li>
            <li>Privacy Policy</li>
            <li>Terms</li>
            <li>404</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}