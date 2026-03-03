"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

type HeroProps = {
  name: string;
  tagline: string;
  rotatingTitles: string[];
  onResumeClick?: () => void;
  onProjectsClick?: () => void;
  email?: string;
  phone?: string;
};

function Hero({
  name,
  tagline,
  rotatingTitles,
  onResumeClick,
  onProjectsClick,
  email,
  phone,
}: HeroProps) {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(() => rotatingTitles, [rotatingTitles]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) setTitleNumber(0);
      else setTitleNumber(titleNumber + 1);
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full">
      <div className="container mx-auto">
        <div className="flex gap-8 py-20 lg:py-36 items-center justify-center flex-col">
          <div className="flex gap-2 flex-col items-center">
            <span className="text-sm text-muted-foreground">Portfolio</span>
          </div>

          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-3xl tracking-tighter text-center font-regular">
              <span className="text-white">{name}</span>
              <div className="relative w-full h-20 md:h-24 flex items-center justify-center overflow-hidden">
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    animate={
                      titleNumber === index
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: -40 }
                    }
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute text-white text-center"
                  >
                    {title}
                  </motion.span>
                ))}
              </div>
            </h1>

            <p className="text-xl md:text-2xl leading-relaxed tracking-tight text-white/70 max-w-2xl text-center">
              {tagline}
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <Button
              size="lg"
              className="gap-3"
              variant="outline"
              onClick={onResumeClick}
            >
              View Resume <MoveRight className="w-4 h-4" />
            </Button>
            <Button size="lg" className="gap-3" onClick={onProjectsClick}>
              View Projects <MoveRight className="w-4 h-4" />
            </Button>

            <div className="flex items-center gap-2 mt-3 md:mt-0">
              {phone ? (
                <Button asChild size="lg" variant="secondary" className="gap-2">
                  <a href={`tel:${phone}`}>
                    <PhoneCall className="w-4 h-4" />
                    Call
                  </a>
                </Button>
              ) : null}
              {email ? (
                <Button asChild size="lg" variant="secondary" className="gap-2">
                  <a href={`mailto:${email}`}>
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
