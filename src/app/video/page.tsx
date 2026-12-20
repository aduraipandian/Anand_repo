import { VideoPlayer } from "@/components/VideoPlayer";

export default function VideoPage() {
  return (
    <main>
      <p className="eyebrow">Short sequence</p>
      <h1>A 35-second village sequence</h1>
      <p className="lede">
        Press Play. The pictures change on their own, with one line under each scene. The people in
        the pictures are a village metaphor, not portraits of the two savers.
      </p>
      <VideoPlayer />
    </main>
  );
}
