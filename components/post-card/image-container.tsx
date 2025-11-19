"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "../ui/carousel";
import { Skeleton } from "../ui/skeleton";

interface ImageContainerProps {
  images: string[];
  onImageClick?: (index: number) => void;
}

// 조건부로 화살표를 렌더링하는 컴포넌트
function ConditionalCarouselButtons() {
  const { canScrollPrev, canScrollNext } = useCarousel();

  return (
    <>
      {canScrollPrev && <CarouselPrevious className="left-2" />}
      {canScrollNext && <CarouselNext className="right-2" />}
    </>
  );
}

export function ImageContainer({ images, onImageClick }: ImageContainerProps) {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  if (images.length === 0) {
    return null;
  }

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set(prev).add(index));
  };

  // 이미지가 1개일 때는 Carousel 없이 단순 표시
  if (images.length === 1) {
    return (
      <div className="w-full  mb-3 rounded-2xl overflow-hidden border border-border ">
        <div
          onClick={() => onImageClick?.(0)}
          className="relative aspect-video bg-muted w-full"
        >
          {!loadedImages.has(0) && <Skeleton className="absolute inset-0" />}
          <Image
            src={images[0]}
            alt="Post image"
            fill
            className="object-cover"
            sizes="(max-width: 510px) 100vw, 510px"
            loading="lazy"
            onLoad={() => handleImageLoad(0)}
          />
        </div>
      </div>
    );
  }

  // 이미지가 여러 개일 때는 Carousel 사용
  return (
    <div className="w-full mb-3 rounded-2xl overflow-hidden border border-border ">
      <Carousel
        opts={{
          align: "start",
          loop: false, // 루프 비활성화하여 첫/마지막에서 화살표 숨김
        }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <div
                onClick={() => onImageClick?.(index)}
                className="relative aspect-video bg-muted w-full cursor-pointer hover:opacity-90 transition-opacity"
              >
                <Skeleton className="absolute inset-0" />
                {!loadedImages.has(index) && (
                  <Skeleton className="absolute inset-0" />
                )}
                <Image
                  src={image}
                  alt={`Post image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 510px) 100vw, 510px"
                  loading="lazy"
                  onLoad={() => handleImageLoad(index)}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <ConditionalCarouselButtons />
      </Carousel>
    </div>
  );
}
