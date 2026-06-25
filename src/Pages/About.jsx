import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

function About() {
  return (
    <section className="about">
      <div className="about-content">
        <span className="section-title">About</span>

        <h1>
          SAOOD MIAN is a Frontend Developer based in India.
        </h1>

        <h4>Who I Am</h4>

        <p>
          As a Frontend Developer with a strong foundation in JavaScript and
          React.js, I enjoy building responsive and interactive web
          applications. I focus on creating modern user experiences with clean
          code, reusable components, and scalable architectures.
        </p>

        <blockquote>
          "I don't just build pages — I build experiences that make visitors
          stay, explore, and come back."
        </blockquote>

        <hr />

        {/* Work Experience */}

        <div className="work-experience">
          <h2>Work Experience</h2>

          <ul>
            <li>
              Collaborated with the development team to build responsive and
              reusable React.js components using JavaScript (ES6+) and modern
              CSS, following component-based architecture and clean coding
              practices.
            </li>

            <li>
              Integrated REST APIs, fixed UI issues, and contributed to feature
              development in an Agile environment while utilizing Git workflows
              and maintaining code quality.
            </li>
          </ul>
        </div>

        <hr />

        {/* Skills */}

        <div className="skills">
          <h2>Skills & Tools</h2>

          <p>Technologies I use to build modern web applications.</p>

          <div className="skills-grid">
            <div className="skill-card">
              <h4>JavaScript</h4>
            </div>

            <div className="skill-card">
              <h4>React.js</h4>
            </div>

            <div className="skill-card">
              <h4>Tailwind CSS</h4>
            </div>

            <div className="skill-card">
              <h4>HTML5</h4>
            </div>

            <div className="skill-card">
                            <h4>CSS3</h4>

            </div>

            <div className="skill-card">
                            <h4>Tailwind</h4>

            </div>


            <div className="skill-card">
                            <h4>Bootstrap</h4>

            </div>



            <div className="skill-card">
                            <h4>Responsive Design</h4>

            </div>

            <div className="skill-card">
                            <h4>REST APIs</h4>

            </div>

            <div className="skill-card">
                            <h4>Git & GitHub</h4>

            </div>

            <div className="skill-card">
                            <h4>Python</h4>

            </div>

            <div className="skill-card">
                            <h4>FastAPI</h4>

            </div>

            <div className="skill-card">
                            <h4>PostgreSQL</h4>

            </div>

            <div className="skill-card">
              <h4>Authentication (bcrypt)</h4>
            </div>


            <div className="skill-card">
              <h4>Node.js</h4>
            </div>
          </div>

           
        </div>

        <hr />

        {/* Education */}

        <div className="education">
          <h2>Education</h2>

          <div className="edu-item">
            <h3>Invertis University</h3>

            <ul>
              <li>Bachelor of Computer Applications (BCA)</li>
              <li>CGPA: 7.4 / 10</li>
              <li>Expected Graduation: 2026</li>
            </ul>
          </div>
        </div>

        <hr />

        {/* Contact */}

        <div className="bottom-section">
          <div className="contact">
            <h2>Contact</h2>
            
            
            <p>saoodsaiyed@gmail.com</p>
            <div className="items-contact">
            <a
  href="https://www.instagram.com/syed.saood_/"
  target="_blank">
            <InstagramIcon/></a>
          <a href="https://x.com/Mian1Saood" target="_blank">
            <TwitterIcon/>
          </a>
          </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}

export default About;