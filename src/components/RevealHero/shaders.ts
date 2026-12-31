export const vertexShader = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

/** Lado da tabela de números sorteados que ondula a borda. Precisa ser potência de 2. */
export const NOISE_SIZE = 64;

/** Une os círculos do rastro em uma mancha só. Dentro dela: cor de fundo, nome e a segunda foto. */
export const buildFragmentShader = (points: number) => `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform sampler2D u_words;
uniform sampler2D u_noise;
uniform vec4 u_photo;
uniform vec3 u_background;
uniform vec3 u_ink;
uniform float u_aspect;
uniform float u_time;
uniform float u_wobble;
uniform vec3 u_trail[${points}];

float random(vec2 cell) {
  return texture2D(u_noise, (cell + 0.5) / ${NOISE_SIZE}.0).r;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(random(i), random(i + vec2(1.0, 0.0)), f.x),
    mix(random(i + vec2(0.0, 1.0)), random(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float smoothUnion(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

void main() {
  vec2 photoUv = (v_uv - u_photo.xy) / u_photo.zw;
  vec2 p = vec2(photoUv.x * u_aspect, photoUv.y);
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

  vec2 inside = step(vec2(0.0), photoUv) * step(photoUv, vec2(1.0));
  vec4 figure = texture2D(u_image, photoUv) * inside.x * inside.y;
  vec3 scene = mix(u_background, u_ink, texture2D(u_words, v_uv).a);
  gl_FragColor = vec4(figure.rgb + scene * (1.0 - figure.a), 1.0) * mask;
}`;
