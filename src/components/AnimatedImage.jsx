import { useEffect } from "react";
import { Star } from "lucide-react";

export default function AnimatedImage() {
  useEffect(() => {
    const imgs = document.querySelectorAll(".img-left, .img-right");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.5 }
    );

    imgs.forEach((img) => observer.observe(img));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section">
      <div className="matn">
        <button className="btn gray">Benefit</button>
        <h1>Why work with me?</h1>
        <p>
          Great photography is more than a service—it is an
          experience built on collaboration, trust, and creativity.
        </p>
      </div>

      <div className="grid-image">

        {/* First row: 3 cards */}
        <div className="first-row">
          <div className="card years">
           <div className="flex-grid">
  <div className="grid1">
    <div className="img12" style={{ '--rotate': '-18deg' }}>
      <img src="/images/aa.png" className="imgs1" />
    </div>
    <div className="img22" style={{ '--rotate': '5deg' }}>
      <img src="/images/kk.png" className="imgs" />
    </div>
    <div className="img32" style={{ '--rotate': '12deg' }}>
      <img src="/images/j.png" className="imgs2" />
    </div>
  </div>
  <div className="grid2">
    <div className="img42" style={{ '--rotate': '15deg' }}>
      <img src="/images/z.png" className="img" />
    </div>
    <div className="img52" style={{ '--rotate': '-8deg' }}>
      <img src="/images/r.png" className="img" />
    </div>
  </div>
</div>
            <h3 style={{marginTop: "100px"}}>Over 10+ years experience</h3>
          </div>

          <div className="card camera">
            <h3 style={{marginTop: "0px"}}>Shot with the best camera gear</h3>
            <img src="/images/be.png" />
          </div>

          <div
            className="card editing"
            style={{ backgroundImage: `url("/images/f.jpeg")` }}
          >
            <h3 style={{marginTop: "0px"}}>Professional editing included</h3>
          </div>
        </div>

        {/* Second row */}
        <div className="row2">
          {/* ONLY seamless card */}
          <div className="card seamless">
            <div className="img-container">
              <img src="/images/ha1.png" className="img-left" />
              <img src="/images/ha2.png" className="img-right" />
            </div>
            <h3>Seamless client experience</h3>
          </div>

          <div className="layoutGrid">
            {/* TOP CARD */}
            <div className="fix">
              <div
                className="card tailored"
                style={{ backgroundImage: `url("/images/l.png")` }}
              >
                <div className="ovarly" style={{width: "200px", opacity: 5}}>
                  <h3>Tailored to your vision</h3>
                </div>
              </div>
            </div>

            {/* BOTTOM TWO CARDS */}
            <div className="cardsGrid">
              <div className="stateCard">
                <div className="card statsCard">
                  <div className="leftContent">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} color="orange" fill="orange" size={18} />
                      ))}
                    </div>
                    <h2 style={{fontSize: "60px", marginTop: "20px", marginLeft: "20px"}}>524</h2>
                    <p style={{fontSize: "20px", marginTop: "-30px", marginLeft: "20px"}}>
                      Satisfied clients
                    </p>
                  </div>

                  <div className="imgRound">
                    <img src="/images/r.png" alt="" />
                    <img src="/images/k.png" alt="" />
                    <img src="/images/l.png" alt="" />
                  </div>
                </div>
              </div>

              <div className="card turnaround">
                <h3 style={{marginTop: "0", marginBottom: "0"}}>7 day turnaround</h3>
                <img src="/images/q.jpeg" style={{borderRadius:"50%", marginTop: '0', width: "100%", height: "auto"}}/>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}