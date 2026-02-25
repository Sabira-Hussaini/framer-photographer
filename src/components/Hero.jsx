import { LoaderPinwheel } from "lucide-react";
import blackImg from "/images/black.png"; // if the image is in src/images

export default function Hero() {
  return (
    <div className="hero">
      <header className="header">
        <div className="logo">
          <h1>August Renner</h1>
          <p>Photographer</p>
        </div>
        <LoaderPinwheel size={24} color="currentColor" />
        <button className="btn contact">Contact</button>
      </header>

      <div className="bigText">
    <h1>
  <span
    className="titleCorner cornerTopLeft"
    style={{ borderColor: "white" }}
  ></span>

  <span
    className="titleCorner cornerTopRight"
    style={{ borderColor: "white" }}
  ></span>

  Aperture

  <span
    className="titleCorner cornerBottomLeft"
    style={{ borderColor: "white" }}
  ></span>

  <span
    className="titleCorner cornerBottomRight"
    style={{ borderColor: "white" }}
  ></span>
</h1>
      </div>

      <img src={blackImg}  alt="Black" />

      
    </div>
  );
}
