import { useEffect, useRef } from "react";
import { analyzeGesture } from "@/lib/gestureEngine";

export const useHandTracker = (stateRef) => {
  const webcamRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let handsInstance = null;
    let cameraInstance = null;
    let isDestroyed = false;

    const injectScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.crossOrigin = "anonymous";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Script loading failure: ${src}`));
        document.head.appendChild(script);
      });
    };

    async function initializeSystem() {
      try {
        await injectScript("https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js");
        await injectScript("https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js");

        if (isDestroyed) return;

        handsInstance = new window.Hands({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        handsInstance.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.65,
          minTrackingConfidence: 0.65,
        });

        handsInstance.onResults((results) => {
          if (isDestroyed) return;

          if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
            stateRef.current.trackingActive = false;
            stateRef.current.currentGesture = "IDLE";
            stateRef.current.currentShape = "SPHERE"; // Fallback to beautiful round circle
            return;
          }

          stateRef.current.trackingActive = true;
          const landmarks = results.multiHandLandmarks[0];

          stateRef.current.targetX = ((1 - landmarks[9].x) - 0.5) * 5.5;
          stateRef.current.targetY = -(landmarks[9].y - 0.5) * 3.8;

          // --- FIXED 180 DEG FLIP MATH ---
          // MediaPipe Y-axis is inverted (0 at top, 1 at bottom). 
          // We negate the Delta-Y to calculate accurate rotation parameters without upside-down layouts.
          const wrist = landmarks[0];
          const indexMcp = landmarks[5];
          const deltaX = indexMcp.x - wrist.x;
          const deltaY = -(indexMcp.y - wrist.y); 
          stateRef.current.targetRotationZ = Math.atan2(deltaY, deltaX) - Math.PI / 2;

          const detectedGesture = analyzeGesture(landmarks);
          stateRef.current.currentGesture = detectedGesture;

          switch (detectedGesture) {
            case "FIST":
              stateRef.current.currentShape = "SPHERE";
              stateRef.current.floatOffset = -0.1;
              break;
            case "OPEN_PALM":
              stateRef.current.currentShape = "SCATTER";
              stateRef.current.floatOffset = 0.3;
              break;
            case "ONE_FINGER":
              stateRef.current.currentShape = "LETTER_M";
              stateRef.current.floatOffset = 0.0;
              break;
            case "TWO_FINGERS":
              stateRef.current.currentShape = "LETTER_F";
              stateRef.current.floatOffset = 0.0;
              break;
            case "THREE_FINGERS":
              stateRef.current.currentShape = "RING";
              stateRef.current.floatOffset = 0.0;
              break;
            case "THUMBS_UP":
              stateRef.current.currentShape = "DNA_HELIX";
              stateRef.current.floatOffset = 0.1;
              break;
            default:
              stateRef.current.currentShape = "SPHERE"; // Constant round circle base
              stateRef.current.floatOffset = 0;
              break;
          }
        });

        const checkVideoInterval = setInterval(() => {
          if (webcamRef.current && webcamRef.current.video && webcamRef.current.video.readyState >= 2) {
            clearInterval(checkVideoInterval);
            cameraInstance = new window.Camera(webcamRef.current.video, {
              onFrame: async () => {
                if (!isDestroyed && webcamRef.current?.video) {
                  try { await handsInstance.send({ image: webcamRef.current.video }); } catch (err) {}
                }
              },
              width: 640,
              height: 480,
            });
            cameraInstance.start();
          }
        }, 200);

      } catch (error) {
        console.error("Tracker system exception:", error);
      }
    }

    initializeSystem();

    let lastTime = performance.now();
    let frames = 0;
    const monitorFPS = () => {
      frames++;
      const time = performance.now();
      if (time >= lastTime + 1000) {
        stateRef.current.fps = Math.round((frames * 1000) / (time - lastTime));
        frames = 0;
        lastTime = time;
      }
      if (!isDestroyed) animationFrameRef.current = requestAnimationFrame(monitorFPS);
    };
    animationFrameRef.current = requestAnimationFrame(monitorFPS);

    return () => {
      isDestroyed = true;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (cameraInstance) { try { cameraInstance.stop(); } catch (e) {} }
      if (handsInstance) { try { handsInstance.close(); } catch (e) {} }
    };
  }, [stateRef]);

  return { webcamRef };
};