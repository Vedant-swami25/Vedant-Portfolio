import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { personalInfo, type SocialLink } from '@/data/personal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_EASE } from '@/lib/animations';
import { scrollToSection } from '@/lib/utils';
import './Hero.css';

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Iconic luxury 3D "VS" brand monogram — unified chamfered champagne-gold ribbons, exact C1 continuous S weaving cleanly through V
const FRAG_SRC = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

mat2 rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

// Unified flat-faced beveled luxury ribbon profile (shared by both V and S)
float ribbonProfile(float dXY, float dz, float halfW, float halfD, float bevel) {
  float wx = dXY - halfW;
  float wz = abs(dz) - halfD;
  vec2 o = max(vec2(wx, wz), 0.0);
  return length(o) + min(max(wx, wz), 0.0) - bevel;
}

// Exact 2D distance to line segment (continuous mitered V with zero disconnected plates)
float sdSeg2D(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

// Exact 2D circular arc distance (zero segments, exact C1 continuity)
float sdArc2D(vec2 p, vec2 center, float R, float angRad, float halfRad) {
  vec2 l = p - center;
  float ca = cos(-angRad);
  float sa = sin(-angRad);
  vec2 q = vec2(ca * l.x - sa * l.y, sa * l.x + ca * l.y);
  float ax = abs(q.x);
  float sca = sin(halfRad);
  float scb = cos(halfRad);
  float k = (scb * ax > sca * q.y) ? (ax * sca + q.y * scb) : length(q);
  return sqrt(max(dot(q, q) + R * R - 2.0 * R * k, 0.0));
}

// Seamless iconic VS monogram — nearly front-facing perspective with subtle 3D motion
float map(vec3 p) {
  float yaw = sin(uTime * 0.32) * 0.24 + uMouse.x * 0.42;
  float pitch = sin(uTime * 0.2) * 0.05 - uMouse.y * 0.22;
  p.xz *= rot(yaw);
  p.yz *= rot(pitch);

  // 1. Unified uppercase V — flat-topped, continuous crisp champagne-gold band
  float dV = min(
    sdSeg2D(p.xy, vec2(-0.78, 0.88), vec2(0.0, -0.88)),
    sdSeg2D(p.xy, vec2( 0.78, 0.88), vec2(0.0, -0.88))
  );
  float vShape = max(ribbonProfile(dV, p.z, 0.090, 0.056, 0.025), p.y - 0.86);

  // 2. Exact C1-continuous calligraphic uppercase S (zero waist overhang!)
  //    Shared exact horizontal tangent midpoint at (0.0, +0.16):
  //    sTop: ang = +66 deg (1.1519173 rad), half = 114 deg (1.9896753 rad)
  //    sBot: ang = -114 deg (-1.9896753 rad), half = 114 deg (1.9896753 rad)
  float dSTop = sdArc2D(p.xy, vec2(0.0,  0.49), 0.33,  1.1519173, 1.9896753);
  float dSBot = sdArc2D(p.xy, vec2(0.0, -0.17), 0.33, -1.9896753, 1.9896753);
  float dS = min(dSTop, dSBot);

  // Smooth over-and-under depth weave:
  //   Right lower S passes IN FRONT (+Z) of right V arm
  //   Left lower S tucks BEHIND (-Z) left V arm
  //   Upper S curves gracefully forward over the interior
  float clampedX = clamp(p.x * 7.6, -16.0, 16.0);
  float zSLower = 0.118 * (exp(clampedX) - 1.0) / (exp(clampedX) + 1.0); // safe tanh(p.x * 3.8)
  float zSUpper = 0.075 * cos(p.x * 2.0);
  float tUp = 1.0 / (1.0 + exp(-(p.y - 0.18) * 7.5));
  float zS = mix(zSLower, zSUpper, tUp);

  float sShape = ribbonProfile(dS, p.z - zS, 0.074, 0.052, 0.023);
  return min(vShape, sShape) * 0.90;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0022, -0.0022);
  return normalize(
    e.xyy * map(p + e.xyy) +
    e.yyx * map(p + e.yyx) +
    e.yxy * map(p + e.yxy) +
    e.xxx * map(p + e.xxx)
  );
}

