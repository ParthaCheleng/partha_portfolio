import { FC, ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) { return twMerge(clsx(inputs)); }

interface Props {
  label: string;
  href: string;
  icon: ReactNode;
  classes?: string;
  target?: string;
}

const MotionButton: FC<Props> = ({ label, href, icon, classes, target = '_blank' }) => {
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className={cn(
        'bg-[#09090b] group relative h-14 w-64 cursor-pointer rounded-full border border-zinc-800 p-1 outline-none inline-block',
        classes
      )}
    >
      <span
        className='circle bg-amber-500 m-0 block h-11 w-11 overflow-hidden rounded-full duration-500 group-hover:w-[calc(100%-8px)]'
        aria-hidden='true'
      ></span>
      <div className='icon absolute top-1/2 left-[0.35rem] translate-x-0 -translate-y-1/2 duration-500 group-hover:translate-x-[0.4rem] pointer-events-none'>
        <div className='text-black size-11 flex items-center justify-center'>
          {icon}
        </div>
      </div>
      <span className='button-text text-zinc-300 group-hover:text-black font-sans absolute top-1/2 left-1/2 ml-4 -translate-x-1/2 -translate-y-1/2 text-center text-sm font-medium tracking-tight whitespace-nowrap duration-500 pointer-events-none'>
        {label}
      </span>
    </a>
  );
};

export default MotionButton;
