import { useState, useEffect } from 'react';
import './App.css'; 

function App() {
  const fullText = "Jeremie G. Caasi - My Portfolio";
  const [typingText, setTypingText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setTypingText(fullText.slice(0, index + 1));
      index++;

      if (index === fullText.length) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const showMessage = () => {
    alert("Welcome to my portfolio website!");
  };

  return (
    <>
      <h2>My Portfolio</h2>

      <nav>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section id="home" className="section">

        {/* Put profile.jpg inside public folder */}
        <img src="639609291_4349758591973069_5280478304544984748_n.jpg" alt="Profile" width="150" />

        <h1>{typingText}</h1>

        <p>BSIT Student | Future Developer</p>

        <br />

        <a href="https://github.com" target="_blank" rel="noreferrer">
          Visit My GitHub
        </a>

        <br /><br />

        <button onClick={showMessage}>
          Click Me
        </button>

      </section>

      {/* About */}
      <section id="about" className="section fade">
        <h2>About Me</h2>

        <p>
          I am a BSIT student interested in programming,
          system development, and technology.
          I enjoy building simple systems and learning
          new programming concepts.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section fade">

        <h2>Skills</h2>

        <div className="skills-container">
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">JavaScript</div>
          <div className="skill">Java</div>
          <div className="skill">Arduino</div>
        </div>

      </section>

      {/* Projects */}
      <section id="projects" className="section fade">

        <h2>Projects</h2>

        <div className="projects-container">

          <div className="card">
            <h3>SDPC - Student Developer Project Connection</h3>

            <p>
              Centralized Web-Based Collaborative Platform
              with AI Client Matching for Student Developers
              in San Jose Del Monte, Bulacan.
            </p>
          </div>

          <div className="card">
            <h3>SecureRide Lite</h3>

            <p>
              An IoT anti-theft alarm system using Arduino.
            </p>
          </div>

          <div className="card">
            <h3>Web Activities</h3>

            <p>
              Simple HTML, CSS, and JavaScript projects.
            </p>
          </div>

        </div>

      </section>

      {/* Contact */}
      <section id="contact" className="section fade">

        <h2>Contact</h2>

        <p>Email: hirotwo@gmail.com</p>

      </section>

      <footer>
        <p>© 2026 My Portfolio JCaasi</p>
      </footer>
    </>
  );
}

export default App;