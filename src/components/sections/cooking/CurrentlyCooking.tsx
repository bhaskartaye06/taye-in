import { Section, SectionTitle } from "@/components/layout/Section";

/** Section 2 — Currently Cooking. Exact spacing from index.html. */
export function CurrentlyCooking() {
  return (
    <Section id="cooking">
      <SectionTitle>Currently cooking</SectionTitle>
      <p className="l1">
        Designing an insurance broking portal for <span className="med">@OneAssure.</span>
      </p>
      <p>Stay Tuned !</p>
    </Section>
  );
}
