import { InstagramIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { SITE } from "@/lib/content";

type HeroCopyProps = {
  variant?: "desktop" | "mobile";
};

/**
 * Name / role / tagline.
 *
 * Mobile breaks match Figma "HomePage Mobile 4" exactly — four lines,
 * 14px / 24px, inside a 264px box (height 96 = 4 × 24):
 *
 *   Designing products so
 *   intuitive, users feel
 *   smarter than they actually
 *   are.
 *
 * The old breaks were placed after "intuitive," and "they", which then
 * re-wrapped inside the 264px box and produced a ragged five-line block.
 */
export function HeroCopy({ variant = "desktop" }: HeroCopyProps) {
  const isMobile = variant === "mobile";

  return (
    <>
      <h1 className="signature">{SITE.name}</h1>
      <p className="role">{SITE.role}</p>
      <p className="tagline">
        {isMobile ? (
          <>
            Designing products so
            <br />
            intuitive, users feel
            <br />
            smarter than they actually
            <br />
            are.
          </>
        ) : (
          <>
            Designing products so intuitive, users feel
            <br />
            smarter than they actually are.
          </>
        )}
      </p>
      {!isMobile && (
        <div className="hero-social">
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      )}
    </>
  );
}