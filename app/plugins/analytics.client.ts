/**
 * Video-statistieken voor alle video's op de site (lightbox en detailpagina's):
 * "video afgespeeld" bij de eerste keer afspelen en "video halverwege" bij 50%.
 * De titel komt uit data-title op het <video>-element.
 */
export default defineNuxtPlugin(() => {
  const started = new WeakSet<HTMLVideoElement>();
  const halfway = new WeakSet<HTMLVideoElement>();

  const details = (video: HTMLVideoElement) => ({
    titel: video.dataset.title || document.title,
    plek: video.closest(".lg-outer") ? "lightbox" : "detailpagina",
  });

  // play en timeupdate bubbelen niet: luisteren in de capture-fase.
  document.addEventListener(
    "play",
    (event) => {
      const video = event.target;
      if (!(video instanceof HTMLVideoElement) || started.has(video)) return;
      started.add(video);
      track("video afgespeeld", details(video));
    },
    true,
  );

  document.addEventListener(
    "timeupdate",
    (event) => {
      const video = event.target;
      if (!(video instanceof HTMLVideoElement) || halfway.has(video) || !video.duration) return;
      if (video.currentTime / video.duration < 0.5) return;
      halfway.add(video);
      track("video halverwege", details(video));
    },
    true,
  );
});
