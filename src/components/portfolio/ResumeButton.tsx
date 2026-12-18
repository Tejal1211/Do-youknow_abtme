import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button, type ButtonProps } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

export function ResumeButton({
  variant = "outlineRed",
  size = "xl",
  className,
  label = "Download Resume",
}: {
  variant?: NonNullable<ButtonProps["variant"]>;
  size?: NonNullable<ButtonProps["size"]>;
  className?: string | undefined;
  label?: string;
}) {
  if (!profile.resumeUrl) {
    return (
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => toast.info("The resume hasn't been added to this site yet.")}
      >
        <Download /> {label}
      </Button>
    );
  }
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={profile.resumeUrl} download={profile.resumeFileName}>
        <Download /> {label}
      </a>
    </Button>
  );
}
