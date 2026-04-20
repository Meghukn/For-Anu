/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Map as MapIcon, 
  Sparkles, 
  Wind,
  Flower,
  Leaf,
  Camera,
  Moon,
  Sun,
  Stars,
  Waves,
  Zap,
  Music
} from 'lucide-react';
import confetti from 'canvas-confetti';

type Step = 'start' | 'constellation' | 'petals' | 'letter' | 'stars' | 'candle' | 'end';

const CONSTELLATIONS = [
  { year: "2016", label: "Where it all began", x: 10, y: 30 },
  { year: "2019", label: "The unexpected bond", x: 30, y: 60 },
  { year: "2021", label: "The distance grew", x: 50, y: 20 },
  { year: "2024", label: "Still here, still us", x: 70, y: 50 },
  { year: "2026", label: "A decade of love", x: 90, y: 30 },
];

const GARDEN_WHISPERS = [
  { text: "The way you can hear my unspoken words even through total silence.", angle: 0 },
  { text: "Knowing I have a person in this world who never needs an explanation.", angle: 60 },
  { text: "The comfort of your presence, even when we are miles apart.", angle: 120 },
  { text: "Watching you bloom into the incredible woman you are today.", angle: 180 },
  { text: "A ten-year promise written in every text and every heartbeat.", angle: 240 },
  { text: "The quiet pride I feel just knowing you are my best friend.", angle: 300 },
];

const BIRTHDAY_WISHES = [
  "May your heart always be as full as it is today.",
  "May you continue to grow as beautifully as you have these last 10 years.",
  "May you always know that you have a home in me, no matter the distance.",
  "I wish for your 22nd year to be as magical as the friendship we share.",
  "Happy Birthday, Anu. I love you, and I am so proud of you."
];

