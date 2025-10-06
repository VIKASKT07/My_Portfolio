import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import profilePhoto from '../../vikas.jpeg';
import { useRef } from 'react';
import { Code, Lightbulb, Trophy } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About = ({ darkMode }: AboutProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-3xl"></div>
              <div className={`relative rounded-2xl p-1 bg-gradient-to-br from-orange-500 to-red-500`}>
                <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8`}>
                  <div className="w-80 sm:w-96 rounded-2xl border-4 border-orange-500/30 bg-black/5">
                    <img
                      src={profilePhoto}
                      alt="Profile"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className={`rounded-2xl p-8 border-2 ${
              darkMode ? 'bg-gray-800/50 border-orange-500/30' : 'bg-gray-50 border-orange-500/20'
            }`}>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                About Me
              </h3>

              <p className={`text-lg mb-4 leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                I'm Vikas KT, a Computer Science undergraduate at RV College of Engineering with a CGPA of 8.92.
                I am very interested in ML and enjoy applying ML and other technologies to real world problems.
              </p>

              <p className={`text-lg mb-4 leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Recent work includes a grievance platform with AI assistance and multilingual support,
                medical image segmentation using MONAI/PyTorch, a gesture-controlled holographic display,
                and an IoT beehive monitoring system.
                Attended international conference of sports engineering at New Delhi where i published 3 papers
              </p>

              <p className={`text-lg mb-8 leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Outside academics, I play cricket and participate in hackathons. I am part of college hockey team and emerged as runners up in VTU state level hockey competition 2024.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                  darkMode ? 'bg-gray-900/50 border-orange-500/30' : 'bg-white border-orange-500/20'
                }`}>
                  <Code className="w-8 h-8 text-orange-500 mb-2" />
                  <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Full Stack
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    MERN Stack Development
                  </p>
                </div>

                <div className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                  darkMode ? 'bg-gray-900/50 border-orange-500/30' : 'bg-white border-orange-500/20'
                }`}>
                  <Lightbulb className="w-8 h-8 text-orange-500 mb-2" />
                  <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    AI/ML
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Computer Vision, NLP, LLMs
                  </p>
                </div>

                <div className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                  darkMode ? 'bg-gray-900/50 border-orange-500/30' : 'bg-white border-orange-500/20'
                }`}>
                  <Trophy className="w-8 h-8 text-orange-500 mb-2" />
                  <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Sports
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Cricket, Hockey, Football
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
