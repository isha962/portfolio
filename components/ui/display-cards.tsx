"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Sparkles, ExternalLink } from "lucide-react";

interface DisplayCardProps {
  className?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;

  // Added for portfolio use:
  href?: string;
  target?: "_blank" | "_self";
}

function DisplayCard({
  className,
  icon = <Sparkles className="size-4 text-blue-300" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Just now",
  iconClassName = "text-blue-500",
  titleClassName = "text-blue-500",
  href,
  target = "_blank",
}: DisplayCardProps) {
  const Wrapper: any = href ? Link : "div";
  const wrapperProps = href
    ? { href, target, rel: "noreferrer", className: "block" }
    : {};

  return (
    <Wrapper {...wrapperProps}>
      <div
        className={cn(
          "relative flex h-48 w-[28rem] -skew-y-[8deg] select-none flex-col justify-between rounded-xl border-2 bg-muted/70 backdrop-blur-sm px-8 py-6 transition-all duration-500 hover:border-white/20 hover:bg-muted [&>*]:flex [&>*]:items-start [&>*]:gap-2",
          href && "cursor-pointer",
          className
        )}
      >
        <div className="flex flex-col gap-3 w-full">
          <div className="flex items-center gap-2">
            <span className="relative inline-block rounded-full bg-blue-800 p-1 flex-shrink-0">
              {icon}
            </span>
            {href ? (
              <span className="ml-auto text-muted-foreground flex-shrink-0">
                <ExternalLink className="size-5" />
              </span>
            ) : null}
          </div>
          <p className={cn("text-lg font-semibold line-clamp-2 break-words pr-8", titleClassName)}>
            {title}
          </p>
        </div>
        <p className="text-base line-clamp-4 break-words">{description}</p>
        <p className="text-sm text-muted-foreground">{date}</p>
      </div>
    </Wrapper>
  );
}

interface DisplayCardsProps {
  cards?: DisplayCardProps[];
}

export default function DisplayCards({ cards }: DisplayCardsProps) {
  const defaultCards = [
    {
      className:
        "absolute left-1/2 -translate-x-1/2 top-0 hover:translate-y-3 hover:scale-105 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 z-25",
    },
    {
      className:
        "absolute left-1/2 -translate-x-1/2 top-8 hover:translate-y-2 hover:scale-105 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 z-20",
    },
    {
      className: "absolute left-1/2 -translate-x-1/2 top-16 hover:translate-y-1 hover:scale-105 z-15",
    },
  ];

  const displayCards = cards || defaultCards;

  return (
    <div className="relative w-full h-72 flex items-center justify-center">
      {displayCards.map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} />
      ))}
    </div>
  );
}
