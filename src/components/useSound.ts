'use client';

// Platzhalter-Klang aus drei Tönen. Das eigentliche Klangmodell (jede Achse eine
// hörbare Wirkung) ist geplant, siehe PLAN.md.

import { useEffect, useRef, useState } from 'react';
import { lerp, type Model } from '@/model/model';

interface Voice {
  ctx: AudioContext;
  master: GainNode;
  filter: BiquadFilterNode;
  lfo: OscillatorNode;
  oscs: OscillatorNode[];
}

export function useSound(model: Model) {
  const [on, setOn] = useState(false);
  const voice = useRef<Voice | null>(null);

  const toggle = () => {
    if (on) {
      const v = voice.current;
      if (v) v.master.gain.setTargetAtTime(0, v.ctx.currentTime, 0.15);
      setOn(false);
      return;
    }
    if (!voice.current) {
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = 0;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      const trem = ctx.createGain();
      trem.gain.value = 0.75;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.25;
      lfo.connect(lfoGain);
      lfoGain.connect(trem.gain);
      const oscs = [0.5, 0.3, 0.22].map((level, i) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? 'sine' : 'triangle';
        const g = ctx.createGain();
        g.gain.value = level;
        o.connect(g);
        g.connect(filter);
        o.start();
        return o;
      });
      filter.connect(trem);
      trem.connect(master);
      master.connect(ctx.destination);
      lfo.start();
      voice.current = { ctx, master, filter, lfo, oscs };
    }
    void voice.current.ctx.resume();
    setOn(true);
  };

  useEffect(() => {
    const v = voice.current;
    if (!v || !on) return;
    const now = v.ctx.currentTime;
    const base = 98 * Math.pow(2, model.e * 0.75);
    const third = lerp(1.2, 1.25, (model.v + 1) / 2);
    const detune = model.h * 40;
    v.oscs[0].frequency.setTargetAtTime(base, now, 0.15);
    v.oscs[1].frequency.setTargetAtTime(base * 1.5, now, 0.15);
    v.oscs[1].detune.setTargetAtTime(detune, now, 0.15);
    v.oscs[2].frequency.setTargetAtTime(base * 2 * third, now, 0.15);
    v.oscs[2].detune.setTargetAtTime(-detune * 1.3, now, 0.15);
    v.filter.frequency.setTargetAtTime(350 + 2400 * ((model.a + 1) / 2) * (0.4 + 0.6 * model.e), now, 0.15);
    v.lfo.frequency.setTargetAtTime(model.pulseHz, now, 0.15);
    v.master.gain.setTargetAtTime(0.03 + 0.08 * model.e, now, 0.2);
  }, [model, on]);

  useEffect(
    () => () => {
      if (voice.current) void voice.current.ctx.close();
    },
    []
  );

  return { on, toggle };
}
