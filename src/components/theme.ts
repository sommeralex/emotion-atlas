'use client';

import { useEffect, useSyncExternalStore } from 'react';

import type { SceneTheme } from '@/model/scene';

/** Für den Canvas-Renderloop: CSS und Bild folgen demselben bereits aufgelösten Schema. */
export function resolvedSceneTheme(): SceneTheme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export type ThemePref = 'light' | 'dark' | 'auto';
const STORAGE_KEY = 'theme';
const listeners = new Set<() => void>();

function readPref(): ThemePref {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'auto';
  } catch {
    return 'auto';
  }
}

function apply(pref: ThemePref) {
  const dark = pref === 'dark' || (pref === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.themePref = pref;
}

export function setThemePref(pref: ThemePref) {
  try {
    if (pref === 'auto') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // Ohne Speicher gilt die Wahl nur bis zum Neuladen
  }
  apply(pref);
  listeners.forEach((fn) => fn());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = () => {
    if (readPref() === 'auto') apply('auto');
    onChange();
  };
  media.addEventListener('change', onSystemChange);
  return () => {
    listeners.delete(onChange);
    media.removeEventListener('change', onSystemChange);
  };
}

export function useThemePref() {
  useEffect(() => {
    apply(readPref());
  }, []);
  return useSyncExternalStore(subscribe, readPref, () => 'auto' as ThemePref);
}
