import { Link } from "react-router-dom";
import schoolBg from "../assets/images/school-bg.jpg";
import { FiBell } from "react-icons/fi";

const Home = () => {
  return (
    <div className="w-full bg-white">
      <section className="relative h-[75vh] w-full overflow-hidden">
        <img
          src={schoolBg}
          alt="MERN School Hero"
          className="absolute inset-0 h-full w-full object-cover scale-110 animate-heroZoom"
        />

        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent" />

        <div className="absolute top-1/4 left-10 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl animate-float" />

        <div className="relative z-10 flex h-full items-center px-6 md:px-20">
          <div className="max-w-xl text-white animate-heroFade">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              Welcome to
            </h1>

            <h2 className="text-3xl md:text-5xl font-extrabold text-yellow-500 mt-2">
              Little Heaven English Academy
            </h2>

            <p className="mt-5 text-gray-200 text-base md:text-lg leading-relaxed">
              Fostering excellence, innovation, and character building since
              2064 B.S. Join us in shaping the future of education.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex gap-4 flex-wrap">
              <Link
                to="/admission"
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg hover:scale-105 transform"
              >
                Apply Now
              </Link>

              <Link
                to="/about"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg hover:scale-105 transform"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Board Link Section */}
      <section className="py-8 bg-gray-50 relative -mt-6 z-20 flex justify-center">
        <Link 
          to="/notices" 
          className="group flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-lg border border-primary/10 hover:shadow-xl hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="bg-primary/10 text-primary p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-colors duration-300">
             <FiBell className="w-5 h-5 animate-bounce" />
          </div>
          <span className="font-bold text-gray-800 text-lg group-hover:text-primary transition-colors duration-300">
            View Latest School Notices
          </span>
          <div className="bg-gray-100 text-gray-500 rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300 ml-2">
            →
          </div>
        </Link>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-8 text-center text-primary w-1/2 mx-auto">
            <div className="p-6 bg-blue-50 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300">
              <h3 className="text-4xl font-black mb-2">18+</h3>
              <p className="font-medium text-gray-600">Years of Excellence</p>
            </div>

            <div className="p-6 bg-blue-50 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300">
              <h3 className="text-4xl font-black mb-2">100%</h3>
              <p className="font-medium text-gray-600">Pass Rate</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300">
              <div className="text-secondary text-5xl mb-4 text-center w-full block">
                📚
              </div>
              <h3 className="text-xl font-bold mb-3">Modern Curriculum</h3>
              <p className="text-gray-600">
                Holistic education integrating academics, STEM, arts, languages, life skills, physical fitness, digital literacy, creativity, and critical thinking.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300">
              <div className="text-secondary text-5xl mb-4 text-center w-full block">
                🏆
              </div>
              <h3 className="text-xl font-bold mb-3">Extracurriculars</h3>
              <p className="text-gray-600">
                Holistic development through sports, arts, and technology clubs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300">
              <div className="text-secondary text-5xl mb-4 text-center w-full block">
                🏫
              </div>
              <h3 className="text-xl font-bold mb-3">Best Infrastructure</h3>
              <p className="text-gray-600">
                State of the art labs, libraries, and smart classrooms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroZoom {
          from { transform: scale(1.2); }
          to { transform: scale(1.05); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .animate-heroFade { animation: heroFade 1s ease-out forwards; }
        .animate-heroZoom { animation: heroZoom 8s ease-out forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Home;
