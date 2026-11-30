import React, { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// Slow contour lines, like a map, in the hero blues.
const FRAGMENT = `
precision highp float;
uniform vec2 r;
uniform vec2 m;
uniform float t;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<3;i++){v+=a*noise(p);p=p*2.+7.3;a*=.5;}
  return v;
}
void main(){
  vec2 uv=gl_FragCoord.xy/r.y;
  vec2 p=uv*1.4+m*.12;
  float n=fbm(p+fbm(p+t*.04)*1.3+vec2(t*.015,0.));
  float line=smoothstep(.05,0.,abs(fract(n*8.)-.5));
  vec3 c=mix(vec3(.07,.15,.74),vec3(.16,.28,.96),smoothstep(.2,.8,n));
  gl_FragColor=vec4(c+line*.09,1.);
}`;

const HeroCanvas = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return; // no WebGL: the plain blue hero stays

    const program = gl.createProgram();
    [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uSize = gl.getUniformLocation(program, "r");
    const uMouse = gl.getUniformLocation(program, "m");
    const uTime = gl.getUniformLocation(program, "t");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = [0, 0];
    let frame;

    const draw = (now) => {
      // The page sheet covers the hero after one screen of scroll, so stop drawing then.
      if (window.scrollY < window.innerHeight) {
        gl.uniform2f(uSize, canvas.width, canvas.height);
        gl.uniform2f(uMouse, mouse[0], mouse[1]);
        gl.uniform1f(uTime, still ? 0 : now / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (still) draw(0);
    };
    const move = (e) => {
      mouse[0] = e.clientX / window.innerWidth - 0.5;
      mouse[1] = 0.5 - e.clientY / window.innerHeight;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />;
};

export default HeroCanvas;
