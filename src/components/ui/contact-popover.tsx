"use client";

import React, { useState } from "react";
import { SquareUser, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ContactPopoverProps {
  buttonClassName?: string;
  popoverClassName?: string;
  textColor?: string;
  headerBorderColor?: string;
}

export const ContactPopover = ({
  buttonClassName = "w-10 h-10 rounded-xl bg-transparent border-primary/50 text-primary hover:bg-primary hover:text-black shadow-[0_0_20px_rgba(0,0,0,0.2)] transition-all",
  popoverClassName = "bg-[#11111198] backdrop-blur-xl border border-border/50",
  textColor = "text-foreground",
  headerBorderColor = "border-border/50",
}: ContactPopoverProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    // Reset state when opening
    if (!isOpen) {
      setIsSuccess(false);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Something went wrong.");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`relative ${textColor}`}>
      <Button
        onClick={toggleOpen}
        size="icon"
        variant="outline"
        className={cn("relative", buttonClassName)}
      >
        <SquareUser size={20} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "absolute right-0 mt-2 w-[340px] max-h-[500px] overflow-y-auto rounded-xl shadow-2xl p-5",
              popoverClassName
            )}
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <CheckCircle2 className="text-green-500 w-16 h-16 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Close
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className={`pb-4 border-b ${headerBorderColor} flex flex-col items-center`}>
                    <h3 className="text-xl font-bold">Let's Connect</h3>
                    <p className="text-xs text-muted-foreground mt-1">Send a message and I'll get back to you!</p>
                  </div>

                  <form className="mt-4 flex flex-col gap-4 text-sm" onSubmit={handleSubmit}>
                    <div>
                      <label htmlFor="popover-name" className="font-medium text-xs text-muted-foreground ml-1">Full Name</label>
                      <input 
                        id="popover-name" 
                        name="name"
                        type="text" 
                        className="mt-1 h-10 px-3 w-full outline-none bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50" 
                        placeholder="Enter your name" 
                        required 
                        disabled={isLoading}
                      />
                    </div>

                    <div>
                      <label htmlFor="popover-email" className="font-medium text-xs text-muted-foreground ml-1">Email Address</label>
                      <input 
                        id="popover-email" 
                        name="email"
                        type="email" 
                        className="mt-1 h-10 px-3 w-full outline-none bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50" 
                        placeholder="Enter your email" 
                        required 
                        disabled={isLoading}
                      />
                    </div>

                    <div>
                      <label htmlFor="popover-message" className="font-medium text-xs text-muted-foreground ml-1">Message</label>
                      <textarea 
                        id="popover-message" 
                        name="message"
                        rows={4} 
                        className="mt-1 p-3 w-full outline-none bg-background/50 border border-border/50 rounded-lg focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-muted-foreground/50" 
                        placeholder="How can I help you?" 
                        required 
                        disabled={isLoading}
                      />
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 text-red-500 text-xs bg-red-500/10 p-2 rounded-md">
                        <AlertCircle size={14} />
                        <span>{error}</span>
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="mt-2 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground py-2.5 w-full rounded-lg transition-all font-semibold"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Connect"
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
