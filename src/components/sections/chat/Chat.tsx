import { Section } from "@/components/layout/Section";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons/SocialIcons";
import { SITE } from "@/lib/content";
import { ContactLine } from "./ContactLine";

/**
 * Section 7 — Lets have a chat.
 * Spacing from index.html: h2 40/600/-0.8/mb-20, c-line gap 20,
 * socials gap 31 + margin-top 44, section padding-bottom 120.
 */
export function Chat() {
  return (
    <Section id="chat">
      <h2>Lets have a chat.</h2>

      <ContactLine
        icon={<PhoneIcon className="ic" />}
        value={SITE.phone}
        copyLabel="Copy phone number"
      />
      <ContactLine
        icon={<MailIcon className="ic" />}
        value={SITE.email}
        copyLabel="Copy email address"
      />

      <div className="chat-social">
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
    </Section>
  );
}
