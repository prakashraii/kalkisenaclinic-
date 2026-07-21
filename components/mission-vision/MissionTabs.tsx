"use client";

import { useEffect, useRef, useState } from "react";
import AppIcon from "@/components/Icon";
import { tabs, type TabId } from "@/data/missionVision";
import { motion } from "framer-motion";

const DESKTOP_TAB_HEIGHT = 84;
const DESKTOP_INDICATOR_HEIGHT = 71;

type MissionTabsProps = {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
};

export default function MissionTabs({ activeTab, onChange }: MissionTabsProps) {
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const syncPill = () => {
      // Only measure when mobile segmented track is visible
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      const button = track.querySelector<HTMLButtonElement>(`[data-tab-id="${activeTab}"]`);
      if (!button) return;
      setPill({ left: button.offsetLeft, width: button.offsetWidth });
    };

    syncPill();
    const observer = new ResizeObserver(syncPill);
    observer.observe(track);
    window.addEventListener("resize", syncPill);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncPill);
    };
  }, [activeTab]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const isPrev = event.key === "ArrowLeft" || event.key === "ArrowUp";
    const isNext = event.key === "ArrowRight" || event.key === "ArrowDown";
    if (!isPrev && !isNext) return;

    event.preventDefault();
    const direction = isNext ? 1 : -1;
    const nextIndex = (activeIndex + direction + tabs.length) % tabs.length;
    onChange(tabs[nextIndex].id);
  };

  return (
    <div
      role="tablist"
      aria-label="Mission and vision sections"
      aria-orientation="horizontal"
      className="sticky top-0 z-20 -mx-1 w-[calc(100%+0.5rem)] shrink-0 bg-white px-1 py-2 lg:static lg:z-auto lg:mx-0 lg:w-[248px] lg:bg-transparent lg:px-0 lg:py-0"
      onKeyDown={handleKeyDown}
    >
      {/* Mobile segmented track + desktop vertical list share one button set */}
      <div
        ref={trackRef}
        className="relative flex w-full rounded-xl bg-black/[0.04] p-1 lg:block lg:rounded-none lg:bg-transparent lg:p-0"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1 bottom-1 rounded-lg bg-[#002CCC] shadow-sm lg:hidden"
          initial={false}
          animate={{ left: pill.left, width: pill.width }}
          transition={{ type: "spring", stiffness: 420, damping: 36 }}
        />

        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 hidden w-full border-b-2 border-r-4 border-[#002CCC] lg:block"
          style={{ height: DESKTOP_INDICATOR_HEIGHT }}
          animate={{ y: activeIndex * DESKTOP_TAB_HEIGHT }}
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
        />

        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-tab-id={tab.id}
              id={`mission-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`mission-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={[
                "relative z-10 flex flex-1 items-center justify-center px-2 py-2.5 text-center",
                "min-h-11 font-heading text-[15px] leading-tight transition-colors duration-200 sm:text-base",
                "lg:h-[84px] lg:w-full lg:flex-none lg:justify-start lg:gap-3 lg:px-0 lg:py-0 lg:pr-4 lg:text-left lg:text-[36px] lg:leading-none",
                isActive
                  ? "text-white lg:text-black"
                  : "text-black/55 lg:text-black",
              ].join(" ")}
            >
              <span>{tab.label}</span>
              <AppIcon
                icon={isActive ? "mdi:chevron-right" : "mdi:chevron-down"}
                width={16}
                height={isActive ? 42 : 30}
                className="hidden shrink-0 text-black lg:block"
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
