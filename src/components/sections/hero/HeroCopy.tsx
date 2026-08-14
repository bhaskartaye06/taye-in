import { InstagramIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { SITE } from "@/lib/content";

type HeroCopyProps = {
  variant?: "desktop" | "mobile";
};

/** Name / role / tagline. Mobile line breaks match the Figma frame. */
export function HeroCopy({ variant = "desktop" }: HeroCopyProps) {
  const isMobile = variant === "mobile";

  return (
    <>
      <h1 className="signature">{SITE.name}</h1>
      <p className="role">{SITE.role}</p>
      <p className="tagline">
        {isMobile ? (
          <>
            Designing products so intuitive,
            <br />
            users feel smarter than they
            <br />
            actually are.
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
