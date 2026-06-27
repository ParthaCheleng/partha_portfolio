import React from 'react';
import { Terminal, MenuIcon } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ContactPopover } from './ui/contact-popover';

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.scrollY;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 1200; // 1.2 seconds for a slow, smooth scroll
    let start: number | null = null;

    const easeInOutCubic = (t: number, b: number, c: number, d: number) => {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t * t + b;
      t -= 2;
      return c / 2 * (t * t * t + 2) + b;
    };

    const animation = (currentTime: number) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-150%", opacity: 0 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        'fixed top-5 left-0 right-0 z-50 transition-all duration-300',
        'mx-auto w-full max-w-3xl rounded-xl border border-zinc-800 shadow-xl',
        'bg-[#09090b]/80 backdrop-blur-lg'
      )}
    >
      <nav className="mx-auto flex items-center justify-between p-2 px-4">
        {/* Logo */}
        <Link to="/" className="hover:bg-zinc-800/50 flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 duration-100">
          <p className="text-lg font-bold flex items-center gap-1 text-gradient">
            <span className="text-xl">{'<'}</span>Partha<span className="text-xl">{'/>'}</span>
          </p>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'sm' }),
                "text-zinc-400 hover:text-amber-500 hover:bg-zinc-800/50 transition-colors"
              )}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Contact Popover */}
          <ContactPopover />

          {/* Creative Resume Icon - Desktop & Mobile */}
          <a
            href="/Resume_Partha_Jyoti_Cheleng.pdf"
            download
            className={cn(
              buttonVariants({ variant: 'outline', size: 'icon' }),
              "border-amber-500/50 text-amber-500 hover:bg-amber-500 hover:text-black transition-all bg-transparent"
            )}
            title="Execute File"
          >
            <Terminal className="size-4" />
          </a>

          {/* Mobile Menu Trigger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setOpen(!open)}
              className="md:hidden text-zinc-400 hover:text-amber-500 hover:bg-zinc-800/50"
            >
              <MenuIcon className="size-5" />
            </Button>
            
            {/* Mobile Menu Content */}
            <SheetContent
              className="bg-[#09090b]/95 border-zinc-800 backdrop-blur-xl gap-0 p-0"
              showClose={true}
              side="right"
            >
              <div className="flex flex-col h-full pt-16 px-6">
                <div className="grid gap-y-4">
                  {links.map((link) => (
                    <a
                      key={link.name}
                      className={cn(
                        buttonVariants({ variant: 'ghost' }),
                        "justify-start text-lg text-zinc-400 hover:text-amber-500 hover:bg-zinc-800/50"
                      )}
                      href={link.href}
                      onClick={(e) => {
                        setOpen(false);
                        handleScrollTo(e, link.href);
                      }}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
