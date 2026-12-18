"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { PackageGalleryItem } from "@/lib/promotionalPackages";

interface PackageGalleryLightboxProps {
  items: PackageGalleryItem[];
}

export default function PackageGalleryLightbox({ items }: PackageGalleryLightboxProps) {
  const [selected, setSelected] = useState<PackageGalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) setSelected(null);
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item.src}
            className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-lg transition-all"
          >
            <button
              type="button"
              onClick={() => setSelected(item)}
              className="block w-full text-left cursor-zoom-in"
              aria-label={`View full image: ${item.caption}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0b2239]/80 text-white flex items-center justify-center shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="px-4 py-3 text-xs font-bold text-[#0b2239]">{item.caption}</div>
            </button>
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-lightbox-caption"
        onClose={() => setSelected(null)}
        onCancel={() => setSelected(null)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94vw] max-w-4xl rounded-3xl bg-[#0b2239] text-white p-0 shadow-2xl border border-white/15 overflow-hidden"
      >
        {selected && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
              <h3 id="gallery-lightbox-caption" className="text-sm sm:text-base font-bold">
                {selected.caption}
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close gallery lightbox"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <Image
                src={selected.src}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
