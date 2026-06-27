import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import SkillsSection from '../components/SkillsSection';
import { ProgressiveBlur } from '../components/ui/progressive-blur';
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from '../components/ui/8bit-empty';
import { Button } from '../components/ui/8bit-button';
import LoadingScreen from '../components/ui/8bit-loading-screen';
import PauseMenu from '../components/ui/8bit-pause-menu';
import NotFound from '../components/ui/8bit-not-found';

type GameState = 'character' | 'loading' | 'ready';

const Index = () => {
  const [gameState, setGameState] = useState<GameState>('character');
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [showPauseMenu, setShowPauseMenu] = useState(false);
  const [hasQuit, setHasQuit] = useState(false);

  // Scroll-to-bottom detection for progressive blur
  useEffect(() => {
    if (gameState !== 'ready') return;

    const handleScroll = () => {
      const scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
      setIsAtBottom(scrolledToBottom);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [gameState]);

  // ESC key listener for pause menu
  useEffect(() => {
    if (gameState !== 'ready') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPauseMenu((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  const handleCreateCharacter = useCallback(() => {
    setGameState('loading');
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setGameState('ready');
  }, []);

  const handleResume = useCallback(() => {
    setShowPauseMenu(false);
  }, []);

  const handleRestart = useCallback(() => {
    window.location.reload();
  }, []);

  const handleQuit = useCallback(() => {
    setShowPauseMenu(false);
    setHasQuit(true);
  }, []);

  const handleReturnHome = useCallback(() => {
    window.location.reload();
  }, []);

  // Quit screen
  if (hasQuit) {
    return (
      <div className="min-h-screen bg-[#050505] text-zinc-300 flex items-center justify-center retro">
        <NotFound
          title="You made the Ogre angry!"
          description="This room doesn't exist. Turn back before it's too late."
          cta="Return to Home Page"
          onAction={handleReturnHome}
        />
      </div>
    );
  }

  // Character creation screen
  if (gameState === 'character') {
    const container = {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: 0.4,
          delayChildren: 0.3
        }
      }
    };

    const item = {
      hidden: { opacity: 0, y: 20, scale: 0.95 },
      show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
      <div className="flex w-full min-h-screen items-center justify-center bg-[#050505] text-zinc-300 p-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-lg"
        >
          <Empty>
            <EmptyHeader>
              <motion.div variants={item}>
                <EmptyTitle className="text-amber-500">No Characters Yet</EmptyTitle>
              </motion.div>
              <motion.div variants={item}>
                <EmptyDescription className="text-zinc-400">
                  You haven't created any Characters yet. Get started by
                  creating your first character.
                </EmptyDescription>
              </motion.div>
            </EmptyHeader>
            <EmptyContent>
              <motion.div variants={item} className="flex flex-wrap justify-center gap-6">
                <Button onClick={handleCreateCharacter}>Create Character</Button>
              </motion.div>
            </EmptyContent>
          </Empty>
        </motion.div>
      </div>
    );
  }

  // Loading screen
  if (gameState === 'loading') {
    return (
      <div className="min-h-screen bg-[#050505] text-zinc-300 flex items-center justify-center">
        <LoadingScreen
          className="min-w-[300px] md:min-w-[400px]"
          autoProgress
          autoProgressDuration={5000}
          onComplete={handleLoadingComplete}
          title="LOADING"
        />
      </div>
    );
  }

  // Main portfolio
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      
      {/* Global Progressive Blur Effect */}
      <ProgressiveBlur 
        position="bottom" 
        className={`fixed bottom-0 z-40 pointer-events-none w-full transition-opacity duration-500 ${isAtBottom ? 'opacity-0' : 'opacity-100'}`} 
        height="150px" 
      />

      {/* Pause Menu Overlay */}
      <AnimatePresence>
        {showPauseMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={handleResume}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <PauseMenu
                className="w-full max-w-[400px] retro"
                onResume={handleResume}
                onRestart={handleRestart}
                onQuit={handleQuit}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer */}
      <footer className="py-8 bg-[#09090b] border-t border-zinc-800">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <p className="text-zinc-500">© {new Date().getFullYear()} Partha | All Rights Reserved</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="https://www.linkedin.com/in/partha-jyoti-cheleng-307040130/" className="text-zinc-500 hover:text-amber-500 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="https://github.com/ParthaCheleng" className="text-zinc-500 hover:text-amber-500 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.8625 20.1625 8.8375 21.4875C9.3375 21.575 9.525 21.275 9.525 21.0125C9.525 20.775 9.5125 19.9875 9.5125 19.15C7 19.6125 6.35 18.5375 6.15 17.975C6.0375 17.6875 5.55 16.8 5.125 16.5625C4.775 16.375 4.275 15.9125 5.1125 15.9C5.9 15.8875 6.4625 16.625 6.65 16.925C7.55 18.4375 8.9875 18.0125 9.5625 17.75C9.65 17.1 9.9125 16.6625 10.2 16.4125C7.975 16.1625 5.65 15.3 5.65 11.475C5.65 10.3875 6.0375 9.4875 6.675 8.7875C6.575 8.5375 6.225 7.5125 6.775 6.1375C6.775 6.1375 7.6125 5.875 9.525 7.1625C10.325 6.9375 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.9375 14.525 7.1625C16.4375 5.8625 17.275 6.1375 17.275 6.1375C17.825 7.5125 17.475 8.5375 17.375 8.7875C18.0125 9.4875 18.4 10.375 18.4 11.475C18.4 15.3125 16.0625 16.1625 13.8375 16.4125C14.2 16.725 14.5125 17.325 14.5125 18.2625C14.5125 19.6 14.5 20.675 14.5 21.0125C14.5 21.275 14.6875 21.5875 15.1875 21.4875C19.1375 20.1625 22 16.4125 22 12C22 6.475 17.525 2 12 2Z" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://x.com/ParthaCheleng" className="text-zinc-500 hover:text-amber-500 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 4C22 4 21.3 6.1 20 7.4C21.6 17.4 10.6 24.7 2 19C4.2 19.1 6.4 18.4 8 17C3 15.5 0.5 9.6 3 5C5.2 7.6 8.6 9.1 12 9C11.1 4.8 16 2.4 19 5.2C20.1 5.2 22 4 22 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