// Soft ambient occlusion for crisp crossing shadows
float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 1; i <= 5; i++) {
    float h = 0.055 * float(i);
    float d = map(p + h * n);
    occ += (h - d) * sca;
    sca *= 0.65;
  }
  return clamp(1.0 - 1.85 * occ, 0.22, 1.0);
}

// Sumptuous warm studio softbox reflections (champagne satin face + bright chamfer rim)
vec3 studioEnv(vec3 r) {
  vec3 bg = vec3(0.05, 0.036, 0.018);
  float keyBox = pow(max(dot(r, normalize(vec3(0.16, 0.58, 0.80))), 0.0), 6.0);
  float topBox = pow(max(dot(r, normalize(vec3(-0.35, 0.88, 0.32))), 0.0), 10.0);
  float rimL = pow(max(dot(r, normalize(vec3(-0.92, 0.18, 0.30))), 0.0), 10.0);
  float rimR = pow(max(dot(r, normalize(vec3(0.88, -0.20, 0.42))), 0.0), 12.0);
  float horizon = exp(-abs(r.y) * 4.0);

  bg += vec3(0.99, 0.89, 0.69) * keyBox * 1.15;
  bg += vec3(0.96, 0.86, 0.64) * topBox * 0.95;
  bg += vec3(0.88, 0.72, 0.45) * rimL * 0.85;
  bg += vec3(0.96, 0.84, 0.60) * rimR * 0.85;
  bg += vec3(0.42, 0.29, 0.14) * horizon * 0.55;
  return bg;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec3 ro = vec3(0.0, 0.0, 4.35);
  vec3 rd = normalize(vec3(uv, -1.78));

  float t = 0.0;
  float hit = -1.0;
  for (int i = 0; i < 88; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    if (d < 0.0016) {
      hit = t;
      break;
    }
    if (t > 8.5) break;
    t += d * 0.8;
  }

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  if (hit > 0.0) {
    vec3 p = ro + rd * hit;
    vec3 n = calcNormal(p);
    vec3 v = -rd;
    vec3 refl = reflect(-v, n);
    float ndotv = clamp(dot(n, v), 0.0, 1.0);
    float ao = calcAO(p, n);

    vec3 f0 = vec3(0.93, 0.79, 0.54);
    vec3 fresnel = f0 + (1.0 - f0) * pow(1.0 - ndotv, 3.2);

    vec3 lKey = normalize(vec3(0.35 + uMouse.x * 0.35, 1.2, 1.6));
    float specSharp = pow(max(dot(n, normalize(lKey + v)), 0.0), 72.0);
    float diffWarm = max(dot(n, lKey), 0.0);

    vec3 env = studioEnv(refl);
    vec3 deepBronze = vec3(0.14, 0.095, 0.045);

    col = mix(deepBronze * (0.45 + 0.55 * diffWarm), env, 0.86) * fresnel;
    col += vec3(1.0, 0.94, 0.82) * specSharp * 0.85;
    col *= ao;
    alpha = 1.0;
  }

  gl_FragColor = vec4(col, alpha);
}
`;

function createShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function GoldSculptureCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMouse = gl.getUniformLocation(program, 'uMouse');

    const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };
    let rafId = 0;
    let inView = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const renderFrame = (now: number) => {
      const elapsed = reducedMotion ? 1.4 : (now - start) * 0.001;
      pointer.cx += (pointer.tx - pointer.cx) * 0.045;
      pointer.cy += (pointer.ty - pointer.cy) * 0.045;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, reducedMotion ? 0 : pointer.cx, reducedMotion ? 0 : pointer.cy);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (now: number) => {
      if (!inView || document.hidden || reducedMotion) return;
      renderFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView && !reducedMotion && !document.hidden) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(loop);
        }
      },
      { threshold: 0.02 },
    );

    const onVisibility = () => {
      if (!document.hidden && inView && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    renderFrame(performance.now());
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion]);

  if (fallback) {
    return <div className="hero-sculpture-fallback" aria-hidden="true" />;
  }

  return <canvas ref={canvasRef} className="hero-sculpture-canvas" aria-hidden="true" />;
}

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  switch (platform) {
    case 'github':
      return <Github size={16} />;
    case 'linkedin':
      return <Linkedin size={16} />;
    case 'email':
      return <Mail size={16} />;
  }
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [portraitLoaded, setPortraitLoaded] = useState(true);

  return (
    <section id="hero" className="hero-gold">
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="container hero-tri-grid">
        {/* LEFT: Oversized VEDANT SWAMI typography, identity, tagline, CTAs */}
        <div className="hero-left">
          <motion.div
            className="hero-eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE }}
          >
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span>{personalInfo.identityLine}</span>
          </motion.div>

          <h1 className="hero-name">
            <span className="hero-name-mask">
              <motion.span
                className="inline-block"
                initial={reducedMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.16, ease: MOTION_EASE }}
              >
                VEDANT
              </motion.span>
            </span>
            <span className="hero-name-mask">
              <motion.span
                className="inline-block gradient-text"
                initial={reducedMotion ? false : { y: '108%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.28, ease: MOTION_EASE }}
              >
                SWAMI
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-tagline"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: MOTION_EASE }}
          >
            {personalInfo.statement}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: MOTION_EASE }}
          >
            <MagneticButton>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                Explore Projects
                <ArrowDownRight size={15} />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollToSection('about')}
              >
                About Me
              </button>
            </MagneticButton>
          </motion.div>

          <motion.div
            className="hero-meta-row"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.68, ease: MOTION_EASE }}
          >
            <div className="hero-socials">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.platform === 'email' ? undefined : '_blank'}
                  rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
                  className="hero-social-btn"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>

            <a
              href={personalInfo.resumeUrl}
              download="Vedant_Swami_Resume.pdf"
              aria-label="Download Vedant Swami Resume PDF"
              className="hero-resume-link"
            >
              <Download size={13} />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        {/* CENTER: Floating abstract champagne-gold metallic 3D sculpture */}
        <div className="hero-center hero-sculpture-stage">
          <GoldSculptureCanvas reducedMotion={reducedMotion} />
        </div>

        {/* RIGHT: Elegant bronze-framed portrait composition */}
        <motion.div
          className="hero-right"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.36, ease: MOTION_EASE }}
        >
          <div className="hero-portrait-frame">
            <span className="frame-corner frame-tl" aria-hidden="true" />
            <span className="frame-corner frame-tr" aria-hidden="true" />
            <span className="frame-corner frame-bl" aria-hidden="true" />
            <span className="frame-corner frame-br" aria-hidden="true" />

            <div className="hero-portrait-inner">
              <div className="hero-portrait-glow" aria-hidden="true" />
              {portraitLoaded ? (
                <img
                  src={personalInfo.profileImage}
                  alt="Vedant Swami"
                  width={784}
                  height={748}
                  decoding="async"
                  className="hero-portrait-photo"
                  onError={() => setPortraitLoaded(false)}
                />
              ) : (
                <div className="hero-portrait-empty" aria-label="Portrait area" />
              )}
              <div className="hero-portrait-vignette" aria-hidden="true" />
            </div>

            <div className="hero-portrait-caption">
              <span>{personalInfo.role}</span>
              <span className="hero-portrait-loc">Pune, IN</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="hero-scroll-cue"
        aria-label="Scroll to About section"
        onClick={() => scrollToSection('about')}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <span className="hero-scroll-text">Scroll</span>
        <span className="hero-scroll-rail" aria-hidden="true">
          <span className="hero-scroll-drop" />
        </span>
      </motion.button>
    </section>
  );
}
