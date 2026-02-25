import { LoaderPinwheel } from "lucide-react";

export default function Navbar() {
  return (
    <div className="navbar-wrapper">
      <nav className="nav">
        <ul className="list">
          <LoaderPinwheel size={24} />
          <li>Home</li>
          <li>About Me</li>
          <li>Portfolio</li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="btns">
        <button className="btn btnBlack">Buy Template</button>
        <button className="btn btnWhite">Made in Framer</button>
      </div>
    </div>
  );
}
