export default function Portfolio(){
    return(
        <div className="portfolio-section">

          <div className="portfolio-text">
  <button className="btn gray">Portfolio</button>

  <h1>A look through my lens</h1>

  <p>
    Each frame tells a story, capturing genuine moments that showcase 
    <br />my style and vision. Browse through my favorite projects.
  </p>

  <p className="featured">Featured on</p>

  <div className="moving-words">
    <div className="words-track">
      <span>VOGUE</span>
      <span>ELLE</span>
      <span>Harper’s Bazaar</span>
      <span>National Geographic</span>
      <span>Forbes</span>

      
      <span>VOGUE</span>
      <span>ELLE</span>
      <span>Harper’s Bazaar</span>
      <span>National Geographic</span>
      <span>Forbes</span>
    </div>
  </div>
</div>
          <div className="cardsSection">
  <div className="cardsWrapper">

  
    <div className="row rowSticky">
      <div className="cardImg">
        <img src="/images/march.jpeg" alt="" />
        <div className="cardContent">
          <h2>Wild Bloom</h2>
          <p>March 12, 2025</p>
        </div>
      </div>

      <div className="cardImg">
        <img src="/images/q.jpeg" alt="" />
        <div className="cardContent">
          <h2>Golden Light</h2>
          <p>September 12, 2025</p>
        </div>
      </div>
    </div>

    
    <div className="row">
      <div className="cardImg" style={{zIndex: 3}}>
        <img src="/images/h.jpeg" alt="" />
        <div className="cardContent">
          <h2>Soft Shadow</h2>
          <p>August 12, 2025</p>
        </div>
      </div>

      <div className="cardImg" style={{zIndex: 3}}>
        <img src="/images/loch.jpeg" alt=""  />
        <div className="cardContent">
          <h2>Silent Lake</h2>
          <p>December 12, 2025</p>
        </div>
      </div>
    </div>

  </div>
</div>
        </div>
    )
}