import {
  FaRobot,
  FaBullhorn,
  FaLaptopCode,
  FaCalculator,
  FaComments,
  FaVideo,
  FaPaintBrush,
} from "react-icons/fa";

export default function CareerTracks() {
  const tracks = [
    { icon: <FaRobot />, title: "AI Prompt Engineering", desc: "Build AI solutions and intelligent systems." },
    { icon: <FaBullhorn />, title: "AI Digital Marketing", desc: "Grow brands using AI-driven marketing strategies." },
    { icon: <FaLaptopCode />, title: "AI Full Stack Development", desc: "Build modern web apps with AI integration." },
    { icon: <FaCalculator />, title: "Accounts & Finance", desc: "Build a strong foundation in accounting & finance." },
    { icon: <FaComments />, title: "English Communication", desc: "Enhance communication and workplace skills." },
    { icon: <FaVideo />, title: "AI Video Editing", desc: "Create professional videos using AI tools." },
    { icon: <FaPaintBrush />, title: "AI Graphic Designing", desc: "Design stunning visuals with AI-powered tools." },
  ];

  return (
    <section className="career-tracks-section">
      <div className="container">
        <h2 className="section-title">Explore Career Paths</h2>
        <div className="tracks-grid">
          {tracks.map((track, idx) => (
            <div key={idx} className="track-card">
              <div className="track-icon-wrapper">{track.icon}</div>
              <h4>{track.title}</h4>
              <p>{track.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
