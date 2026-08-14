"use client";

import { Section, SectionTitle } from "@/components/layout/Section";
import { EducationIcon, PlayIcon } from "@/components/icons/SocialIcons";
import { ABOUT_QUOTE, EDUCATION } from "@/lib/content";
import { useToast } from "@/hooks/useToast";

/**
 * Section 5 — About Me.
 *
 * Quote marks use the original pattern: an absolutely positioned open mark
 * sits in the left gutter (`.quote` has 34px left padding), and the closing
 * mark is a static block indented 190px under the paragraph.
 */
export function About() {
  const { showToast } = useToast();

  return (
    <Section id="about">
      <SectionTitle>About Me</SectionTitle>

      <div className="about-grid">
        <div className="video-card">
          <div className="vid" />
          <button
            type="button"
            className="play-btn"
            aria-label="Play intro video"
            onClick={() => showToast("Intro video coming soon!")}
          >
            <PlayIcon />
          </button>
        </div>

        <div className="quote">
          <span className="qm open" aria-hidden="true">
            &rdquo;
          </span>
          <p className="qt">{ABOUT_QUOTE}</p>
          <span className="qm close" aria-hidden="true">
            &rdquo;
          </span>

          <div className="edu">
            {EDUCATION.map((line) => (
              <div key={line}>
                <EducationIcon />
                <p>{line}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
