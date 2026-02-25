export default function Blog(){
    return(
        <div className="section">
 <div className="section-blog">
            <div className="left">
                <button className="btn gray">Blog</button>
                <h1>Behind the lens</h1>
                <p>Thoughts, insights, and stories from my photography journey.
                     Take a peek into my creative process and recent projects.</p>
            </div>
            <div className="right">
                <button className="btn blackBtn">View all posts</button>
            </div>
        </div>



        <div className="photo">
            <div className="mirrorSection">
<div className="imgBar">
    <img src="/images/mir.png"  />
</div>
<div className="mirText">
    <button className="btn blackBtn">Must Read</button>
    <h1>Full Frame Vs. Crop sensor:
        which for photography?

    </h1>
    <p>
        Your editorial eye is exceptional.
         You delivered images that told
         a complete story while staying exactly on brief.
         Your editorial eye is exceptional. You delivered images
          that told a complete story while staying exactly on brief.
    </p>
    <div className="copy">
        <p>By August binner ©</p>
        <button className="brown">Gear</button>
    </div>
</div>
            </div>
        </div>
        <div className="grid-row">
            <div className="first-card">
                <img src="/images/p1.png" alt="" />
                <div className="lightnig-flex">
                    <p>Finding Natural Light in Unexpected 
                        Places</p>
<button className="btn-green">Lightning</button>
                </div>
            </div>

             <div className="first-card">
                <img src="/images/kh.png" alt="" />
                <div className="lightnig-flex">
                    <p>Finding Natural Light in Unexpected 
                        Places</p>
<button className="btn-gold">Editing</button>
                </div>
            </div>

             <div className="first-card">
                <img src="/images/l.png" alt="" />
                <div className="lightnig-flex">
                    <p>Finding Natural Light in Unexpected 
                        Places</p>
<button className="btn-blue">Bussiness</button>
                </div>
            </div>
        </div>
        </div>
       
    )
}