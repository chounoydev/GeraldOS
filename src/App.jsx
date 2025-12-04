import {
  FaEnvelope, FaPhone, FaFacebook, FaInstagram, FaMoon, FaSun, FaUser, FaGraduationCap,
  FaProjectDiagram, FaTools, FaMapMarkerAlt, FaCircle, FaHtml5, FaCss3Alt, FaBootstrap,
  FaJsSquare, FaReact, FaPhp, FaFigma, FaGitAlt, FaGithub, FaCuttlefish
} from "react-icons/fa";
import { SiTailwindcss, SiVite, SiNextdotjs, SiMysql } from "react-icons/si";

export default function App() {
  const portfolioItems = [
    {
      id: 1,
      title: "CPU Scheduling Simulator",
      description:
        "The CPU Scheduling Simulator is an interactive tool that demonstrates how CPU scheduling algorithms manage process execution inside an operating system. It visually shows how processes are selected, how long they wait, and how the CPU distributes time among tasks.",
      link: "https://cpu-scheduling-algorithms.netlify.app/",
      image: "/CPU Scheduling Simulators.PNG",
      openInNewTab: true,
    },
    {
      id: 2,
      title: "E-commerce Shop",
      description:
        "An E-commerce Shop is an online platform that allows customers to browse products, add items to a cart, and complete purchases through a secure checkout process. It typically includes features such as product listings, categories, user authentication, order tracking, and payment integration.",
      link: "https://mastering-react-and-api-integration.vercel.app",
      image: "/E-Commerce.PNG",
      openInNewTab: true,
    },
  ];

  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-maroon-500" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-maroon-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-maroon-400" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-maroon-500" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-maroon-400" /> },
    { name: "C#", icon: <FaCuttlefish className="text-maroon-400" /> },
    { name: "React", icon: <FaReact className="text-maroon-400" /> },
    { name: "Vite", icon: <SiVite className="text-maroon-400" /> },
    { name: "PHP", icon: <FaPhp className="text-maroon-500" /> },
    { name: "MySQL", icon: <SiMysql className="text-maroon-500" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black" /> },
    { name: "UI Design (Figma)", icon: <FaFigma className="text-maroon-500" /> },
    { name: "GitHub", icon: <FaGithub className="text-black" /> },
    { name: "Git", icon: <FaGitAlt className="text-maroon-500" /> },
  ];

  return (
    <div className="bg-black min-h-screen font-mono text-gray-100 transition-colors duration-300">

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-12">

        {/* HERO SECTION */}
        <header className="flex flex-col md:flex-row items-center gap-6 p-6 bg-gray-900 border-4 border-maroon-500 rounded-none shadow-inner shadow-maroon-700">
          <img
            src="litang.jpg"
            alt="litang"
            className="w-36 h-36 rounded-none shadow-md hover:scale-110 transition-transform duration-150"
          />
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold mb-2 text-maroon-500 uppercase tracking-widest">Gerald E Litang</h2>
            <p className="flex items-center gap-2 text-gray-300 mb-1">
              <FaMapMarkerAlt className="text-maroon-500" /> Bangbang Cordova, Cebu
            </p>
            <p className="text-lg font-bold mb-4 text-gray-200 uppercase tracking-wide">IT Student</p>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:angoringedwin12@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-maroon-500 text-black font-bold uppercase tracking-wide rounded-none hover:bg-maroon-600 border-2 border-maroon-500 transition duration-150"
              >
                <FaEnvelope /> Send Email
              </a>
              <button
                type="button"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-maroon-500 font-bold uppercase tracking-wide rounded-none hover:bg-gray-700 border-2 border-maroon-500 transition duration-150"
              >
                <FaProjectDiagram /> View Projects
              </button>
            </div>
          </div>
        </header>

        {/* ABOUT + EDUCATION */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-gray-900 border-4 border-maroon-500 rounded-none shadow-inner shadow-maroon-700">
            <h4 className="font-bold text-xl mb-3 flex items-center gap-2 text-maroon-500 uppercase tracking-wide">
              <FaUser /> About
            </h4>
            <p className="text-gray-300">
              I am an enthusiastic and dedicated Information Technology student with a strong foundation in web development, IT support, and software troubleshooting. I am passionate about solving technical problems, analyzing system operations, and developing practical solutions to improve efficiency and user experience.
            </p>
          </div>

          <div className="p-6 bg-gray-900 border-4 border-maroon-500 rounded-none shadow-inner shadow-maroon-700">
            <h4 className="font-bold text-xl mb-3 flex items-center gap-2 text-maroon-500 uppercase tracking-wide">
              <FaGraduationCap /> Educational Background
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2">
                <FaCircle className="text-maroon-500 text-xs mr-5" />
                <span><strong>2023 — College</strong><br />Cordova Public College</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCircle className="text-maroon-500 text-xs mr-5" />
                <span><strong>2022 - 2023 — Senior High</strong><br />Cordova National Highschool</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCircle className="text-maroon-500 text-xs mr-5" />
                <span><strong>2018 - 2020 — Junior High</strong><br />Cordova National Highschool</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCircle className="text-maroon-500 text-xs mr-5" />
                <span><strong>2011 - 2017 — Elementary</strong><br />Day-as Elementary School</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CONTACT INFO */}
        <section className="p-6 bg-gray-900 border-4 border-maroon-500 rounded-none shadow-inner shadow-maroon-700">
          <h3 className="text-3xl font-bold mb-4 flex items-center gap-3 text-maroon-500 uppercase tracking-wide">
            <FaEnvelope /> Contact Info
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <a className="flex items-center gap-3 px-6 py-4 bg-gray-800 border-2 border-maroon-500 rounded-none hover:bg-gray-700 transition duration-150">
              <FaEnvelope className="text-maroon-500 text-2xl" />
              <span className="text-maroon-500 font-bold uppercase tracking-wider">menshaa14@gmail.com</span>
            </a>
            <a className="flex items-center gap-3 px-6 py-4 bg-gray-800 border-2 border-maroon-500 rounded-none hover:bg-gray-700 transition duration-150">
              <FaPhone className="text-maroon-500 text-2xl" />
              <span className="text-maroon-500 font-bold uppercase tracking-wider">+63 916 517 6542</span>
            </a>
            <a href="https://www.facebook.com/jo.gee.3382" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-4 bg-gray-800 border-2 border-maroon-500 rounded-none hover:bg-gray-700 transition duration-150">
              <FaFacebook className="text-maroon-500 text-2xl" />
              <span className="text-maroon-500 font-bold uppercase tracking-wider">Facebook</span>
            </a>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="space-y-10">
          <h3 className="text-3xl font-bold flex items-center gap-3 text-maroon-500 uppercase tracking-wide">
            <FaProjectDiagram /> Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {portfolioItems.map((project) => (
              <div
                key={project.id}
                className="bg-gray-900 border-4 border-maroon-500 rounded-none shadow-inner shadow-maroon-700 overflow-hidden transform hover:scale-110 transition-transform duration-150 flex flex-col"
              >
                <div className="h-56 w-full overflow-hidden rounded-none">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-2xl font-bold text-maroon-500 mb-3 uppercase tracking-wide">{project.title}</h4>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                  </div>
                  <a
                    href={project.link}
                    target={project.openInNewTab ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="self-start px-6 py-3 bg-maroon-500 text-black font-bold uppercase tracking-wide rounded-none hover:bg-maroon-600 transition duration-150"
                  >
                    View Project
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
