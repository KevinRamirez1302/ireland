'use client';
import { motion } from 'framer-motion';
// import '../styles/fonts.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export const Decorations = () => {
  const decorations = [
    {
      emoji: '🎄',
      title: 'The Christmas Tree',
      description:
        'Decorated on Christmas Eve with lights, tinsel, and a star or angel on top. Many families have ornaments passed down through generations.',
    },
    {
      emoji: '🌿',
      title: 'Holly & Ivy',
      description:
        'Traditional greenery that symbolizes eternal life. Holly wreaths adorn doors, and ivy decorates mantels and windowsills.',
    },
    {
      emoji: '✨',
      title: 'Fairy Lights',
      description:
        'Irish homes and streets sparkle with thousands of twinkling lights, creating a magical atmosphere throughout the season.',
    },
    {
      emoji: '🔔',
      title: 'Christmas Bells',
      description:
        'Bells ring out to celebrate the birth of Christ and add a joyful sound to the festive season.',
    },
    {
      emoji: '⭐',
      title: 'The Nativity Scene',
      description:
        'A crib scene depicting the birth of Jesus is displayed prominently in homes and churches across Ireland.',
    },
    {
      emoji: '🎀',
      title: 'Red & Green Ribbons',
      description:
        'Traditional Christmas colors are woven throughout decorations, representing life, love, and the festive spirit.',
    },
  ];

  return (
    <section className="bg-slate-900 py-24">
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2 className="text-4xl md:text-5xl font-bold christmas-font text-white mb-4">
            Christmas Decorations
          </h2>
          <div className="w-24 h-1 bg-red-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Transform your home into a winter wonderland with traditional Irish
            Christmas decorations
          </p>
        </motion.div>

        {/* Decorations Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {decorations.map((item, index) => (
            <motion.div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-red-500/50 transition-all group"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                className="text-5xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                {item.emoji}
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-red-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorating Tip */}
        <motion.div
          className="mt-16 bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-red-700/30"
          variants={itemVariants}
        >
          <div className="flex items-start space-x-4">
            <span className="text-4xl">💡</span>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Decorating Tradition
              </h3>
              <p className="text-gray-300">
                In Ireland, homes are traditionally decorated on December 8th,
                the Feast of the Immaculate Conception. This marks the official
                start of the Christmas season, and families come together to
                transform their homes into festive sanctuaries filled with
                warmth and joy.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <div className="flex justify-center mt-12">
        <div className="w-full  max-w-2xl aspect-video">
          <iframe
            className="w-full h-full rounded-xl shadow-lg "
            src="https://www.youtube.com/embed/_PNrWv7jOqg?si=yCeNvU-RXoQzGqSn"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};
