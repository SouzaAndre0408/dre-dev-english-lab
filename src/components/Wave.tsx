import { useEffect, useRef } from 'react';

/** desenha o volume real do microfone enquanto grava */
export function Wave({ stream }: { stream: MediaStream }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const g = el.getContext('2d')!;
    const audio = new AudioContext();
    const analyser = audio.createAnalyser();
    analyser.fftSize = 128;
    audio.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const css = getComputedStyle(document.documentElement);
    const gradient = g.createLinearGradient(0, 0, el.width, 0);
    gradient.addColorStop(0, css.getPropertyValue('--g1'));
    gradient.addColorStop(1, css.getPropertyValue('--accent'));
    let frame = 0;
    const draw = () => {
      analyser.getByteFrequencyData(data);
      g.clearRect(0, 0, el.width, el.height);
      g.fillStyle = gradient;
      const bars = 40;
      const step = el.width / bars;
      for (let i = 0; i < bars; i++) {
        const h = Math.max(3, (data[i] / 255) * el.height);
        g.fillRect(i * step, (el.height - h) / 2, step - 3, h);
      }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      void audio.close();
    };
  }, [stream]);
  return <canvas ref={canvas} width={600} height={64} className="h-16 w-full" role="img" aria-label="Volume do microfone" />;
}
