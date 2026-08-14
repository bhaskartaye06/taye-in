"use client";

import { Section, SectionTitle } from "@/components/layout/Section";
import { OTHER_WORK } from "@/lib/content";
import { useToast } from "@/hooks/useToast";

/** Section 4 — My Other Work. */
export function OtherWork() {
  const { showToast } = useToast();

  return (
    <Section id="other">
      <SectionTitle>My Other Work</SectionTitle>

      <div className="other-row -mx-3.5 flex gap-8 overflow-x-auto px-3.5 pb-[18px] pt-3.5">
        {OTHER_WORK.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="card-lift w-[310px] flex-none rounded-xl border border-line bg-bg p-6 no-underline"
            onClick={(e) => {
              e.preventDefault();
              showToast("Coming soon!");
            }}
          >
            <div className="rounded-xl border border-[#c8c5c5] bg-[#e1e1e1] p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt=""
                className="h-[277px] w-full rounded-md object-cover"
              />
            </div>
            <p className="mt-[15px] text-center text-base font-medium text-ink-2">
              {item.title}
            </p>
          </a>
        ))}
      </div>
    </Section>
  );
}
