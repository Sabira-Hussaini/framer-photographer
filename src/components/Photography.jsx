import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
export default function(){
     const [active, setActive] = useState("center");
    return(
        <div className="photography">
            <div className="matn">
                <h1>The perfect shot is just a conversation away</h1>
                <p>Reach out now and let's discuss bringing your vision to life with 
                    photography that truly captures what matters.</p>
                      <button className="btn blackBtn">Get in touch</button>
            </div>

   

          <div className="apStackSection">
      <div className={`apStackWrapper ${active}`}>

        {/* Left */}
        <div
          className="apStackItem apLeft"
          onClick={() => setActive("left")}
        >
          <img src="/images/h.jpeg" alt="" />
          <div className="apCorner tl"></div>
          <div className="apCorner tr"></div>
          <div className="apCorner bl"></div>
          <div className="apCorner br"></div>
        </div>

        {/* Center */}
        <div
          className="apStackItem apCenter"
          onClick={() => setActive("center")}
        >
          <img src="/images/sr.png" alt="" />
          <div className="apCorner tl"></div>
          <div className="apCorner tr"></div>
          <div className="apCorner bl"></div>
          <div className="apCorner br"></div>
        </div>

        {/* Right */}
        <div
          className="apStackItem apRight"
          onClick={() => setActive("right")}
        >
          <img src="/images/i.png" alt="" />
          <div className="apCorner tl"></div>
          <div className="apCorner tr"></div>
          <div className="apCorner bl"></div>
          <div className="apCorner br"></div>
        </div>

      </div>
      
    </div>

    <div className="apSocialLinks">

      <a href="#" className="apSocialItem">
        Instagram
        <ArrowUpRight className="apIcon" size={18} strokeWidth={1.5} />
      </a>

      <a href="#" className="apSocialItem">
        LinkedIn
        <ArrowUpRight className="apIcon" size={18} strokeWidth={1.5} />
      </a>

      <a href="#" className="apSocialItem">
        YouTube
        <ArrowUpRight className="apIcon" size={18} strokeWidth={1.5} />
      </a>

    </div>
    </div>
 
          
      
    )
}