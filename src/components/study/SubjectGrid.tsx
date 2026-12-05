import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Lock } from 'lucide-react';
import Footer from '../Footer';
import { Subject } from '../../data/studyData';

interface SubjectGridProps {
  semesterId: string;
  semesterTitle: string;
  subjects: Subject[];
  onBack: () => void;
  onSelectSubject: (subject: Subject) => void;
}

export const SubjectGrid = ({ semesterId, semesterTitle, subjects, onBack, onSelectSubject }: SubjectGridProps) => {
  return (
    <motion.div
      key={semesterId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="absolute inset-0 z-20 overflow-y-auto overflow-x-hidden pt-32 flex flex-col min-h-full"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex-grow w-full pb-24">
        <button
          onClick={onBack}
          className="group flex items-center gap-3 text-white/70 hover:text-white transition-colors mb-12 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <ArrowLeft size={18} />
          </div>
          <span className="font-sans uppercase tracking-widest text-xs font-semibold">Zpět na výběr semestru</span>
        </button>

        <div className="mb-16">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">{semesterTitle}</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => {
            if (subject.isPlaceholder) {
              return (
                <motion.div
                  key={subject.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-white/[0.03] backdrop-blur-lg border border-dashed border-white/15 rounded-3xl p-8 flex flex-col h-full justify-between opacity-75 cursor-default select-none"
                >
                  <div className="mb-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-sans uppercase tracking-wider text-white/50 mb-4">
                      {subject.code || subject.tags[0]}
                    </span>
                    <h3 className="font-headline text-2xl font-bold text-white/55 leading-tight mb-3">
                      {subject.title}
                    </h3>
                    <p className="font-sans text-sm text-white/35 leading-relaxed">
                      Reflexe a klíčové poznatky budou doplněny v průběhu semestru.
                    </p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between text-white/30">
                    <span className="text-sm font-sans">Brzy k dispozici</span>
                    <Lock size={15} />
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                onClick={() => onSelectSubject(subject)}
                className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col h-full justify-between"
              >
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-sans uppercase tracking-wider text-white/80 mb-4">
                    {subject.code || subject.tags[0]}
                  </span>
                  <h3 className="font-headline text-2xl font-bold text-white leading-tight mb-4">{subject.title}</h3>

                {/* Book Inspiration Preview */}
                {subject.bookInspiration && (
                  <div className="mt-4 relative p-4 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex gap-4 items-center group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 pointer-events-none"></div>
                    <div className="w-12 h-16 relative perspective-1000 flex-shrink-0">
                      <div className="absolute inset-0 bg-black/40 blur-sm transform translate-y-1 translate-x-1 rounded-sm"></div>
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-amber-700 to-amber-600 rounded-l-sm transform -skew-y-12 origin-right"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-r-sm rounded-l-[1px] shadow-inner overflow-hidden border border-amber-300/40">
                        <div className="flex items-center justify-center h-full">
                          <BookOpen size={18} className="text-white/95" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-sans uppercase tracking-widest text-amber-400 font-bold mb-0.5">
                        {subject.bookInspiration.context}
                      </p>
                      <h4 className="font-headline text-xs font-bold text-white truncate">
                        {subject.bookInspiration.title}
                      </h4>
                      <p className="font-sans text-[10px] text-white/50 truncate">
                        {subject.bookInspiration.author}
                      </p>
                    </div>
                  </div>
                )}
              </div>

                <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between text-white/40 group-hover:text-white/80 transition-colors">
                  <span className="text-sm font-sans">View Reflection</span>
                  <ArrowLeft size={16} className="rotate-180" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};

