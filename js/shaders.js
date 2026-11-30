// =========================================================
// GLSL for the specimen particles.
// uMorph: 0 = cell, 1 = helix, 2 = network, 3 = signature
// =========================================================

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uFocus;
  uniform float uFocusAmt;
  uniform vec3 uMouse;

  attribute vec3 aHelix;
  attribute vec3 aNet;
  attribute vec3 aSig;
  attribute float aT;
  attribute float aRand;

  varying float vAlpha;
  varying float vFocus;
  varying float vStain;

  // Progress from shape k to shape k+1, staggered per particle
  // so forms dissolve and re-form instead of sliding as a block
  float stage(float k) {
    return smoothstep(0.0, 1.0, clamp((uMorph - k) * 1.6 - aRand * 0.6, 0.0, 1.0));
  }

  void main() {
    vec3 p = position;
    p = mix(p, aHelix, stage(0.0));
    p = mix(p, aNet, stage(1.0));
    p = mix(p, aSig, stage(2.0));

    // Drift: gentle at rest, turbulent mid-transition, still for the signature
    float transition = sin(fract(uMorph) * 3.14159);
    float calm = 1.0 - smoothstep(2.6, 3.0, uMorph);
    float amp = (0.03 + transition * 0.35) * calm + 0.006;
    float ph = aRand * 6.2831;
    p += vec3(
      sin(uTime * 0.7 + p.y * 1.8 + ph),
      cos(uTime * 0.6 + p.z * 1.6 + ph * 1.3),
      sin(uTime * 0.5 + p.x * 1.4 + ph * 0.7)
    ) * amp;

    // The cell breathes
    p *= 1.0 + sin(uTime * 1.1) * 0.025 * (1.0 - stage(0.0));

    vec4 world = modelMatrix * vec4(p, 1.0);

    // The cursor pushes particles away
    vec3 away = world.xyz - uMouse;
    float push = smoothstep(1.1, 0.0, length(away.xy)) * 0.45 * calm;
    world.xyz += normalize(away + vec3(0.0, 0.0, 0.0001)) * push;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    // Highlight the base pair of the focused project
    vFocus = uFocusAmt * smoothstep(0.05, 0.0, abs(aT - uFocus));
    // A few "stained" particles, like a microscope slide
    vStain = step(0.985, aRand);
    vAlpha = 0.35 + aRand * 0.55;

    gl_PointSize = uSize * (0.55 + aRand * 0.9) * (1.0 + vFocus * 0.8) * uPixelRatio / -mv.z;
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uStain;
  uniform float uOpacity;

  varying float vAlpha;
  varying float vFocus;
  varying float vStain;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    vec3 color = mix(uInk, uStain, vStain);
    color = mix(color, uAccent, vFocus);

    float alpha = smoothstep(0.5, 0.15, d) * mix(vAlpha, 1.0, vFocus) * uOpacity;
    gl_FragColor = vec4(color, alpha);
  }
`;