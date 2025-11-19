"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";

import { ImageContainer } from "./image-container";

interface ImageModalProps {
  images: string[];
  initialIndex?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ImageModal({ images, open, onOpenChange }: ImageModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={true}
        className="max-w-[95vw] w-full h-[90vh] p-0 sm:max-w-[95vw] flex items-center justify-center"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>이미지 확대보기</DialogTitle>
        </DialogHeader>

        <ImageContainer images={images} />
      </DialogContent>
    </Dialog>
  );
}
