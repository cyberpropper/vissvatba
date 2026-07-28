import { useEffect, useRef, useState } from "react";

export function useAmbientAudio() {
  const [playing, setPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);

  function stop() {
    const context = contextRef.current;
    const gain = gainRef.current;
    if (context && gain) {
      gain.gain.cancelScheduledValues(context.currentTime);
      gain.gain.setTargetAtTime(0, context.currentTime, 0.18);
      window.setTimeout(() => {
        nodesRef.current.forEach((node) => {
          try { node.stop(); } catch { /* already stopped */ }
        });
        void context.close();
      }, 500);
    }
    contextRef.current = null;
    gainRef.current = null;
    nodesRef.current = [];
    setPlaying(false);
  }

  async function toggle() {
    if (playing) {
      stop();
      return;
    }

    const context = new AudioContext();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    gain.gain.value = 0;
    filter.type = "lowpass";
    filter.frequency.value = 560;
    gain.connect(filter).connect(context.destination);

    const frequencies = [130.81, 196, 261.63];
    const nodes = frequencies.map((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = index === 1 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 3 - 3;
      oscillator.connect(gain);
      oscillator.start();
      return oscillator;
    });
    gain.gain.linearRampToValueAtTime(0.025, context.currentTime + 1.4);
    contextRef.current = context;
    gainRef.current = gain;
    nodesRef.current = nodes;
    setPlaying(true);
  }

  useEffect(() => stop, []);

  return { playing, toggle };
}
