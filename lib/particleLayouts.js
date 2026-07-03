export const generateParticleLayouts = (count) => {
  const layouts = {
    SPHERE: new Float32Array(count * 3),     // Core Default (Round Circle)
    SCATTER: new Float32Array(count * 3),    // Open Hand (Scattering)
    LETTER_M: new Float32Array(count * 3),   // 1 Finger
    LETTER_F: new Float32Array(count * 3),   // 2 Fingers
    RING: new Float32Array(count * 3),       // 3 Fingers
    DNA_HELIX: new Float32Array(count * 3)   // Thumbs Up
  };

  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    const noise = () => (Math.random() - 0.5) * 0.05;

    // 1. BASE SYSTEM CORE -> PERFECT ROUND CIRCLE MATRIX (SPHERE)
    const u = Math.random();
    const v = Math.random();
    const sTheta = u * 2.0 * Math.PI;
    const sPhi = Math.acos(2.0 * v - 1.0);
    const sRadius = 1.45;
    layouts.SPHERE[idx] = sRadius * Math.sin(sPhi) * Math.cos(sTheta);
    layouts.SPHERE[idx + 1] = sRadius * Math.sin(sPhi) * Math.sin(sTheta);
    layouts.SPHERE[idx + 2] = sRadius * Math.cos(sPhi);

    // 2. OPEN HAND -> FLUID SCATTERING DISPERSAL
    const scatterRadius = 3.5 + Math.random() * 4.0;
    const scTheta = Math.random() * 2 * Math.PI;
    const scPhi = Math.acos((Math.random() * 2) - 1);
    layouts.SCATTER[idx] = scatterRadius * Math.sin(scPhi) * Math.cos(scTheta);
    layouts.SCATTER[idx + 1] = scatterRadius * Math.sin(scPhi) * Math.sin(scTheta);
    layouts.SCATTER[idx + 2] = scatterRadius * Math.cos(scPhi);

    // 3. 1 FINGER -> SHARP VECTOR CHARACTER "M" (RIGHT SIDE UP)
    const mSeg = i % 4;
    const mPct = Math.random();
    if (mSeg === 0) {
      layouts.LETTER_M[idx] = -1.5;
      layouts.LETTER_M[idx + 1] = -1.1 + mPct * 2.2;
    } else if (mSeg === 1) {
      layouts.LETTER_M[idx] = -1.5 + mPct * 1.5;
      layouts.LETTER_M[idx + 1] = 1.1 - mPct * 1.4;
    } else if (mSeg === 2) {
      layouts.LETTER_M[idx] = 0.0 + mPct * 1.5;
      layouts.LETTER_M[idx + 1] = -0.3 + mPct * 1.4;
    } else {
      layouts.LETTER_M[idx] = 1.5;
      layouts.LETTER_M[idx + 1] = 1.1 - mPct * 2.2;
    }
    layouts.LETTER_M[idx + 2] = noise();

    // 4. 2 FINGERS -> SHARP VECTOR CHARACTER "F" (RIGHT SIDE UP)
    const fSeg = i % 3;
    const fPct = Math.random();
    if (fSeg === 0) {
      layouts.LETTER_F[idx] = -0.8;
      layouts.LETTER_F[idx + 1] = -1.1 + fPct * 2.2;
    } else if (fSeg === 1) {
      layouts.LETTER_F[idx] = -0.8 + fPct * 1.5;
      layouts.LETTER_F[idx + 1] = 1.1;
    } else {
      layouts.LETTER_F[idx] = -0.8 + fPct * 1.0;
      layouts.LETTER_F[idx + 1] = 0.15;
    }
    layouts.LETTER_F[idx + 2] = noise();

    // 5. 3 FINGERS -> HIGH-DEFINITION VOLUMETRIC TORUS RING
    const rTheta = Math.random() * 2 * Math.PI;
    const rPhi = Math.random() * 2 * Math.PI;
    const ringRadius = 1.3;
    const tubeRadius = 0.15;
    layouts.RING[idx] = (ringRadius + tubeRadius * Math.cos(rPhi)) * Math.cos(rTheta);
    layouts.RING[idx + 1] = (ringRadius + tubeRadius * Math.cos(rPhi)) * Math.sin(rTheta);
    layouts.RING[idx + 2] = tubeRadius * Math.sin(rPhi);

    // 6. THUMBS UP -> COAXIAL INTERTWINED BI-STRAND DNA HELIX
    const helixPct = (i / count) * 2 - 1; 
    const helixY = helixPct * 1.6;
    const angleOffset = helixPct * Math.PI * 3.5;
    
    if (i % 10 < 8) {
      const strand = i % 2 === 0 ? 0 : Math.PI;
      layouts.DNA_HELIX[idx] = 0.6 * Math.cos(angleOffset + strand) + noise();
      layouts.DNA_HELIX[idx + 1] = helixY;
      layouts.DNA_HELIX[idx + 2] = 0.6 * Math.sin(angleOffset + strand) + noise();
    } else {
      const rungPct = Math.random() * 2 - 1; 
      layouts.DNA_HELIX[idx] = rungPct * 0.6 * Math.cos(angleOffset);
      layouts.DNA_HELIX[idx + 1] = helixY + noise();
      layouts.DNA_HELIX[idx + 2] = rungPct * 0.6 * Math.sin(angleOffset);
    }
  }

  return layouts;
};