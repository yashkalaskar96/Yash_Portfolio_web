"use client";

import { FileText } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Modal } from "@/components/modal";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/store/ui-store";

type ResumeViewerProps = {
  /** Public path to the resume PDF */
  src?: string;
  title?: string;
};

export function ResumeViewer({
  src = "/resume.pdf",
  title = "Resume",
}: ResumeViewerProps) {
  const isOpen = useUIStore((state) => state.isResumeModalOpen);
  const setOpen = useUIStore((state) => state.setResumeModalOpen);

  return (
    <>
      <Button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <FileText aria-hidden="true" />
        View Resume
      </Button>

      <Modal
        open={isOpen}
        onOpenChange={setOpen}
        title={title}
        description="Preview of the latest resume. Download for the full PDF."
        className="sm:max-w-3xl"
      >
        <div className="space-y-4">
          <div className="overflow-hidden rounded-lg border border-border bg-muted">
            <iframe
              title={`${title} PDF preview`}
              src={src}
              className="h-[70vh] w-full"
              loading="lazy"
            />
          </div>
          <div className="flex justify-end">
            <a
              href={src}
              download
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "default" }))}
            >
              Download PDF
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}
