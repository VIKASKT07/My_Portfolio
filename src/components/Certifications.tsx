import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, ExternalLink } from 'lucide-react';

interface CertificationsProps {
  darkMode: boolean;
}

const Certifications = ({ darkMode }: CertificationsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const certifications = [
    {
      title: 'Full Stack Web Development',
      issuer: 'Technook fron IIT Roorkee',
      date: '2024',
      image: '/tech.jpg',
    },
    {
      title: 'Data science for engineers(NPTEL)',
      issuer: 'IIT Madras',
      date: '2024',
      image: '/datascience.png',
    },
    {
      title: 'Decision Modeling(NPTEL)',
      issuer: 'IIT Khargpur',
      date: '2025',
      image: '/dec.jpg',
    },
    {
      title: 'AI foundation associate(in progress)',
      issuer: 'Oracle',
      date: '2025',
      image: '/ora.jpg',
    },
    {
      title: 'Generative AI professional(in progress)',
      issuer: 'Oracle',
      date: '2025',
      image: '/ora.jpg',
    },
    {
      title: 'Best project certificate',
      issuer: 'RV college of engineering',
      date: '2023',
      image: '/el.jpg',
    },
    {
      title: 'Java springboard',
      issuer: 'Infosys',
      date: '2024',
      image: '/info.jpg',
    }
  ];

  return (
    <section
      id="certifications"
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
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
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
                    ? 'bg-gray-800 border-orange-500/30 hover:border-orange-500'
                    : 'bg-white border-orange-500/20 hover:border-orange-500'
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <div className="p-2 bg-orange-500 rounded-full">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {cert.title}
                  </h3>

                  <p className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {cert.issuer}
                  </p>

                  <p className={`text-xs mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {cert.date}
                  </p>

                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-orange-500 font-medium text-sm hover:text-orange-600 transition-colors duration-300"
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
