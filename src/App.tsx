import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  MessageSquare, 
  Wind, 
  ArrowRight, 
  Sparkles,
  Award,
  Zap,
  Layout
} from 'lucide-react';
import { SCENARIOS } from './data/scenarios';
import { ScenarioPlayer } from './components/ScenarioPlayer';
import { MentorChat } from './components/MentorChat';
import { Scenario, UserStats } from './types';

export default function App() {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [showMentor, setShowMentor] = useState(false);
  const [stats, setStats] = useState<UserStats>({
    academic: 30,
    social: 20,
    stress: 10
  });

  const handleScenarioComplete = (newStats: UserStats) => {
    setStats(prev => ({
      academic: Math.min(100, Math.max(0, prev.academic + newStats.academic)),
      social: Math.min(100, Math.max(0, prev.social + newStats.social)),
      stress: Math.min(100, Math.max(0, prev.stress + newStats.stress)),
    }));
    setActiveScenario(null);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-ink font-sans selection:bg-gold/30">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveScenario(null)}>
            <div className="w-10 h-10 bg-gold/20 border border-gold flex items-center justify-center -rotate-6">
              <Zap className="text-gold w-6 h-6" />
            </div>
            <h1 className="text-3xl font-serif italic tracking-tight text-white capitalize">Nurse<span className="text-gold">Guide</span></h1>
          </div>

          <div className="flex items-center gap-8 font-medium uppercase text-[10px] tracking-[0.3em] hidden md:flex">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">Hospital</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">Patient Care</a>
            <button 
              onClick={() => setShowMentor(true)}
              className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-dark-bg transition-all uppercase tracking-widest"
            >
              Ask Nurse Mentor
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20 max-w-7xl mx-auto px-4">
        <AnimatePresence mode="wait">
          {!activeScenario ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-12"
            >
              {/* Stats Overview */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 bg-dark-card border border-white/5 rounded-2xl flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">Care Skills</span>
                    <BookOpen className="w-5 h-5 text-gold/40" />
                  </div>
                  <h3 className="text-5xl font-light text-white">{stats.academic}%</h3>
                </div>
                <div className="p-8 bg-dark-card border border-white/5 rounded-2xl flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">Patient Trust</span>
                    <Users className="w-5 h-5 text-gold/40" />
                  </div>
                  <h3 className="text-5xl font-light text-white">{stats.social}%</h3>
                </div>
                <div className="p-8 bg-dark-card border border-white/5 rounded-2xl flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">Shift Stress</span>
                    <Wind className="w-5 h-5 text-gold/40" />
                  </div>
                  <h3 className="text-5xl font-light text-white">{stats.stress}%</h3>
                </div>
              </section>

              {/* Hero Banner */}
              <section className="relative overflow-hidden rounded-[2.5rem] glass p-12 lg:p-20">
                <div className="relative z-10 max-w-3xl space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/20 rounded-full">
                    <Sparkles className="w-3 h-3 text-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">GNM Student Career Predictor</span>
                  </div>
                  <h2 className="text-6xl md:text-8xl font-serif italic text-white tracking-tighter leading-tight">
                    Your Nursing <br /> Future.
                  </h2>
                  <p className="text-xl text-zinc-400 max-w-xl leading-relaxed italic serif">
                    Every task you do in the hospital counts. Choose your actions and see what kind of nurse you will become.
                  </p>
                </div>
                {/* Subtle abstraction */}
                <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-20">
                  <div className="absolute top-10 right-10 w-96 h-96 bg-gold/30 rounded-full blur-[120px]" />
                  <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-[100px]" />
                </div>
              </section>

              {/* Experiences Selection */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
                {/* Academic Path */}
                <div className="md:col-span-6 space-y-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="text-xl serif italic text-white">Hospital Practice</h3>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">Wards & Meds</span>
                  </div>
                  <div className="grid gap-6">
                    {SCENARIOS.filter(s => s.category === 'academic').map(scenario => (
                      <button
                        key={scenario.id}
                        onClick={() => setActiveScenario(scenario)}
                        className="group relative p-8 bg-dark-card border border-white/5 rounded-2xl text-left hover:border-gold/50 transition-all"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="text-2xl serif text-zinc-100">{scenario.title}</h4>
                          <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-gold transition-colors" />
                        </div>
                        <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
                          Learn how to handle a busy hospital ward and give medicine correctly.
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Social Path */}
                <div className="md:col-span-6 space-y-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="text-xl serif italic text-white">Midwifery Path</h3>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">Moms & Babies</span>
                  </div>
                  <div className="grid gap-6">
                    {SCENARIOS.filter(s => s.category === 'social').map(scenario => (
                      <button
                        key={scenario.id}
                        onClick={() => setActiveScenario(scenario)}
                        className="group relative p-8 bg-dark-card border border-white/5 rounded-2xl text-left hover:border-gold/50 transition-all"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="text-2xl serif text-zinc-100">{scenario.title}</h4>
                          <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-gold transition-colors" />
                        </div>
                        <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
                          Learn how to help mothers during labour and check new babies.
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Insight Section */}
              <section className="pt-20 border-t border-white/10">
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-10 text-center font-bold">Tips from Senior Nurses</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="space-y-4">
                    <p className="text-zinc-300 italic serif text-lg leading-relaxed">"The chart is important, but look at the patient's face first."</p>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">— Head Nurse Anjali</span>
                  </div>
                  <div className="space-y-4">
                    <p className="text-zinc-300 italic serif text-lg leading-relaxed">"In midwifery, a calm voice is just as important as medical tools."</p>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">— Sister Meera</span>
                  </div>
                  <div className="space-y-4">
                    <p className="text-zinc-300 italic serif text-lg leading-relaxed">"Always double check the labels. Safety is the heart of nursing."</p>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">— Nurse Trainer Ravi</span>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
            >
              <ScenarioPlayer 
                scenario={activeScenario} 
                onComplete={handleScenarioComplete}
                onCancel={() => setActiveScenario(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Mentor Toggle (Mobile) */}
      {!showMentor && (
        <button
          onClick={() => setShowMentor(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gold text-dark-bg rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 md:hidden z-30"
        >
          <MessageSquare className="w-8 h-8" />
        </button>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 glass py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold">
            © 2026 Nurse Guide • For GNM Students
          </div>
          <div className="flex gap-10 uppercase font-bold text-[9px] tracking-widest text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Help</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {showMentor && <MentorChat onClose={() => setShowMentor(false)} />}
    </div>
  );
}
