'use client';
import { motion } from 'framer-motion';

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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export const FestiveFest = () => {
  return (
    <section className="py-24 bg-slate-900">
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <motion.h1
            className="text-4xl md:text-5xl christmas-font font-serif font-bold text-white mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.42, 0, 0.58, 1] }}
          >
            Irish Christmas Traditions
          </motion.h1>
          <motion.div
            className="w-24 h-1 bg-green-500 mx-auto mb-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          ></motion.div>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Discover the enchanting traditions that make Christmas in Ireland
            truly magical. Today we&apos;re diving into Christmas in Ireland, a
            time that&apos;s about more than just gifts; it&apos;s a celebration
            of family, hospitality, and, most importantly, the Craic. Pronounced
            &apos;crack,&apos; it means that unique atmosphere of good cheer,
            fun conversation, and companionship that defines the Irish spirit.
          </motion.p>
        </motion.div>

        {/* Traditions Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-12"
          variants={containerVariants}
        >
          {/* Christmas Candle Card */}
          <motion.div
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-gray-700"
            variants={itemVariants}
            whileHover={{
              scale: 1.02,
              boxShadow:
                '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
            }}
          >
            <motion.div
              className="flex items-center mb-6"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-4xl mr-4">🕯️</span>
              <h2 className="text-2xl font-semibold text-white">
                The Christmas Candle
              </h2>
            </motion.div>
            <p className="text-gray-300 leading-relaxed">
              On Christmas Eve, a large, thick candle is lit and placed in the
              front window. This beautiful tradition historically welcomed Mary
              and Joseph and signalled hospitality to strangers. During Penal
              Times, it served as a secret signal to priests. The youngest
              family member traditionally has the honor of lighting it.
            </p>
            <motion.div
              className="mt-6 flex items-center text-sm text-green-400"
              whileHover={{ scale: 1.05 }}
            >
              <span className="mr-2">✨</span>
              <span>A symbol of hope and welcome</span>
            </motion.div>
          </motion.div>

          {/* Midnight Mass Card */}
          <motion.div
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-gray-700"
            variants={itemVariants}
            whileHover={{
              scale: 1.02,
              boxShadow:
                '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }}
          >
            <motion.div
              className="flex items-center mb-6"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="text-4xl mr-4">⛪</span>
              <h2 className="text-2xl font-semibold text-white">
                Midnight Mass
              </h2>
            </motion.div>
            <p className="text-gray-300 leading-relaxed">
              A cherished social and spiritual event where churches are filled
              with neighbours and families coming together. While traditionally
              held at midnight, many services now begin earlier, around 9 or 10
              PM, making it more accessible for everyone to participate in this
              community celebration.
            </p>
            <motion.div
              className="mt-6 flex items-center text-sm text-green-400"
              whileHover={{ scale: 1.05 }}
            >
              <span className="mr-2">🤝</span>
              <span>Bringing the community together</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
