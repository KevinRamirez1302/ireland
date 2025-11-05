'use client';
import { motion } from 'framer-motion';
import '../styles/fonts.css';
import Image from 'next/image';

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
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export const Food = () => {
  const foodItems = [
    {
      emoji: '🍗',
      title: 'Christmas Turkey or Ham',
      description:
        'The centerpiece of the Irish Christmas dinner. Many families prepare both turkey and ham, often glazed with honey or brown sugar.',
    },
    {
      emoji: '🥔',
      title: 'Roast Potatoes & Vegetables',
      description:
        'Golden roast potatoes, Brussels sprouts, carrots, and parsnips are essential sides that complete the festive meal.',
    },
    {
      emoji: '🍰',
      title: 'Christmas Pudding',
      description:
        'A rich, dark pudding filled with dried fruits and spices, traditionally set alight with brandy and served with brandy butter.',
    },
    {
      emoji: '🥧',
      title: 'Mince Pies',
      description:
        'Sweet pastries filled with spiced fruit mince, a must-have treat throughout the Christmas season.',
    },
    {
      emoji: '🍞',
      title: 'Christmas Cake',
      description:
        'A fruit cake covered in marzipan and royal icing, often decorated with festive scenes and enjoyed throughout the holidays.',
    },
    {
      emoji: '🥃',
      title: 'Irish Whiskey & Baileys',
      description:
        'No Irish Christmas is complete without a glass of Irish whiskey or Baileys Irish Cream to toast the season.',
    },
  ];

  return (
    <section className="bg-slate-900 py-24">
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h1 className="text-4xl md:text-5xl font-bold christmas-font text-white mb-4">
            Irish Christmas Food
          </h1>
          <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Savor the delicious flavors of a traditional Irish Christmas feast
          </p>
        </motion.div>

        {/* Food Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {foodItems.map((item, index) => (
            <motion.div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-green-500/50 transition-all"
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center">
            <Image
              src="/cookies.webp"
              width={400}
              height={250}
              className="rounded-2xl shadow-lg"
              alt="Traditional Irish Christmas Dinner"
            />
            <span className="mt-4 text-gray-300 text-lg">
              Traditional Irish Christmas Cookies
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Image
              src="/irishfood.webp"
              width={400}
              height={250}
              className="rounded-2xl shadow-lg"
              alt="Traditional Mince Pies"
            />
            <span className="mt-4 text-gray-300 text-lg">
              Traditional Mince Pies
            </span>
          </div>
        </div>

        {/* Fun Fact */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-green-900/30 to-red-900/30 rounded-2xl p-8 border border-green-700/30"
          variants={itemVariants}
        >
          <div className="flex items-start space-x-4">
            <span className="text-4xl">🎄</span>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Did you know?
              </h3>
              <p className="text-gray-300">
                In Ireland, it's traditional to leave a mince pie and a glass of
                Guinness (instead of milk!) for Santa Claus, and a carrot for
                Rudolph. The Christmas dinner is typically served in the early
                afternoon, leaving plenty of time for festive celebrations into
                the evening.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
