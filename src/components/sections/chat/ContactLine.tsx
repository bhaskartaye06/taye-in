import { CopyButton } from "@/components/ui/CopyButton";

type ContactLineProps = {
  icon: React.ReactNode;
  value: string;
  copyLabel: string;
};

/** Phone / email row — matches original `.c-line` + `.info`. */
export function ContactLine({ icon, value, copyLabel }: ContactLineProps) {
  return (
    <div className="c-line">
      <div className="info">
        {icon}
        <p>{value}</p>
      </div>
      <CopyButton value={value} label={copyLabel} />
    </div>
  );
}
