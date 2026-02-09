import Image from "next/image";
import ImageViewer from "@/components/ImageViewer";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <ImageViewer />
    </main>
  );
}
