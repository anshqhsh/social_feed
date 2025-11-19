import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { ImageContainer } from "./image-container";

interface ImageModalProps {
  images: string[];

  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ImageModal({
  images,

  open,
  onOpenChange,
}: ImageModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>이미지 확대보기</DialogTitle>
        </DialogHeader>
        <ImageContainer images={images} />
      </DialogContent>
    </Dialog>
  );
}