export default function App() {
  const [step, setStep] = useState<Step>('start');
  const [revealedPetals, setRevealedPetals] = useState<number[]>([]);
  const [revealedStars, setRevealedStars] = useState<number[]>([]);
  const [currentWishIndex, setCurrentWishIndex] = useState(0);
  const [isCandleLit, setIsCandleLit] = useState(false);
  const [isCandleBlown, setIsCandleBlown] = useState(false);

  const handleConfetti = () => {
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#D4A373', '#E9EDC6', '#FAEDCD', '#4A3F35', '#F5E6E8'],
      ticks: 300,
      gravity: 0.9,
      scalar: 1.1
    });
  };

  const handleStarClick = (i: number) => {
    if (!revealedStars.includes(i)) {
      setRevealedStars(prev => [...prev, i]);
    }
  };

  const togglePetal = (i: number) => {
    if (!revealedPetals.includes(i)) {
      setRevealedPetals(prev => [...prev, i]);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#4A3F35] font-sans paper-texture overflow-hidden selection:bg-[#EBDCCB]">
      {/* Drifting Petals/Leaves Background */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [1100, -100], 
              x: [Math.random() * 80, Math.random() * -80],
              rotate: [0, 360],
              opacity: [0, 0.3, 0]
            }}
            transition={{ 
              duration: 20 + Math.random() * 15, 
              repeat: Infinity, 
              ease: 'linear',
              delay: i * 2 
            }}
            className="absolute bottom-0 text-[#D4A373]"
            style={{ left: `${Math.random() * 100}%` }}
          >
            <Leaf size={14 + Math.random() * 18} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="h-screen flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="relative mb-14"
            >
              <div className="w-40 h-40 md:w-56 md:h-56 bg-white border border-[#EBDCCB] shadow-2xl rounded-[40px] flex items-center justify-center p-6 relative origin-bottom">
                 <div className="w-full h-full border border-dashed border-[#EBDCCB] rounded-[30px] flex flex-col items-center justify-center gap-4">
                    <Heart className="text-[#D4A373]/20 fill-[#D4A373]/5" size={48} />
                    <span className="font-hand text-4xl">Anu</span>
                 </div>
                 <div className="absolute -top-4 -right-4 w-14 h-14 bg-[#FAEDCD] scrapbook-border flex items-center justify-center shadow-lg rotate-12">
                    <span className="font-serif text-lg font-bold">22</span>
                 </div>
              </div>
            </motion.div>

            <h1 className="font-serif text-5xl md:text-7xl mb-8 leading-tight tracking-tight">Ten Years <br /> Of Us.</h1>
            <p className="font-hand text-3xl text-[#8D7B68] mb-12">A quiet, steady story of friendship.</p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep('constellation')}
              className="bg-[#4A3F35] text-white px-16 py-6 rounded-full font-serif text-xl tracking-[0.1em] shadow-2xl flex items-center gap-4 hover:bg-[#5C5045] transition-all"
            >
              Trace Our Story <Sparkles size={20} />
            </motion.button>
          </motion.div>
        )}

        {step === 'constellation' && (
          <motion.div
            key="constellation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden"
          >
            <div className="absolute top-24 text-center space-y-4 px-8 max-w-2xl z-10">
               <h2 className="font-serif text-4xl md:text-5xl text-[#4A3F35]">The Garden of Us</h2>
               <p className="font-hand text-2xl text-[#8D7B68]">Ten years since we met. Follow the path to trace our journey.</p>
            </div>

            <div className="relative w-full max-w-5xl h-[450px] mb-20 px-8">
               <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                  {CONSTELLATIONS.map((c, i) => {
                    if (i === 0) return null;
                    const prev = CONSTELLATIONS[i-1];
                    const isVisible = revealedStars.includes(i) && revealedStars.includes(i-1);
                    return (
                      <motion.line
                        key={i}
                        x1={`${prev.x}%`} y1={`${prev.y}%`}
                        x2={`${c.x}%`} y2={`${c.y}%`}
                        stroke="#D4A373"
                        strokeWidth="3"
                        strokeDasharray="8 8"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: isVisible ? 1 : 0 }}
                        transition={{ duration: 1.8 }}
                      />
                    );
                  })}
               </svg>

               {/* Interaction Layer */}
               {CONSTELLATIONS.map((c, i) => {
                 const isRevealed = revealedStars.includes(i);
                 const isNext = revealedStars.length === i;
                 
                 return (
                   <div
                     key={i}
                     style={{ left: `${c.x}%`, top: `${c.y}%` }}
                     className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
                   >
                     {/* Pulse Hint for next star */}
                     {isNext && (
                        <motion.div 
                          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute inset-0 bg-[#D4A373] rounded-full"
                        />
                     )}

                     <motion.button
                       onClick={() => {
                         if (isNext) {
                           handleStarClick(i);
                         }
                       }}
                       animate={{ 
                         scale: isRevealed ? [1, 1.2, 1] : isNext ? 1.15 : 1,
                         backgroundColor: isRevealed ? "#D4A373" : "transparent"
                       }}
                       transition={{ 
                         scale: { repeat: isNext ? Infinity : 0, duration: 1.5 },
                         backgroundColor: { duration: 1 }
                       }}
                       className={`w-8 h-8 rounded-full border-2 transition-all shadow-md relative z-10
                        ${isRevealed ? 'border-[#D4A373]' : isNext ? 'border-[#D4A373] cursor-pointer' : 'border-[#EBDCCB] opacity-40 cursor-default'}
                       `}
                     >
                        {isNext && (
                           <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#D4A373]/20 shadow-sm">
                              <span className="font-hand text-lg text-[#D4A373]">{i === 0 ? "Tap to begin" : "Next point"}</span>
                           </div>
                        )}
                        {isRevealed && <Sparkles size={12} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                     </motion.button>

                     <AnimatePresence>
                       {isRevealed && (
                         <motion.div
                           initial={{ opacity: 0, y: 15 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-center pointer-events-none"
                         >
                            <p className="font-serif text-sm font-bold text-[#D4A373] tracking-[0.3em]">{c.year}</p>
                            <p className="font-hand text-2xl text-[#4A3F35]">{c.label}</p>
                         </motion.div>
                       )}
                     </AnimatePresence>
                   </div>
                 );
               })}
            </div>

            {revealedStars.length === CONSTELLATIONS.length && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setStep('petals')}
                className="bg-[#4A3F35] text-white px-14 py-5 rounded-full font-serif text-xl shadow-2xl tracking-widest mt-12 hover:bg-[#5C5045] transition-all relative z-30"
              >
                Reveal My Wishes
              </motion.button>
            )}
          </motion.div>
        )}

        {step === 'petals' && (
          <motion.div
            key="petals"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col items-center justify-center p-6 relative"
          >
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-serif text-4xl md:text-5xl">Our Story</h2>
              <p className="font-hand text-2xl text-[#8D7B68]">Since the day we unexpectedly met. I love you.</p>
            </div>

            <div className="relative w-full max-w-[300px] md:max-w-[380px] aspect-[4/5]">
               {GARDEN_WHISPERS.map((m, i) => {
                 const isRevealed = revealedPetals.includes(i);
                 return (
                   <motion.div
                     key={i}
                     initial={{ scale: 0.95, opacity: 0 }}
                     animate={{ 
                       scale: 1, 
                       opacity: isRevealed ? 0 : 1,
                       y: isRevealed ? -700 : 0, 
                       rotate: isRevealed ? (i % 2 === 0 ? 10 : -10) : (i % 2 === 0 ? 2.5 : -2.5),
                       x: isRevealed ? (i % 2 === 0 ? 80 : -80) : 0,
                       zIndex: 100 - i
                     }}
                     onClick={() => togglePetal(i)}
                     className="absolute inset-0 bg-white shadow-2xl rounded-xl p-8 cursor-pointer border border-[#EBDCCB] flex flex-col items-center justify-center text-center origin-center hover:shadow-3xl transition-shadow"
                   >
                     <div className="w-full h-full border border-dashed border-[#EBDCCB] rounded-lg p-10 flex flex-col items-center justify-center gap-10 relative overflow-hidden">
                        <div className="bg-[#FAF7F2] p-6 rounded-full border border-[#EBDCCB] shadow-inner mb-2">
                           <Wind size={32} className="text-[#D4A373]/40" />
                        </div>
                        <p className="font-serif text-2xl italic leading-relaxed text-[#4A3F35]/90 relative z-10">
                          "{m.text}"
                        </p>
                        <div className="absolute bottom-8 font-serif text-[10px] tracking-[0.4em] uppercase text-[#D4A373] opacity-60">
                           Step {i + 1} of Us
                        </div>
                     </div>
                   </motion.div>
                 );
               })}
               
               <div className="absolute inset-0 bg-[#EBDCCB]/10 rounded-xl border-2 border-dashed border-[#EBDCCB] flex flex-col items-center justify-center p-12 text-center gap-6">
                  <Heart className="text-[#D4A373] opacity-30" size={48} />
                  <p className="font-serif italic text-lg text-[#4A3F35]/50 leading-relaxed max-w-[240px]">I love you. In every version of our story.</p>
               </div>
            </div>

            <div className="mt-20 flex flex-col items-center gap-6">
               {revealedPetals.length >= GARDEN_WHISPERS.length && (
                 <motion.button
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   onClick={() => setStep('letter')}
                   className="bg-[#4A3F35] text-white px-14 py-5 rounded-full font-serif text-xl shadow-2xl hover:scale-105 transition-transform"
                 >
                   Open My Heart
                 </motion.button>
               )}
               <div className="text-[#4A3F35]/30 text-xs uppercase tracking-[0.8em] font-medium">
                  {revealedPetals.length} / {GARDEN_WHISPERS.length} Whispers Uncovered
               </div>
            </div>
          </motion.div>
        )}

        {step === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-6 py-24"
          >
            <div className="max-w-4xl w-full bg-white p-14 md:p-28 shadow-3xl relative scrapbook-border overflow-hidden">
              <div className="absolute -top-16 -right-16 opacity-[0.04] rotate-12 pointer-events-none">
                 <Flower size={500} />
              </div>
              
              <div className="space-y-14 relative z-10">
                <div className="flex justify-between items-end border-b border-[#EBDCCB] pb-10">
                  <div className="space-y-3">
                    <h3 className="font-hand text-6xl mb-0">Dearest Anu,</h3>
                    <p className="font-serif italic text-xs tracking-[0.5em] text-[#4A3F35]/30 uppercase">Ten Years of Loving You</p>
                  </div>
                  <div className="flex gap-2">
                     {[...Array(4)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#EBDCCB]" />)}
                  </div>
                </div>

                <div className="font-serif text-2xl md:text-3xl leading-[1.8] space-y-12 text-[#4A3F35]/90 italic">
                  <p>
                    I often think back to how we unexpectedly became best friends. We spent all the beautiful years together every single day, and though we had to separate, we never let go.
                  </p>
                  <p>
                    We haven't had the luxury of long trips or every-night calls, but we've had something better: a silent, steady truth. We've been there for each other without ever needing to say it out loud. You've been my only best friend through all these ten years.
                  </p>
                  <p>
                    I was always in love with our friendship. You are my home, my anchor, and my forever. I love you, Anu. Happy 22nd birthday.
                  </p>
                </div>

                <div className="pt-16 flex flex-col items-center gap-12">
                  <div className="w-32 h-px bg-[#D4A373]/20" />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep('stars')}
                    className="flex flex-col items-center gap-5 group"
                  >
                    <div className="p-6 bg-[#FAF7F2] rounded-full group-hover:bg-[#EBDCCB]/40 transition-all border border-[#EBDCCB] shadow-sm">
                       <Zap className="text-[#D4A373]" size={36} />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.6em] text-[#4A3F35]/40 group-hover:text-[#4A3F35] transition-colors">Catch the wishes</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'stars' && (
          <motion.div
            key="stars"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="mb-28 space-y-6">
               <h2 className="font-serif text-5xl md:text-6xl">Wishes on the Wind</h2>
               <p className="font-hand text-3xl text-[#8D7B68]">Messages of love for my only best friend</p>
            </div>

            <div className="h-80 flex items-center justify-center mb-28 relative px-10 w-full">
               <AnimatePresence mode="wait">
                 <motion.div
                   key={currentWishIndex}
                   initial={{ opacity: 0, scale: 0.9, y: 50 }}
                   animate={{ opacity: 1, scale: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 1.05, y: -70 }}
                   transition={{ type: 'spring', stiffness: 60, damping: 20 }}
                   className="bg-white p-14 md:p-20 rounded-[60px] shadow-3xl border border-[#EBDCCB] max-w-3xl w-full organic-shape flex items-center justify-center min-h-[260px]"
                 >
                   <p className="font-hand text-4xl md:text-5xl leading-relaxed text-[#4A3F35] px-6">
                     "{BIRTHDAY_WISHES[currentWishIndex]}"
                   </p>
                 </motion.div>
               </AnimatePresence>
            </div>

            <button 
              onClick={() => {
                if (currentWishIndex < BIRTHDAY_WISHES.length - 1) {
                  setCurrentWishIndex(prev => prev + 1);
                } else {
                  setStep('candle');
                }
              }}
              className="bg-[#D4A373] text-white px-20 py-6 rounded-full font-serif text-2xl tracking-widest shadow-2xl active:scale-95 transition-transform"
            >
              {currentWishIndex === BIRTHDAY_WISHES.length - 1 ? "Make a Final Wish" : "Next Wish"}
            </button>
          </motion.div>
        )}

        {step === 'candle' && (
          <motion.div
            key="candle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="space-y-8 mb-20 px-8">
               <h2 className="font-serif text-5xl md:text-6xl text-[#4A3F35]">The Flame of Us</h2>
               <p className="font-hand text-3xl text-[#8D7B68]">I love you. Light the candle, then tap once more to blow it out.</p>
            </div>

            <div className="relative h-80 w-32 mx-auto cursor-pointer flex items-center justify-center" onClick={() => {
                if (!isCandleLit) {
                  setIsCandleLit(true);
                } else if (!isCandleBlown) {
                  setIsCandleBlown(true);
                  handleConfetti();
                  setTimeout(() => setStep('end'), 1500);
                }
            }}>
               <div className="absolute bottom-0 w-20 h-64 bg-[#FAEDCD] rounded-t-3xl left-1/2 -translate-x-1/2 border-x border-t-4 border-[#EBDCCB] shadow-inner">
                  <div className="w-full h-full opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #EBDCCB, #EBDCCB 12px, transparent 12px, transparent 24px)' }} />
               </div>
               <div className="absolute bottom-64 left-1/2 -translate-x-1/2 w-1.5 h-16 bg-[#4A3F35]/20" />
               
               <AnimatePresence>
                 {isCandleLit && !isCandleBlown && (
                   <motion.div
                     initial={{ scale: 0, opacity: 0 }}
                     animate={{ 
                       scale: [1, 1.15, 1], 
                       opacity: 1,
                       y: [0, -8, 0],
                       filter: ["blur(2px)", "blur(6px)", "blur(2px)"]
                     }}
                     transition={{ repeat: Infinity, duration: 2.5 }}
                     className="absolute bottom-[320px] left-1/2 -translate-x-1/2 w-20 h-28 bg-gradient-to-t from-orange-500 via-yellow-200 to-transparent rounded-full organic-shape"
                     style={{ boxShadow: '0 0 70px rgba(251, 146, 60, 0.7)' }}
                   />
                 )}
               </AnimatePresence>

               <motion.button
                 whileTap={{ scale: 0.95 }}
                 className="absolute inset-0 z-10"
               />
            </div>
            
            <div className="mt-14 text-[#4A3F35]/30 font-serif italic text-xl">
               {!isCandleLit ? "Waiting for your touch..." : isCandleBlown ? "Wish made. I love you." : "Now, tap the flame to blow."}
            </div>
          </motion.div>
        )}

        {step === 'end' && (
          <motion.div
            key="end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen flex flex-col items-center py-10 md:py-20 px-6 text-center relative overflow-y-auto overflow-x-hidden"
          >
            {/* Celebration Backdrop - Simplified to prevent shaking */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.2]">
               {[...Array(30)].map((_, i) => (
                 <motion.div
                   key={i}
                   animate={{ 
                     y: [1200, -300], 
                     opacity: [0, 0.8, 0],
                     scale: [0.6, 1, 0.8]
                   }}
                   transition={{ duration: 15 + Math.random() * 10, repeat: Infinity, delay: i * 0.4 }}
                   className="absolute text-[#D4A373]"
                   style={{ left: `${Math.random() * 100}%` }}
                 >
                    <Heart size={16} fill="currentColor" />
                 </motion.div>
               ))}
            </div>

            <motion.div 
               initial={{ scale: 0.98, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="bg-white/60 backdrop-blur-xl p-8 md:p-16 rounded-[40px] md:rounded-[60px] border border-white shadow-2xl space-y-10 max-w-4xl w-full relative z-10"
            >
               <div className="space-y-4">
                  <h2 className="font-serif text-6xl md:text-8xl leading-tight text-[#4A3F35] tracking-tighter">
                    Anu <br /> <span className="text-[#D4A373]">At 22.</span>
                  </h2>
                  <p className="font-hand text-3xl md:text-4xl text-[#8D7B68] italic">My decade, my constant, my soul.</p>
               </div>

               <div className="relative">
                  <div className="absolute -left-4 top-0 text-4xl text-[#EBDCCB] opacity-40 font-serif">"</div>
                  <p className="font-serif text-lg md:text-2xl italic text-[#4A3F35] max-w-xl mx-auto leading-relaxed px-6 relative z-10 font-light">
                    Thank you for being my anchor since we were children. Here's to us, and the next beautiful decade of our story.
                  </p>
                  <div className="absolute -right-4 bottom-0 text-4xl text-[#EBDCCB] opacity-40 font-serif rotate-180">"</div>
               </div>

               <div className="pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleConfetti}
                    className="w-full max-w-xs mx-auto bg-[#4A3F35] text-white py-6 rounded-full font-serif text-2xl shadow-xl hover:bg-[#5C5045] transition-all tracking-[0.2em]"
                  >
                    HBD ANU!
                  </motion.button>
               </div>
            </motion.div>

            <div className="mt-16 flex flex-col items-center gap-12 z-10 pb-20">
               <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-col items-center"
               >
                 <p className="font-hand text-2xl text-[#4A3F35]/40 italic mb-1">Your friend since high school,</p>
                 <p className="font-serif text-4xl md:text-5xl tracking-[0.2em] text-[#4A3F35] font-extralight uppercase">Meghana</p>
               </motion.div>

               <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  setStep('start');
                  setRevealedStars([]);
                  setRevealedPetals([]);
                  setRevealedStars([]);
                  setCurrentWishIndex(0);
                  setIsCandleLit(false);
                  setIsCandleBlown(false);
                }}
                className="text-[#D4A373] font-serif italic text-lg border-b border-[#D4A373] pb-1 flex items-center gap-2 hover:text-[#4A3F35] hover:border-[#4A3F35] transition-all"
               >
                <Sparkles size={16} /> Review our journey
               </motion.button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      <div className="fixed top-10 left-10 flex items-center gap-5 text-[#4A3F35]/30 font-serif italic text-base pointer-events-none z-50">
         <Flower size={20} /> I love you, Anu.
      </div>
    </div>
  );
}


