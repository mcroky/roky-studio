'use strict';
// One bitmap per request. Frames are sent only after the preceding frame has been released.
let detector;
self.onmessage=async event=>{
  const data=event.data;
  if(data.type==='create'){
    try{
      // Blob workers on file: have their own opaque origin. Create their asset URLs here.
      if(data.embedded){
        const loc=(file,type)=>URL.createObjectURL(new Blob([data.embedded[file]],{type}));
        data.module=loc('module','text/javascript');
        data.wasm.wasmLoaderPath=loc('loader','text/javascript');
        data.wasm.wasmBinaryPath=loc('binary','application/wasm');
        delete data.options.baseOptions.modelAssetPath;
        data.options.baseOptions.modelAssetBuffer=data.embedded.model;
      }
      const {PoseLandmarker}=await import(data.module);
      detector=await PoseLandmarker.createFromOptions(data.wasm,data.options);
      self.postMessage({type:'ready'});
    }catch(e){self.postMessage({type:'error',reason:String(e)});}
    return;
  }
  const {frame,stamp}=data;
  try{
    const result=detector.detectForVideo(frame,stamp);
    self.postMessage({type:'frame',landmarks:result.landmarks[0]||null,stamp});
  }catch(e){self.postMessage({type:'error',reason:String(e)});}
  finally{frame.close();}
};
