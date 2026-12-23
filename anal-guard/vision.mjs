export async function loadDetector() {
  const {FilesetResolver, PoseLandmarker} = await import('./vision/vision_bundle.mjs');
  const files = await FilesetResolver.forVisionTasks(new URL('./vision/wasm', import.meta.url).href);
  const model = await PoseLandmarker.createFromOptions(files, {
    baseOptions:{modelAssetPath:new URL('./model/pose_landmarker_lite.task',import.meta.url).href, delegate:'CPU'},
    runningMode:'VIDEO', numPoses:2
  });
  return {
    detectForVideo(video, time) {
      const {landmarks} = model.detectForVideo(video, time);
      // The shared camera passes one item through. An empty array means ambiguous.
      return landmarks.length > 1 ? {landmarks:[[]]} : {landmarks};
    },
    close: () => model.close()
  };
}
