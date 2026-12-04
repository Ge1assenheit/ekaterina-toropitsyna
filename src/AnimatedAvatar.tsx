import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export type AnimatedAvatarProps = {
  /** A transparent 1254 × 1254 portrait aligned with the eye layers. */
  src: string;
  alt: string;
  className?: string;
};

const clamp = (value: number) => Math.max(-1, Math.min(1, value));
const asset = (name: string) => `./assets/avatar-rig/${name}.png`;

/** Moves the entire silhouette together, with local motion for breathing and eyes. */
export function AnimatedAvatar({ src, alt, className = '' }: AnimatedAvatarProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const torsoRef = useRef<HTMLImageElement>(null);
  const poseRef = useRef<HTMLDivElement>(null);
  const leftIrisRef = useRef<HTMLImageElement>(null);
  const rightIrisRef = useRef<HTMLImageElement>(null);
  const blinkRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, torso = torsoRef.current, pose = poseRef.current;
    const left = leftIrisRef.current, right = rightIrisRef.current, blink = blinkRef.current;
    if (!wrap || !torso || !pose || !left || !right || !blink) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(pointer: fine)');
    let breath: gsap.core.Tween | undefined;
    let blinkTimeline: gsap.core.Timeline | undefined;
    let frame = 0, previousTime = 0, lastPointerTime = 0;
    let idleTimer = 0, blinkTimer = 0, glanceTimer = 0, glanceResetTimer = 0;
    let headX = 0, headY = 0, gazeX = 0, gazeY = 0;
    let targetHeadX = 0, targetHeadY = 0, targetGazeX = 0, targetGazeY = 0;

    const clearTimers = () => {
      clearTimeout(idleTimer); clearTimeout(blinkTimer);
      clearTimeout(glanceTimer); clearTimeout(glanceResetTimer);
    };
    const resetPose = () => {
      headX = headY = gazeX = gazeY = 0;
      targetHeadX = targetHeadY = targetGazeX = targetGazeY = 0;
      pose.style.transform = left.style.transform = right.style.transform = '';
      gsap.set(torso, { clearProps: 'transform' });
      gsap.set(blink, { opacity: 0 });
    };
    const tick = (time: number) => {
      const delta = previousTime ? Math.min(time - previousTime, 50) : 16;
      previousTime = time;
      const headBlend = 1 - Math.exp(-delta / 210);
      const eyeBlend = 1 - Math.exp(-delta / 150); // 100–200 ms eye lag
      headX += (targetHeadX - headX) * headBlend;
      headY += (targetHeadY - headY) * headBlend;
      gazeX += (targetGazeX - gazeX) * eyeBlend;
      gazeY += (targetGazeY - gazeY) * eyeBlend;
      const scale = wrap.clientWidth / 1254;
      const headScale = wrap.clientWidth / 575;
      pose.style.transform = `translate(${(headX * 2.8 * headScale).toFixed(2)}px, ${(headY * 1.5 * headScale).toFixed(2)}px) rotate(${(headX * 1.05 + headY * 0.25).toFixed(3)}deg)`;
      // The original irises sit near the outer corners, so outward travel is shorter.
      const x = (gazeX < 0 ? gazeX * 12 : gazeX * 4) * scale;
      const y = (gazeY < 0 ? gazeY * 2 : gazeY * 7) * scale;
      const transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      left.style.transform = right.style.transform = transform;
      const remaining = Math.abs(targetHeadX - headX) + Math.abs(targetHeadY - headY)
        + Math.abs(targetGazeX - gazeX) + Math.abs(targetGazeY - gazeY);
      if (remaining > 0.003) frame = requestAnimationFrame(tick);
      else { frame = 0; previousTime = 0; }
    };
    const startFrame = () => {
      if (!frame && !reduced.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(() => {
        if (reduced.matches || document.hidden) return;
        blinkTimeline = gsap.timeline({ onComplete: scheduleBlink });
        blinkTimeline.to(blink, { opacity: 1, duration: 0.075, ease: 'power1.in' })
          .to(blink, { opacity: 1, duration: 0.055 })
          .to(blink, { opacity: 0, duration: 0.13, ease: 'power1.out' });
        if (Math.random() < 0.22) blinkTimeline
          .to(blink, { opacity: 1, duration: 0.075 }, '+=0.13')
          .to(blink, { opacity: 0, duration: 0.14 }, '+=0.045');
      }, 3000 + Math.random() * 4000);
    };
    const scheduleGlance = () => {
      clearTimeout(glanceTimer);
      glanceTimer = window.setTimeout(() => {
        if (reduced.matches || document.hidden || (lastPointerTime && performance.now() - lastPointerTime < 4000)) {
          scheduleGlance(); return;
        }
        targetGazeX = -0.65; targetGazeY = 0.2; startFrame();
        glanceResetTimer = window.setTimeout(() => {
          targetGazeX = targetGazeY = 0; startFrame(); scheduleGlance();
        }, 650 + Math.random() * 350);
      }, 8000 + Math.random() * 9000);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches || document.hidden) return;
      const rect = wrap.getBoundingClientRect();
      targetHeadX = targetGazeX = clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.75));
      targetHeadY = targetGazeY = clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.75));
      lastPointerTime = performance.now();
      clearTimeout(idleTimer); clearTimeout(glanceTimer); clearTimeout(glanceResetTimer);
      idleTimer = window.setTimeout(() => {
        targetHeadX = targetHeadY = targetGazeX = targetGazeY = 0;
        startFrame(); scheduleGlance();
      }, 1800);
      startFrame();
    };
    const onPointerLeave = () => {
      clearTimeout(idleTimer);
      targetHeadX = targetHeadY = targetGazeX = targetGazeY = 0;
      startFrame(); scheduleGlance();
    };
    const syncMotion = () => {
      breath?.kill(); blinkTimeline?.kill(); clearTimers();
      if (frame) cancelAnimationFrame(frame);
      frame = 0; previousTime = 0;
      if (reduced.matches || document.hidden) { resetPose(); return; }
      gsap.set(blink, { opacity: 0 });
      breath = gsap.to(torso, { y: -3.1, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      scheduleBlink(); scheduleGlance();
    };

    syncMotion();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', syncMotion);
    reduced.addEventListener('change', syncMotion);
    fine.addEventListener('change', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', syncMotion);
      reduced.removeEventListener('change', syncMotion);
      fine.removeEventListener('change', onPointerLeave);
      clearTimers(); if (frame) cancelAnimationFrame(frame);
      breath?.kill(); blinkTimeline?.kill(); resetPose();
    };
  }, []);

  return <div className={`avatar-wrap animated-avatar ${className}`.trim()} role="img" aria-label={alt} ref={wrapRef}>
    <div className="avatar-pose" ref={poseRef} aria-hidden="true">
      <img className="avatar-portrait" src={src} alt="" fetchPriority="high" draggable={false} />
      <img ref={torsoRef} className="avatar-torso" src={src} alt="" draggable={false} />
      <img className="avatar-eye-underpaint" src={asset('underpaint')} alt="" draggable={false} />
      <img className="avatar-iris" ref={leftIrisRef} src={asset('iris-left')} alt="" draggable={false} />
      <img className="avatar-iris" ref={rightIrisRef} src={asset('iris-right')} alt="" draggable={false} />
      <img className="avatar-blink" ref={blinkRef} src={asset('blink')} alt="" draggable={false} />
    </div>
  </div>;
}
