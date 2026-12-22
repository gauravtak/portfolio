export const particleVertexShader = `
  uniform float uProgress;
  uniform float uTime;
  uniform float uTurbulence;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uPointerStrength;
  uniform float uShockAge;
  uniform vec3 uPointer;
  uniform vec3 uShockOrigin;
  attribute vec3 aTarget;
  attribute vec4 aSeed;
  varying float vMix;
  varying float vGlow;

  float stagger(float progress, float seed) {
    float local = clamp(progress * (1.0 + STAGGER) - seed * STAGGER, 0.0, 1.0);
    return local * local * (3.0 - 2.0 * local);
  }

  vec3 flow(vec3 p, float t) {
    return 0.5 * vec3(
      sin(p.y * 1.7 + t) + cos(p.z * 2.3 - t * 0.7),
      sin(p.z * 1.9 - t * 0.9) + cos(p.x * 2.1 + t * 0.6),
      sin(p.x * 1.5 + t * 0.8) + cos(p.y * 2.7 - t)
    );
  }

  void main() {
    vec3 pos = mix(position, aTarget, stagger(uProgress, aSeed.x));
    pos += flow(pos, uTime * 0.6 + aSeed.y * 6.2831) * (0.018 + uTurbulence * 0.6);
    vec4 world = modelMatrix * vec4(pos, 1.0);

    vec2 away = world.xy - uPointer.xy;
    float near = (1.0 - smoothstep(0.0, 1.3, length(away))) * uPointerStrength;
    world.xy += normalize(away + 0.0001) * near * near * 0.75;
    world.z += near * 0.5;

    vec3 fromShock = world.xyz - uShockOrigin;
    float wave = (length(fromShock.xy) - uShockAge * 5.0) * 2.2;
    float ring = exp(-wave * wave) * max(0.0, 1.0 - uShockAge / 1.6);
    world.xyz += normalize(fromShock + 0.0001) * ring * 0.7;

    vec4 viewPosition = viewMatrix * world;
    gl_Position = projectionMatrix * viewPosition;
    // Dots shrink with the shape so small screens do not burn out to white
    float dotScale = sqrt(length(modelMatrix[0].xyz));
    gl_PointSize = uSize * dotScale * (0.45 + aSeed.z * aSeed.z * 1.4) * uPixelRatio * (1.0 + ring) / -viewPosition.z;
    vMix = clamp(pos.y * 0.2 + pos.x * 0.08 + 0.5 + (aSeed.w - 0.5) * 0.45, 0.0, 1.0);
    vGlow = near * 0.6 + ring + step(0.985, aSeed.w) * 0.7;
  }
`;

export const particleFragmentShader = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vMix;
  varying float vGlow;

  void main() {
    float alpha = 1.0 - smoothstep(0.08, 0.5, length(gl_PointCoord - 0.5));
    if (alpha < 0.02) discard;
    vec3 color = mix(uColorA, uColorB, vMix) + vGlow * 0.45;
    gl_FragColor = vec4(color, alpha * uOpacity * 0.6);
    #include <colorspace_fragment>
  }
`;
