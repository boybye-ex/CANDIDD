"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { aiWorkSets, type AIWorkImage, type AIWorkSet } from "@/content/ai-work";
import { AIWorkLightbox } from "@/components/ai-work-lightbox";

export function AIWorkSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSetId, setActiveSetId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleIds, setVisibleIds] = useState<Set<string>>(() => new Set());
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const sectionRef = useRef<HTMLDivElement>(null);

  const activeSet = activeSetId
    ? aiWorkSets.find((s) => s.id === activeSetId)
    : null;
  const displayedImages = activeSet ? activeSet.images : [];

  useEffect(() => {
    if (!isOpen) return;

    const nodes = [...itemRefs.current.values()];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleIds((prev) => {
          const next = new Set(prev);
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = (entry.target as HTMLElement).dataset.imageId;
            if (id) next.add(id);
          }
          return next;
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [isOpen, activeSetId]);

  const setItemRef = useCallback((id: string, node: HTMLElement | null) => {
    if (node) itemRefs.current.set(id, node);
    else itemRefs.current.delete(id);
  }, []);

  function handleOpen() {
    setIsOpen(true);
    setActiveSetId(aiWorkSets[0].id);
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function handleClose() {
    setIsOpen(false);
    setActiveSetId(null);
    setLightboxIndex(null);
    setVisibleIds(new Set());
    itemRefs.current.clear();
  }

  function handleImageClick(image: AIWorkImage) {
    const index = displayedImages.findIndex((i) => i.id === image.id);
    if (index >= 0) setLightboxIndex(index);
  }

  return (
    <>
      <section
        ref={sectionRef}
        className="scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24"
        aria-labelledby="ai-work-heading"
      >
        <div className="mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center py-8"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  className="group flex items-center gap-3 rounded-sm border border-border bg-bg-elevated px-6 py-4 text-sm font-medium tracking-wide text-fg transition-all hover:border-accent/40 hover:bg-bg-elevated/80 focus-visible:outline-offset-4 sm:px-8 sm:py-5 sm:text-base"
                >
                  <Sparkles className="h-4 w-4 text-accent transition-transform group-hover:scale-110 sm:h-5 sm:w-5" />
                  <span>AI generated work</span>
                  <ChevronDown className="h-4 w-4 text-fg-muted transition-transform group-hover:translate-y-0.5" />
                </button>
                <p className="mt-4 max-w-sm text-center text-xs text-fg-muted sm:text-sm">
                  Concept visuals and spec work created with AI tools
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h2
                      id="ai-work-heading"
                      className="flex items-center gap-3 font-display text-4xl tracking-wide text-fg sm:text-5xl"
                    >
                      <Sparkles className="h-6 w-6 text-accent sm:h-8 sm:w-8" />
                      AI Generated Work
                    </h2>
                    <p className="mt-3 max-w-md text-sm text-fg-muted sm:text-base">
                      Concept visuals and spec work created with AI tools.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex items-center gap-2 self-start rounded-sm px-3 py-2 text-sm text-fg-muted transition-colors hover:text-fg"
                    aria-label="Close AI work gallery"
                  >
                    <X className="h-4 w-4" />
                    <span>Close</span>
                  </button>
                </div>

                <SetTabs
                  sets={aiWorkSets}
                  activeSetId={activeSetId}
                  onSetChange={(id) => {
                    setActiveSetId(id);
                    setVisibleIds(new Set());
                    itemRefs.current.clear();
                  }}
                />

                {activeSet && (
                  <div className="mt-8 sm:mt-10">
                    <div className="mb-6 flex items-center gap-3">
                      <h3 className="font-display text-2xl tracking-wide text-fg sm:text-3xl">
                        {activeSet.name}
                      </h3>
                      {activeSet.isConceptWork && (
                        <span className="rounded-sm bg-accent/15 px-2.5 py-1 text-xs font-medium tracking-wide text-accent">
                          Concept / spec work
                        </span>
                      )}
                    </div>
                    <p className="mb-8 text-sm text-fg-muted">
                      {activeSet.description}
                    </p>

                    <ul className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 lg:gap-6">
                      {displayedImages.map((image, index) => {
                        const isVisible = visibleIds.has(image.id);
                        return (
                          <li
                            key={image.id}
                            ref={(node) => setItemRef(image.id, node)}
                            data-image-id={image.id}
                            className={cn(
                              "mb-4 break-inside-avoid sm:mb-5 lg:mb-6",
                              "motion-safe-hidden opacity-0",
                              isVisible && "animate-fade-up opacity-100"
                            )}
                            style={
                              isVisible
                                ? {
                                    animationDelay: `${Math.min(index % 6, 5) * 0.08}s`,
                                  }
                                : undefined
                            }
                          >
                            <button
                              type="button"
                              onClick={() => handleImageClick(image)}
                              className="group relative block w-full text-left focus-visible:outline-offset-4"
                              aria-label={`Open ${image.title}`}
                            >
                              <Image
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                              />
                              <span className="mt-2 block text-xs tracking-wide text-fg-muted sm:text-sm">
                                {image.title}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {activeSet && (
        <AIWorkLightbox
          images={displayedImages}
          index={lightboxIndex}
          setName={activeSet.name}
          isConceptWork={activeSet.isConceptWork}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}

interface SetTabsProps {
  sets: AIWorkSet[];
  activeSetId: string | null;
  onSetChange: (id: string) => void;
}

function SetTabs({ sets, activeSetId, onSetChange }: SetTabsProps) {
  return (
    <div className="relative">
      <div className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:gap-3 sm:px-8">
        {sets.map((set) => {
          const isActive = set.id === activeSetId;
          return (
            <button
              key={set.id}
              type="button"
              onClick={() => onSetChange(set.id)}
              className={cn(
                "relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm px-4 py-2.5 text-sm font-medium tracking-wide transition-colors",
                isActive
                  ? "bg-fg text-bg"
                  : "bg-bg-elevated text-fg-muted hover:bg-bg-elevated/80 hover:text-fg"
              )}
            >
              {set.name}
              {set.isConceptWork && (
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isActive ? "bg-accent" : "bg-accent/60"
                  )}
                  title="Concept / spec work"
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="pointer-events-none absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-bg to-transparent sm:w-16" />
    </div>
  );
}
