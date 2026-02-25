import { Star } from "lucide-react";

export default function Gallery() {
  return (
    <div className="vizart">
      {/* Left Image */}
      <img src="/images/br.png" alt="left" className="side-img left-img" />
      <div className="main">
<div className="center-row">
        <img src="/images/le.png" alt="center1" className="center-img" />
        <img src="/images/x.png" alt="center2" className="man center-img" />
        <img src="/images/re.png" alt="center3" className="center-img" />
      </div>

      {/* Stars */}
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <Star key={i} color="orange" fill="orange" size={22} />
        ))}
      </div>
      <div className="text">
        <h2>Trusted by brand & creative worldwide</h2>
        <p>Over 100 brands and creatives trust me to capture <br/> their stories through bold, refined imagery.</p>
      </div>
      </div>
      

      {/* Right Image */}
     
   <img src="/images/brr.png" alt="right" className="side-img right-img" />
 

  
  </div>

 
  );
}
