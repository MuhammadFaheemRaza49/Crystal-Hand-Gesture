export const analyzeGesture = (landmarks) => {
  const thumbTip = landmarks[4];
  const thumbIP = landmarks[3];
  const thumbMcp = landmarks[2];
  
  const indexTip = landmarks[8];
  const indexPip = landmarks[6];
  
  const middleTip = landmarks[12];
  const middlePip = landmarks[10];
  
  const ringTip = landmarks[16];
  const ringPip = landmarks[14];
  
  const pinkyTip = landmarks[20];
  const pinkyPip = landmarks[18];

  const isIndexExtended = indexTip.y < indexPip.y;
  const isMiddleExtended = middleTip.y < middlePip.y;
  const isRingExtended = ringTip.y < ringPip.y;
  const isPinkyExtended = pinkyTip.y < pinkyPip.y;

  let extendedCount = 0;
  if (isIndexExtended) extendedCount++;
  if (isMiddleExtended) extendedCount++;
  if (isRingExtended) extendedCount++;
  if (isPinkyExtended) extendedCount++;

  // Thumbs Up Target Mapping Override
  const fingersCurledTight = !isIndexExtended && !isMiddleExtended && !isRingExtended && !isPinkyExtended;
  const thumbPointingUp = thumbTip.y < thumbIP.y && thumbIP.y < thumbMcp.y;
  if (fingersCurledTight && thumbPointingUp) {
    return "THUMBS_UP";
  }

  if (extendedCount === 0) return "FIST";
  if (extendedCount === 4) return "OPEN_PALM";
  if (extendedCount === 1 && isIndexExtended) return "ONE_FINGER";
  if (extendedCount === 2) return "TWO_FINGERS";
  if (extendedCount === 3) return "THREE_FINGERS";

  return "IDLE";
};