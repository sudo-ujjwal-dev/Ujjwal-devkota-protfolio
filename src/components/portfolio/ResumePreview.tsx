import { Download } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import resumePreview from "@/assets/resume-preview.webp";

export const RESUME_PDF = "/Ujjwal-Devkota-Resume.pdf";

// Starts loading the preview picture when the visitor hovers the Resume button,
// so the preview shows up instantly when they click.
export function preloadResumePreview() {
  const img = new Image();
  img.src = resumePreview;
}

export function ResumePreview({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[95vw] max-w-3xl gap-0 overflow-hidden p-0">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 py-3 pr-14 pl-5">
          <div className="min-w-0">
            <DialogTitle className="truncate text-base">Resume</DialogTitle>
            <DialogDescription className="sr-only">
              Preview of Ujjwal Devkota's resume. Use the Download PDF button to save it.
            </DialogDescription>
          </div>
          <a
            href={RESUME_PDF}
            download="Ujjwal-Devkota-Resume.pdf"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--gradient-primary)] px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03]"
          >
            <Download size={16} /> Download PDF
          </a>
        </div>

        {/* The page scrolls inside the pop-up. On small phones it is a bit wider than the screen, so it stays readable. */}
        <div className="max-h-[calc(92vh-4.5rem)] overflow-auto bg-black/30">
          <img
            src={resumePreview}
            alt="Resume of Ujjwal Devkota"
            width={1600}
            height={2263}
            className="mx-auto block h-auto w-[680px] max-w-none md:w-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}