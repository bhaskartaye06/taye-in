"use client";

import { CopyIcon } from "@/components/icons/SocialIcons";
import { useToast } from "@/hooks/useToast";

type CopyButtonProps = {
  value: string;
  label: string;
};

export function CopyButton({ value, label }: CopyButtonProps) {
  const { showToast } = useToast();

  return (
    <button
      type="button"
      className="copy-btn"
      aria-label={label}
      onClick={() => {
        navigator.clipboard
          .writeText(value)
          .then(() => showToast("Copied!"))
          .catch(() => showToast(value));
      }}
    >
      <CopyIcon />
    </button>
  );
}
