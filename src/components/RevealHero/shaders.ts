export const vertexShader = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

/** Une os círculos do rastro em uma mancha só e mostra a segunda foto dentro dela. */
export const buildFragmentShader = (points: number) => `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform float u_aspect;
uniform float u_time;
uniform float u_wobble;
uniform vec3 u_trail[${points}];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float smoothUnion(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

void main() {
  vec2 p = vec2(v_uv.x * u_aspect, v_uv.y);
  float distanceToBlob = 10.0;
  for (int i = 0; i < ${points}; i++) {
    vec3 point = u_trail[i];
    if (point.z > 0.001) {
      distanceToBlob = smoothUnion(distanceToBlob, length(p - point.xy) - point.z, 0.05);
    }
  }
  float wave = noise(p * 5.0 + u_time * 0.35) + 0.5 * noise(p * 11.0 - u_time * 0.5) - 0.75;
  distanceToBlob += wave * u_wobble * smoothstep(0.0, 0.12, u_trail[0].z);
  float mask = 1.0 - smoothstep(-0.003, 0.003, distanceToBlob);
  gl_FragColor = vec4(texture2D(u_image, v_uv).rgb * mask, mask);
}`;
