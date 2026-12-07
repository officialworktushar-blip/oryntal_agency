/**
 * Start a video with sound (the default state for every video on the site).
 * If the browser blocks audible autoplay, fall back to a muted play so the
 * visual keeps running — the mute toggle lets the viewer turn sound on with a
 * gesture, which browsers always allow.
 */
export async function playWithSound(video: HTMLVideoElement): Promise<void> {
  video.muted = false;
  try {
    await video.play();
  } catch {
    video.muted = true;
    try {
      await video.play();
    } catch {
      // Autoplay fully blocked; wait for a user gesture.
    }
  }
}
