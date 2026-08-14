"use client";

import { Section, SectionTitle } from "@/components/layout/Section";
import { ExternalArrowIcon } from "@/components/icons/SocialIcons";
import { BEST_WORK } from "@/lib/content";
import { useToast } from "@/hooks/useToast";
import { WorkCard } from "./WorkCard";

/** Section 3 — My Best Work. Exact dimensions from index.html. */
export function BestWork() {
  const { showToast } = useToast();

  return (
    <Section id="best">
      <div className="best-head">
        <SectionTitle>My Best Work</SectionTitle>
        <a
          href="#resume"
          className="resume-pill"
          onClick={(e) => {
            e.preventDefault();
            showToast("Coming soon!");
          }}
        >
          <ExternalArrowIcon />
          View Resume
        </a>
      </div>

      <div className="best-grid">
        <div className="work-col">
          {BEST_WORK.map((work) => (
            <WorkCard
              key={work.id}
              href={`#work-${work.id}`}
              title={work.title}
              description={work.description}
              thumb={work.thumb}
            />
          ))}
        </div>

        <div className="mockups" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-mock="1"
            className="mock-img"
            style={{ width: 430, top: -36, right: 142 }}
            src="/images/oneassure-portal.png"
            alt=""
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-mock="2"
            className="mock-img"
            style={{ width: 381, top: -89, right: 161 }}
            src="/images/mockup-phones.png"
            alt=""
          />
        </div>
      </div>
    </Section>
  );
}
