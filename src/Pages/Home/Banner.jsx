import { useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

const Banner = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      const res = await axios.get(`https://climate-3swo.onrender.com/search?q=${query}`);
      setResults(res.data);
    } catch (error) {
      console.error("Search failed", error);
    }
  };

  return (
    <>
      {/* Banner Section */}
      <section className="relative w-full h-screen overflow-hidden">
        {/* YouTube iframe background */}
        <div className="absolute top-0 left-0 w-full h-full inset-0 -z-10">
          <iframe
            className="absolute top-0 left-0 w-[100.77vh] h-screen md:w-[100vw] md:h-[56.25vw] object-cover pointer-events-none"
            src="https://www.youtube.com/embed/Twp5bzYwozE?autoplay=1&mute=1&loop=1&playlist=Twp5bzYwozE&controls=0&modestbranding=1&rel=0&playsinline=1"
            title="Background Video"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70 -z-10" />

        {/* Text & Search */}
        <div className="relative z-10 flex flex-col items-center justify-center text-white text-center px-4 h-full">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg"
          >
            Let Nature Breathe
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl max-w-3xl mb-8 drop-shadow-md"
          >
            Share ideas, raise awareness, and take action for a sustainable future.
          </motion.p>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="relative w-full max-w-md"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300" />
            <input
              type="text"
              placeholder="Search discussions or tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full pl-12 pr-4 py-3 rounded-full text-black bg-white/90 shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-300"
            />
          </motion.div>
        </div>
      </section>

      {/* Search Results Section */}
      {results.length > 0 && (
        <div className="px-4 py-10 bg-white">
          <h2 className="text-2xl font-bold mb-4 text-green-700">Search Results</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((post, i) => (
              <div
                key={i}
                className="border rounded-xl shadow hover:shadow-xl transition overflow-hidden"
              >
                <img
                  src={post.postImage}
                  alt={post.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold">{post.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {post.description.slice(0, 100)}...
                  </p>
                  <div className="text-xs text-green-600">
                    #{post.tags.join(" #")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Banner;
