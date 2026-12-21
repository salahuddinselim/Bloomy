"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { getMusicPreference, setMusicMuted, setMusicVolume } from "./music";

/**
 * Mute + volume control for the reveal music. The choice persists in
 * localStorage; the control only appears once music has actually started, so
 * it never sits over the invitation screen.
 */
export function MusicToggle({ visible }: { visible: boolean }) {
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.6);

  useEffect(() => {
    const pref = getMusicPreference();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading persisted preferences after mount avoids a hydration mismatch
    setMuted(pref.muted);
    setVolume(pref.volume);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed right-4 top-4 z-40 flex items-center gap-2 rounded-full border border-charcoal/10 bg-paper/85 px-3 py-2 shadow-sm backdrop-blur">
      <button
        type="button"
        aria-pressed={muted}
        aria-label={muted ? "Unmute music" : "Mute music"}
        onClick={() => {
          const next = !muted;
          setMuted(next);
          setMusicMuted(next);
        }}
        className="flex h-6 w-6 items-center justify-center rounded-full text-charcoal-soft transition hover:text-burgundy"
      >
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <label htmlFor="music-volume" className="sr-only">
        Music volume
      </label>
      <input
        id="music-volume"
        type="range"
        min={0}
        max={1}
        step={0.1}
        value={volume}
        onChange={(e) => {
          const next = Number(e.target.value);
          setVolume(next);
          setMusicVolume(next);
        }}
        className="h-1 w-16 cursor-pointer accent-burgundy"
      />
    </div>
  );
}
