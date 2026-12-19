export const heroVideos = Array.from({ length: 13 }, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return { src: `/media/hero/obra-${id}.mp4`, poster: `/media/hero/obra-${id}.jpg` };
});
