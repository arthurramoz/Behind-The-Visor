import type { RaceMoment } from '@/components/RaceTrack/raceMoment';
import { Matrix3, parallaxConfig } from './parallax';
import { buildFragmentShader, NOISE_SIZE, vertexShader } from './shaders';
import { PhotoBox, trailBounds } from './trail';

interface Shift {
  x: number;
  y: number;
}

export interface RevealFrame {
  stroke: Float32Array;
  time: number;
  wobble: number;
  palette: RevealPalette;
  tilt: Matrix3;
  wordsShift: Shift;
  trackShift: Shift;
  race: RaceMoment;
}

export interface RevealPalette {
  signal: string;
  ink: string;
  trackInBlob: string;
}

export interface RevealView {
  words: HTMLCanvasElement;
  track: HTMLCanvasElement;
  photo: PhotoBox;
}

export interface RevealRenderer {
  setView: (view: RevealView) => void;
  draw: (frame: RevealFrame) => void;
  destroy: () => void;
}

const EDGE_PIXELS = 0.75;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  console.error(gl.getShaderInfoLog(shader));
  return null;
};

const toRgb = (hex: string) =>
  [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16) / 255);

const createTexture = (gl: WebGLRenderingContext, unit: number) => {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  return texture;
};

const uploadTexture = (
  gl: WebGLRenderingContext,
  unit: number,
  source: TexImageSource,
) => {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
};

const createNoiseTexture = (gl: WebGLRenderingContext, unit: number) => {
  const texture = createTexture(gl, unit);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.LUMINANCE,
    NOISE_SIZE,
    NOISE_SIZE,
    0,
    gl.LUMINANCE,
    gl.UNSIGNED_BYTE,
    Uint8Array.from({ length: NOISE_SIZE ** 2 }, () => Math.random() * 256),
  );
  return texture;
};

export const createRevealRenderer = (
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  points: number,
): RevealRenderer | null => {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, buildFragmentShader(points));
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const photoTexture = createTexture(gl, 0);
  const wordsTexture = createTexture(gl, 1);
  const noiseTexture = createNoiseTexture(gl, 2);
  const trackTexture = createTexture(gl, 3);
  uploadTexture(gl, 0, image);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const stroke = uniform('u_stroke');
  const edge = uniform('u_edge');
  const time = uniform('u_time');
  const wobble = uniform('u_wobble');
  const tilt = uniform('u_tilt');
  const wordsShift = uniform('u_wordsShift');
  const trackShift = uniform('u_trackShift');
  const trackColor = uniform('u_trackColor');
  const race = uniform('u_race');
  const aspect = image.naturalWidth / image.naturalHeight;
  gl.uniform1f(uniform('u_aspect'), aspect);
  gl.uniform2f(uniform('u_pivot'), aspect / 2, parallaxConfig.pivotY);

  gl.uniform1i(uniform('u_image'), 0);
  gl.uniform1i(uniform('u_words'), 1);
  gl.uniform1i(uniform('u_noise'), 2);
  gl.uniform1i(uniform('u_track'), 3);
  const background = uniform('u_background');
  const ink = uniform('u_ink');
  const photoArea = uniform('u_photo');
  let photo: PhotoBox = { left: 0, top: 0, width: 1, height: 1 };

  return {
    setView: view => {
      const { width, height } = view.words;
      photo = view.photo;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform4f(
        photoArea,
        photo.left / width,
        photo.top / height,
        photo.width / width,
        photo.height / height,
      );
      gl.uniform1f(edge, EDGE_PIXELS / photo.height);
      uploadTexture(gl, 1, view.words);
      uploadTexture(gl, 3, view.track);
    },
    draw: frame => {
      const scale = photo.height;
      const area = trailBounds(frame.stroke, frame.wobble + 0.03);
      gl.disable(gl.SCISSOR_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(
        Math.floor(photo.left + area.left * scale),
        Math.floor(canvas.height - photo.top - area.bottom * scale),
        Math.ceil((area.right - area.left) * scale) + 1,
        Math.ceil((area.bottom - area.top) * scale) + 1,
      );
      gl.uniform3fv(stroke, frame.stroke);
      gl.uniform3fv(background, toRgb(frame.palette.signal));
      gl.uniform3fv(ink, toRgb(frame.palette.ink));
      gl.uniform3fv(trackColor, toRgb(frame.palette.trackInBlob));
      gl.uniform2f(race, frame.race.head, frame.race.tail);
      const [a, b, c, d, e, f, g, h, i] = frame.tilt;
      gl.uniformMatrix3fv(tilt, false, [a, d, g, b, e, h, c, f, i]);
      const shift = (location: typeof wordsShift, { x, y }: Shift) =>
        gl.uniform2f(
          location,
          (x * scale) / canvas.width,
          (y * scale) / canvas.height,
        );
      shift(wordsShift, frame.wordsShift);
      shift(trackShift, frame.trackShift);
      gl.uniform1f(time, frame.time);
      gl.uniform1f(wobble, frame.wobble);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy: () => {
      gl.deleteTexture(photoTexture);
      gl.deleteTexture(wordsTexture);
      gl.deleteTexture(noiseTexture);
      gl.deleteTexture(trackTexture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
};
