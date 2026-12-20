import { VideoPlayer } from "@/components/VideoPlayer";

export default function VideoPage() {
  return (
    <main>
      <p className="eyebrow">Short sequence</p>
      <h1>The pictures, in order</h1>
      <p className="lede">Press Play. Each picture stays for a few seconds.</p>
      <VideoPlayer />
    </main>
  );
}
