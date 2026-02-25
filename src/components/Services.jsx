import { Check } from "lucide-react";


export default function Services() {
  return (
    <section className="services-section">
      <div className="services-container">

        {/* LEFT SIDE */}
        <div className="services-left">
          <button className="btn gray">Services</button>

          <h1>How can I help?</h1>

          <p className="description">
            From editorial shoots to personal portraits, I bring your
            vision to life with precision, creativity, and a deep
            understanding of light and composition.
          </p>

          <div className="includes">
            <p className="includes-title">All services include:</p>

            <div className="include-item">
              <Check size={18} />
              <span>Professional Editing</span>
            </div>

            <div className="include-item">
              <Check size={18} />
              <span>Edited & Unedited (RAW) Images</span>
            </div>

            <div className="include-item">
              <Check size={18} />
              <span>Personal and Commercial Licensing</span>
            </div>
          </div>

          <button className="btn blackBtn">View Portfolio</button>
        </div>

        {/* RIGHT SIDE */}
        <div className="services-right">

          <div className="service-card">
            <img src="/images/p.png" alt="fashion" />
            <div>
              <h3>Fashion & Editorial</h3>
              <p>
                Striking imagery for brands and publications,
                capturing style and personality.
              </p>
            </div>
          </div>

          <div className="service-card">
            <img src="/images/g.png" alt="brand" />
            <div>
              <h3>Brand & Commercial</h3>
              <p>
                High-impact photography for businesses,
                campaigns and products.
              </p>
            </div>
          </div>

          <div className="service-card">
            <img src="/images/sr.png" alt="portrait" />
            <div>
              <h3>Portrait & Studio</h3>
              <p>
                Professional headshots and portraits tailored
                to reflect your personality.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
