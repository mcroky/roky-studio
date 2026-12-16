// The model and runtime are served with the app. No camera data is uploaded.
export async function loadDetector() {
  const { FilesetResolver, PoseLandmarker } = await import('./vision/vision_bundle.mjs');
  const files = await FilesetResolver.forVisionTasks(new URL('./vision/wasm', import.meta.url).href);
  return PoseLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: new URL('./model/pose_landmarker_lite.task', import.meta.url).href, delegate: 'CPU' },
    runningMode: 'VIDEO', numPoses: 1,
  });
}
