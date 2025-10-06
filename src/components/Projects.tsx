import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects = ({ darkMode }: ProjectsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'GRASP: Grievance Recording And Support Platform',
      description:
        'Full-stack grievance platform with role-based dashboards and AI assistant. Real-time multilingual support via Google Translate API; streamlined tracking with status updates and categorization.',
      technologies: ['MERN', 'React', 'Node.js', 'MongoDB', 'Google Translate API'],
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'May 2025',
    },
    {
      title: 'Holographic Display with Gesture Recognition',
      description:
        'Real-time 3D rendering (shapes, DNA) with dynamic interaction. Precise hand and finger tracking to translate gestures into commands.',
      technologies: ['Three.js', 'Mediapipe', 'Computer Vision'],
      image: 'https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Aug 2025',
      link: 'https://github.com/VIKASKT07/68_Coding-kannadigas',
    },
    {
      title: 'Medical Imaging Segmentation with MONAI',
      description:
        'Multi-class brain tumor and retinal vessel segmentation. Preprocessing with MONAI; compared 3D/2D UNet, UNet++, SegResNet, DeepLabV3+ across metrics.',
      technologies: ['MONAI', 'PyTorch', '3D UNet', 'DeepLabV3+', 'Computer Vision'],
      image: 'https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Sep 2025',
      link: 'https://www.kaggle.com/code/suprth05/retinal-blood-vessels',
    },
    {
      title: 'Smart Beehive Management System',
      description:
        'IOT-based bee hive monitoring with ESP32, sensors (DHT11, MQ2, HX711, LDR). Dual dashboard: Blynk for alerts, Flask + SQLite for historical data. Automated fan control.',
      technologies: ['ESP32', 'HX711+Load Cell', 'Flask', 'SQLite', 'IoT'],
      image: 'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'June 2025',
      link: 'https://github.com/VIKASKT07/Bee-Hive-Monitoring-System',
    },
    {
      title: 'Convex Hull Visualizer',
      description:
        'Interactive convex hull visualizer with Graham Scan, QuickHull, and Jarvis March algorithm implementation. Supports point input, CSV upload (lat/lon), step-by-step simulation, and metrics.',
      technologies: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Plotly'],
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Mar 2025',
      link: 'https://github.com/VIKASKT07/Convex-Hull-Visualizer',
    },
    {
      title: 'Air Pollution Monitor',
      description:
        'Live air quality map using Leaflet.js and OpenWeather API. City search, AQI panel (CO, NO₂, O₃, PM2.5, PM10, SO₂), 48h history with noUiSlider, legend, and CFC calculation.',
      technologies: ['JavaScript', 'Leaflet.js', 'OpenWeather API', 'noUiSlider', 'HTML/CSS'],
      image: 'https://images.pexels.com/photos/459728/pexels-photo-459728.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Jun 2024',
      link: 'https://github.com/VIKASKT07/Air_quality_monitoring_system',
    },
    {
      title: 'TechPulse',
      description:
        'Full-stack technical news providing app with auth, sessions, feedback mechanism, and an AI-assistant for users to interact and discuss only on current technical advancements. Uses SQLite with SQLAlchemy and secure bcrypt hashing.',
      technologies: ['API integration', 'Flask', 'SQLite', 'Flask-Login', 'Flask-Bcrypt', 'CORS'],
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Nov 2024',
      link: 'https://github.com/VIKASKT07/Techpulsechatbot',
    },
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          <p className={`mt-6 text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Here are some of the projects I've worked on, showcasing my skills in web development and data science.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group"
            >
              <div
                className={`rounded-2xl overflow-hidden border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  darkMode
                    ? 'bg-gray-900 border-orange-500/30 hover:border-orange-500'
                    : 'bg-white border-orange-500/20 hover:border-orange-500'
                }`}
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-orange-500/90 text-white text-xs rounded-full">
                      {project.date}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h3>

                  <p className={`text-sm mb-4 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          darkMode
                            ? 'bg-gray-800 text-gray-300'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-orange-500 font-medium hover:text-orange-600 transition-colors duration-300"
                    >
                      <span>View Project</span>
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center space-x-2 text-orange-500/70 font-medium cursor-default">
                      <span>View Project</span>
                      <ExternalLink size={16} />
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
