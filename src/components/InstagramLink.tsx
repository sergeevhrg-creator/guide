import { socialLinks } from "@/lib/mosaic-content";
import { track } from "@/lib/tracking";

export function InstagramLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={socialLinks.instagram}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("cta_click", { cta_location: "footer_instagram" })}
      className={`underline underline-offset-4 hover:text-primary-foreground ${className}`}
    >
      Instagram
    </a>
  );
}
