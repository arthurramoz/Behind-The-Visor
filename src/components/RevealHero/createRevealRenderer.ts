import { buildFragmentShader, vertexShader } from './shaders';
import { trailBounds } from './trail';

export interface RevealFrame {
  /** x, y e raio de cada ponto, em sequência. */
  trail: Float32Array;
  time: number;
  wobble: number;
}

export interface RevealRenderer {
  resize: (width: number, height: number) => void;
  draw: (frame: RevealFrame) => void;
  destroy: () => void;
}

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  console.error(gl.getShaderInfoLog(shader));
  return null;
};

/** Devolve null quando o navegador não tem WebGL: a tela fica só com a primeira foto. */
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

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const trail = uniform('u_trail');
  const time = uniform('u_time');
  const wobble = uniform('u_wobble');
  gl.uniform1f(uniform('u_aspect'), image.naturalWidth / image.naturalHeight);

  return {
    resize: (width, height) => {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    },
    draw: frame => {
      const scale = canvas.height;
      const area = trailBounds(frame.trail, frame.wobble + 0.03);
      gl.disable(gl.SCISSOR_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(
        Math.floor(area.left * scale),
        Math.floor((1 - area.bottom) * scale),
        Math.ceil((area.right - area.left) * scale) + 1,
        Math.ceil((area.bottom - area.top) * scale) + 1,
      );
      gl.uniform3fv(trail, frame.trail);
      gl.uniform1f(time, frame.time);
      gl.uniform1f(wobble, frame.wobble);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy: () => {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
};
