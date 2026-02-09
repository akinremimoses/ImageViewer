"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImageList } from "@/lib/doublyLinkedList";

const images = [
  "/dll-images/img1.jpg",
  "/dll-images/img2.jpg",
  "/dll-images/img3.jpg",
  "/dll-images/img4.jpg",
  "/dll-images/img5.jpg",
  "/dll-images/img6.jpg",
];

const ImageViewer = () => {
  const listRef = useRef(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const list = new ImageList();
    images.forEach((img) => list.add(img));

    listRef.current = list;
    setCurrent(list.getCurrent());
  }, []);

  const next = () => {
    const node = listRef.current.next();
    setCurrent({ ...node });
  };

  const prev = () => {
    const node = listRef.current.prev();
    setCurrent({ ...node });
  };

  if (!current) return null;

  // return (
  //   <div className="flex flex-col items-center gap-6">

      
  //     <div className="relative w-[420px] h-[300px] rounded-lg overflow-hidden shadow">
  //       <Image
  //         src={current.src}
  //         alt="image preview"
  //         fill
  //         className="object-cover"
  //         priority
  //       />
  //     </div>

  //     <div className="flex gap-4">
  //       <button
  //         onClick={prev}
  //         disabled={!current.prev}
  //         className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50"
  //       >
  //         Prev
  //       </button>

  //       <button
  //         onClick={next}
  //         disabled={!current.next}
  //         className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50"
  //       >
  //         Next
  //       </button>
  //     </div>
  //   </div>
  // );

  return (
  <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-black flex items-center justify-center px-4">
    <div className="w-full max-w-3xl text-center space-y-8">

     {/* T1 */}
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          WELCOME TO MAKINS IMAGE VIEWER
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Navigate through images seamlessly using a doubly linked list
          pagination system.
        </p>
      </div>

      {/* IMAGE CARD BACKGROUND */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6">

      
        <div className="relative w-full h-[320px] rounded-xl overflow-hidden">
          <Image
            src={current.src}
            alt="image preview"
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
            priority
          />
        </div>

      {/* PAGE INDICATOR */}
        <div className="flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white/40" />
        </div>

        {/* BUTTON CONTROLS */}
        <div className="flex justify-center gap-6">
          <button
            onClick={prev}
            disabled={!current.prev}
            className="px-6 py-2 rounded-lg bg-white/10 text-white border border-white/10
                       hover:bg-white/20 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Prev
          </button>

          <button
            onClick={next}
            disabled={!current.next}
            className="px-6 py-2 rounded-lg bg-white/10 text-white border border-white/10
                       hover:bg-white/20 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <p className="text-xs text-slate-500">
        Built by MAKINS INC.
      </p>
    </div>
  </div>
);

};

export default ImageViewer;
