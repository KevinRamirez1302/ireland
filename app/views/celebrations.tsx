'use client';
import { motion } from 'framer-motion';
import '../styles/fonts.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
  },
};

export const Celebrations = () => {
  const events = [
    {
      date: 'December 8th',
      emoji: '🎄',
      title: 'Start of Christmas Season',
      description:
        'Decorations go up and the festive spirit officially begins across Ireland.',
    },
    {
      date: 'December 24th',
      emoji: '🕯️',
      title: 'Christmas Eve',
      description:
        'The Christmas candle is lit, families attend Midnight Mass, and excitement builds for Christmas Day.',
    },
    {
      date: 'December 25th',
      emoji: '🎁',
      title: 'Christmas Day',
      description:
        'Families gather for a festive dinner, exchange gifts, and enjoy quality time together.',
    },
    {
      date: 'December 26th',
      emoji: '🐴',
      title: "St. Stephen's Day",
      description:
        'Also known as Wren Day, with traditional music, dancing, and the Wren Boys procession.',
    },
    {
      date: 'January 6th',
      emoji: '👑',
      title: 'Little Christmas',
      description:
        "Women's Christmas or Epiphany, when women traditionally take the day off while men do the housework.",
    },
  ];

  const musicTraditions = [
    {
      icon: '🎵',
      title: 'Carol Singing',
      description:
        "Groups go door-to-door singing traditional carols like 'Silent Night' and 'The Holly and the Ivy'.",
    },
    {
      icon: '🎻',
      title: 'Irish Music Sessions',
      description:
        'Pubs come alive with traditional Irish music, fiddles, tin whistles, and bodhráns creating festive melodies.',
    },
    {
      icon: '💃',
      title: 'Christmas Dancing',
      description:
        'Traditional Irish dancing and ceílí dances bring communities together in celebration.',
    },
  ];

  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold christmas-font text-white mb-4">
            Christmas Celebrations
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Experience the joy and warmth of Irish Christmas festivities
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Christmas Calendar
          </h3>
          <div className="space-y-6">
            {events.map((event, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-4 bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-yellow-500/50 transition-all"
                variants={itemVariants}
                whileHover={{ x: 10 }}
              >
                <div className="flex-shrink-0">
                  <div className="text-4xl">{event.emoji}</div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-baseline space-x-3 mb-2">
                    <span className="text-yellow-400 font-semibold text-sm">
                      {event.date}
                    </span>
                    <h4 className="text-xl font-semibold text-white">
                      {event.title}
                    </h4>
                  </div>
                  <p className="text-gray-400">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Music & Dancing */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Music & Dance
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {musicTraditions.map((item, index) => (
              <motion.div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 text-center hover:border-yellow-500/50 transition-all"
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <motion.div
                  className="text-5xl mb-4"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                >
                  {item.icon}
                </motion.div>
                <h4 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Fun Fact */}
        <motion.div
          className="mt-16 bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-2xl p-8 border border-yellow-700/30"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-start space-x-4">
            <span className="text-4xl">🎪</span>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                The Wren Boys
              </h3>
              <p className="text-gray-300">
                On St. Stephen&apos;s Day, groups of &quot;Wren Boys&quot; dress
                in colorful costumes and masks, going from house to house
                playing music and performing. This ancient tradition dates back
                centuries and celebrates community spirit. Today, it&apos;s a
                beloved custom that keeps Irish heritage alive, with processions
                raising money for local charities.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
