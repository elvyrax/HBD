"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Heart, Sparkles, Gift, Cake } from "lucide-react"

export default function BirthdayCelebration() {
  const [isCardOpen, setIsCardOpen] = useState(false)

  const messages = [
    
    
    "                                                                                       Umm.. hiii",
    "Umm.. hii I don't know what to type in here, so bear with it 😅 Life is definitely more fun (and less peaceful heheh jk..) because of you 😏",
    "Life without you would be boring tbh.. I’d have to annoy someone else and that’s too much effort 😭",
    "I don’t say it much, but I really love you 💫 (don’t screenshot this pls 😂) ",
    "Also, bava is lucky he got married into a full-time comedy package 👀😂",
    "Happy Birthday once again to my fav sister, Chandra Hasini 🫶"
  ]

  return (
    <div className="flex flex-col items-center p-4">
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
        className="relative mb-2"
      >
        <motion.h1
          className="text-4xl sm:text-5xl font-bold text-center text-pink-600 mb-2"
          animate={{
            scale: [1, 1.05, 1],
            textShadow: ["0 0 5px #ff4d6d", "0 0 20px #ff4d6d", "0 0 5px #ff4d6d"]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Happy Birthday Chandri Akka! 💖
        </motion.h1>
        <div className="flex justify-center gap-3">
          <Cake className="w-8 h-8 text-pink-500" />
          <Sparkles className="w-8 h-8 text-yellow-500" />
          <Heart className="w-8 h-8 text-pink-500" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-center text-pink-600 mt-2">To the one who’s half 50 already… but still gets asked ‘which class?’ T-T</h3>
      </motion.div>

      <motion.div
        className="w-full max-w-md mx-auto my-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div
          className={`relative cursor-pointer transition-all duration-700 ease-in-out transform ${isCardOpen ? "rotate-0" : "rotate-2"}`}
          onClick={() => setIsCardOpen(!isCardOpen)}
        >
          {/* Cover of the card */}
          <div
            className={`bg-gradient-to-r from-pink-400 to-purple-500 rounded-3xl p-14 shadow-lg transition-all duration-700 transform ${isCardOpen ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}`}
          >
            <div className="text-center text-white">
              <p className="text-lg font-medium mb-4">Tap to open your card</p>
              <div className="flex justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Gift className="w-14 h-14 text-white" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Inner Content of the card */}
          <AnimatePresence>
            {isCardOpen && (
              <motion.div
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: -90, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 rounded-3xl p-6 flex flex-col items-center justify-center bg-white shadow-2xl border-2 border-pink-200 overflow-y-auto"
                style={{ minHeight: "300px" }}
              >
                <div className="text-center mb-4">
                  {messages.map((text, index) => (
                    <motion.p
                      key={index}
                      className="text-purple-700 text-sm mb-2 font-medium"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.5 }}
                    >
                      {text}
                    </motion.p>
                  ))}
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-8 h-8 stroke-none fill-rose-500" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        className="w-full max-w-md mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="text-center">
          <p className="text-lg text-purple-700 mb-4 px-4">
            May every wish you make today come true. You deserve the world,and I’ll always be there… disturbing you as usual.
          </p>
          <div className="flex justify-center items-center gap-2">
            <p className="text-pink-600 font-bold">Let’s keep this vibe… you being the elder boss, me still your junior 🫶</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
