import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scenario, ScenarioStep, UserStats } from '../types';
import { ArrowRight, RefreshCw, Trophy, AlertCircle } from 'lucide-react';

interface ScenarioPlayerProps {
  scenario: Scenario;
  onComplete: (stats: UserStats) => void;
  onCancel: () => void;
}

export const ScenarioPlayer: React.FC<ScenarioPlayerProps> = ({ scenario, onComplete, onCancel }) => {
  const [currentStepId, setCurrentStepId] = useState('start');
  const [accumulatedImpact, setAccumulatedImpact] = useState<UserStats>({ academic: 0, social: 0, stress: 0 });
  const [history, setHistory] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentStep = scenario.steps.find(s => s.id === currentStepId) || scenario.steps[0];

  const handleChoice = (choice: any) => {
    const newImpact = {
      academic: accumulatedImpact.academic + (choice.impact.academic || 0),
      social: accumulatedImpact.social + (choice.impact.social || 0),
      stress: accumulatedImpact.stress + (choice.impact.stress || 0),
    };
    setAccumulatedImpact(newImpact);
    
    if (choice.nextStepId) {
      setHistory([...history, currentStepId]);
      setCurrentStepId(choice.nextStepId);
    } else {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setCurrentStepId('start');
    setAccumulatedImpact({ academic: 0, social: 0, stress: 0 });
    setHistory([]);
    setIsFinished(false);
  };

  const getFuturePrediction = () => {
    const { academic, social, stress } = accumulatedImpact;
    
    if (stress > 25) {
      return {
        title: "The Burnout Risk",
        icon: "⚠️",
        description: "You worked too hard. You will be successful but very, very tired. Remember to sleep!"
      };
    }
    
    if (academic >= 10 && social >= 10) {
      return {
        title: "The Future CEO",
        icon: "🏢",
        description: "You are smart and good with people. You will likely lead a big company one day."
      };
    }
    
    if (academic >= 10) {
      return {
        title: "The Famous Professor",
        icon: "🎓",
        description: "You love learning. You will probably stay at university and become a great teacher."
      };
    }
    
    if (social >= 10) {
      return {
        title: "The Social Manager",
        icon: "🤝",
        description: "You have many friends. You will be great at jobs where you talk to people all day."
      };
    }
    
    return {
      title: "The Happy Explorer",
      icon: "🌍",
      description: "You liked trying new things. Your future is full of surprises and new paths."
    };
  };

  if (isFinished) {
    const prediction = getFuturePrediction();
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto p-10 bg-dark-card border border-white/10 rounded-[2rem] shadow-2xl"
      >
        <div className="flex items-center gap-4 mb-8">
          <Trophy className="w-8 h-8 text-gold" />
          <h2 className="text-3xl serif italic text-white">Story Finished</h2>
        </div>
        
        <p className="text-lg text-zinc-300 mb-8 leading-relaxed font-serif italic">
          You finished the story <span className="text-gold">"{scenario.title}"</span>. 
          Here is how your choices fixed your future:
        </p>

        {/* Future Prediction Box */}
        <div className="p-8 mb-10 bg-gold/5 border border-gold/20 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 text-4xl opacity-20 transition-transform group-hover:scale-125">
            {prediction.icon}
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-gold block mb-2">Likely Future</span>
          <h3 className="text-3xl text-white font-serif italic mb-4">{prediction.title}</h3>
          <p className="text-zinc-400 font-serif italic leading-relaxed">{prediction.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="p-5 border border-white/5 bg-white/5 rounded-xl text-center">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">Study</span>
            <span className="text-xl font-light text-white">{accumulatedImpact.academic > 0 ? `+${accumulatedImpact.academic}` : accumulatedImpact.academic}%</span>
          </div>
          <div className="p-5 border border-white/5 bg-white/5 rounded-xl text-center">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">Social</span>
            <span className="text-xl font-light text-white">{accumulatedImpact.social > 0 ? `+${accumulatedImpact.social}` : accumulatedImpact.social}%</span>
          </div>
          <div className="p-5 border border-white/5 bg-white/5 rounded-xl text-center">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1">Stress Change</span>
            <span className="text-xl font-light text-white">{accumulatedImpact.stress > 0 ? `+${accumulatedImpact.stress}` : accumulatedImpact.stress}%</span>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => onComplete(accumulatedImpact)}
            className="flex-1 bg-gold text-dark-bg p-4 font-bold uppercase tracking-widest hover:opacity-90 transition-all rounded-lg"
          >
            Finish Story
          </button>
          <button 
            onClick={reset}
            className="p-4 border border-white/10 rounded-lg hover:bg-white/5 transition-all text-zinc-400"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStepId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="grid md:grid-cols-[1fr_320px] gap-12 bg-dark-card border border-white/10 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] pointer-events-none" />

          <div className="space-y-8 relative z-10">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-gold/10 border border-gold/20 rounded-full">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                  {scenario.category} • Part {history.length + 1}
                </span>
              </div>
              <h2 className="text-4xl serif italic text-white leading-tight">
                {currentStep.title}
              </h2>
            </div>
            
            <p className="text-xl text-zinc-400 leading-relaxed font-serif italic">
              {currentStep.description}
            </p>

            <div className="grid gap-4 mt-10">
              {currentStep.choices.map((choice) => (
                <button
                  key={choice.id}
                  onClick={() => handleChoice(choice)}
                  className="group relative p-6 text-left border border-white/10 rounded-xl hover:border-gold transition-all duration-500 bg-white/[0.02] hover:bg-white/[0.05]"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium text-zinc-100 italic serif">{choice.text}</span>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-gold transition-all group-hover:translate-x-1" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <aside className="border-l border-white/5 pl-10 hidden md:flex flex-col justify-between relative z-10">
            <div className="space-y-8">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-bold">Your Progress</h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-[10px] font-bold tracking-widest mb-2 opacity-60">
                    <span>GRADES</span>
                    <span>{accumulatedImpact.academic}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(5, Math.min(100, (accumulatedImpact.academic + 50)))}%` }}
                      className="h-full bg-gold/60"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-bold tracking-widest mb-2 opacity-60">
                    <span>SOCIAL</span>
                    <span>{accumulatedImpact.social}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(5, Math.min(100, (accumulatedImpact.social + 50)))}%` }}
                      className="h-full bg-zinc-400"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-bold tracking-widest mb-2 opacity-60">
                    <span>STRESS</span>
                    <span>{accumulatedImpact.stress}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(5, Math.min(100, (accumulatedImpact.stress + 50)))}%` }}
                      className="h-full bg-red-400/50"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white/5 border border-white/5 rounded-xl">
              <div className="flex items-start gap-3 text-[11px] text-zinc-500 leading-relaxed italic serif">
                <AlertCircle className="w-4 h-4 shrink-0 text-gold/60" />
                <p>Balance is important. The best work happens when you take breaks.</p>
              </div>
            </div>
          </aside>
        </motion.div>
      </AnimatePresence>
      
      <button 
        onClick={onCancel}
        className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-gold transition-all"
      >
        ← Go Back
      </button>
    </div>
  );
};
