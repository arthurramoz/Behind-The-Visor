import { TRAIL_STRENGTH } from '@/components/RaceTrack/drawRace';

export const vertexShader = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

export const NOISE_SIZE = 64;

export const buildFragmentShader = (points: number) => `
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform sampler2D u_words;
uniform sampler2D u_noise;
uniform sampler2D u_track;
uniform vec4 u_photo;
uniform mat3 u_tilt;
uniform vec2 u_pivot;
uniform vec2 u_wordsShift;
uniform vec3 u_background;
uniform vec2 u_trackShift;
uniform vec2 u_race;
uniform vec3 u_trackColor;
uniform vec3 u_ink;
uniform float u_aspect;
uniform float u_time;
uniform float u_wobble;
uniform float u_edge;
uniform vec3 u_stroke[${points}];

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

vec2 strokeAt(vec2 p) {
  float nearest = 10.0;
  float radiusSum = 0.0;
  float weightSum = 1e-30;
  for (int i = 0; i < ${points - 1}; i++) {
    vec3 from = u_stroke[i];
    vec3 to = u_stroke[i + 1];
    vec2 path = to.xy - from.xy;
    vec2 offset = p - from.xy;
    float size = max(length(path), 1e-5);
    vec2 direction = path / size;
    float slope = clamp((from.z - to.z) / size, -0.999, 0.999);
    float ahead = dot(offset, direction);
    float aside = abs(offset.x * direction.y - offset.y * direction.x);
    float lean = aside * slope / sqrt(1.0 - slope * slope);
    float along = clamp((ahead - lean) / size, 0.0, 1.0);
    if (abs(from.z - to.z) >= size) along = step(from.z, to.z);
    float radius = mix(from.z, to.z, along);
    float outside = length(offset - path * along) - radius;
    float weight = exp(-40.0 * min(outside, 2.0));
    nearest = min(nearest, outside);
    radiusSum += radius * weight;
    weightSum += weight;
  }
  return vec2(nearest, radiusSum / weightSum);
}

float trackLine(vec2 uv) {
  vec4 line = texture2D(u_track, uv);
  if (line.a < 0.02 || u_race.x <= u_race.y) return 0.0;
  vec2 hand = line.rg / line.a * 2.0 - 1.0;
  float at = fract(atan(hand.y, hand.x) / 6.2831853);
  float passed = at - step(u_race.x, at);
  float fresh = (passed - u_race.y) / (u_race.x - u_race.y);
  return line.a * step(0.0, fresh) * min(1.0, fresh * ${TRAIL_STRENGTH});
}

void main() {
  vec2 frameUv = (v_uv - u_photo.xy) / u_photo.zw;
  vec2 p = vec2(frameUv.x * u_aspect, frameUv.y);
  vec2 nearest = strokeAt(p);
  float headRadius = u_stroke[0].z;
  float fullness = nearest.y / max(headRadius, 1e-6);
  float wave = noise(p * 5.0 + u_time * 0.35) + 0.5 * noise(p * 11.0 - u_time * 0.5) - 0.75;
  float bend = wave * u_wobble * fullness * smoothstep(0.0, 0.12, headRadius);
  float mask = 1.0 - smoothstep(-u_edge, u_edge, nearest.x + bend);
  mask *= min(1.0, headRadius / (u_edge * 2.0));

  vec3 tilted = u_tilt * vec3(p - u_pivot, 1.0);
  vec2 onPhoto = tilted.xy / tilted.z + u_pivot;
  vec2 photoUv = vec2(onPhoto.x / u_aspect, onPhoto.y);
  vec2 inside = step(vec2(0.0), photoUv) * step(photoUv, vec2(1.0));
  vec4 figure = texture2D(u_image, photoUv) * inside.x * inside.y;
  vec3 ground = mix(u_background, u_trackColor, trackLine(v_uv - u_trackShift));
  vec3 scene = mix(ground, u_ink, texture2D(u_words, v_uv - u_wordsShift).a);
  gl_FragColor = vec4(figure.rgb + scene * (1.0 - figure.a), 1.0) * mask;
}`;
