export function getGradientFromString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Anime-style gradient palettes — dark, saturated, cinematic
  const palettes = [
    ["from-blue-500/50",    "to-blue-950/60"],      // cobalt
    ["from-violet-600/50",  "to-indigo-950/60"],    // twilight
    ["from-blue-600/50",    "to-violet-950/60"],    // sapphire
    ["from-red-600/50",     "to-rose-950/60"],      // crimson
    ["from-indigo-500/50",  "to-slate-900/60"],     // midnight
    ["from-cyan-500/40",    "to-sky-950/60"],       // neon aqua
    ["from-purple-600/50",  "to-violet-950/60"],    // deep violet
    ["from-sky-500/40",     "to-indigo-900/60"],    // moonlight
    ["from-orange-600/50",  "to-red-950/60"],       // ember
    ["from-teal-500/40",    "to-cyan-950/60"],      // jade
  ];

  const index = Math.abs(hash) % palettes.length;
  return `${palettes[index][0]} ${palettes[index][1]}`;
}
