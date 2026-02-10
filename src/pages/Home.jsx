import { Link } from "react-router-dom";
import anasImg from "../assets/anas.jpg";
import kamalImg from "../assets/kamal.jpg";
import sathishImg from "../assets/sathish.jpg";
import chandruImg from "../assets/chandru.jpg";
import pravinImg from "../assets/pravin.jpg";
import praveenImg from "../assets/praveen.jpg";


function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <h1>Find the Perfect Developer</h1>
        <p>Hire trusted developers for your next project.</p>

        <div className="search-box">
          <input placeholder="Search developer role..." />
          <button>Search</button>
        </div>

        <Link to="/developers">
          <button className="primary-btn">Explore Developers</button>
        </Link>
      </section>

      {/* STATS */}
      <section className="stats">
        <div>
          <h2>150+</h2>
          <p>Developers</p>
        </div>
        <div>
          <h2>320+</h2>
          <p>Projects</p>
        </div>
        <div>
          <h2>98%</h2>
          <p>Success Rate</p>
        </div>
      </section>

      {/* PREVIEW CARDS */}
      <section className="preview">
        <h2>Top Developers</h2>

      <div className="preview-grid">
            <div className="preview-card">
              <img src={kamalImg} alt="Kamal" />
              <h3>Kamal</h3>
              <p>Senior Associate Software Engineer</p>
            </div>

            <div className="preview-card">
              <img src={chandruImg} alt="Chandru" />
              <h3>Chandru</h3>
              <p>Frontend Developer</p>
            </div> 

            <div className="preview-card">
              <img src={anasImg} alt="Anas Khan" />
              <h3>Anas Khan</h3>
              <p>Data Analyst</p>
            </div> 

            <div className="preview-card">
              <img src={praveenImg} alt="praveen" />
              <h3>praveen</h3>
              <p>AWS Developer</p>
            </div>

            <div className="preview-card">
              <img src={sathishImg} alt="Sathish" />
              <h3>Sathish</h3>
              <p>FULL STACK Developer</p>
            </div>

            <div className="preview-card">
              <img src={pravinImg} alt="Pravin" />
              <h3>Pravin</h3>
              <p>Frontend Developer</p>
            </div>
      </div>
    </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start your project today</h2>
        <br />
        <Link to="/add">
          <button className="primary-btn">Hire Developer</button>
        </Link>
      </section>
    </div>
    
  );
}

export default Home;
