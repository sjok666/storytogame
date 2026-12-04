// Scene and character artwork. Each scene type / portrait type maps to a static illustration in
// /public/art. A tinted gradient sits underneath so a missing file never breaks the layout.

const SCENE_TINT: Record<string, string> = {
  hotel: "from-[#2a2216] via-[#141b24] to-[#0b0f14]",
  room: "from-[#1d2433] via-[#141b24] to-[#0b0f14]",
  street: "from-[#14262b] via-[#121a22] to-[#0b0f14]",
  office: "from-[#2b2115] via-[#161b22] to-[#0b0f14]",
  school: "from-[#1b2430] via-[#141b24] to-[#0b0f14]",
  apartment: "from-[#262033] via-[#141b24] to-[#0b0f14]",
  basement: "from-[#1d1a14] via-[#121519] to-[#0b0f14]",
  forest: "from-[#14241c] via-[#111a17] to-[#0b0f14]",
  depot: "from-[#2b2412] via-[#141b24] to-[#0b0f14]",
  store: "from-[#122a2a] via-[#121a22] to-[#0b0f14]",
  other: "from-[#22252f] via-[#141b24] to-[#0b0f14]",
};

const KNOWN_ART = new Set(Object.keys(SCENE_TINT));

/** Picks the most specific artwork for a scene: id keywords first (e.g. "depot"), then sceneType. */
export function sceneArtKey(scene: { id: string; sceneType?: string }): string {
  const id = scene.id.toLowerCase();
  for (const key of ["depot", "store"]) if (id.includes(key)) return key;
  const type = scene.sceneType ?? "other";
  return KNOWN_ART.has(type) ? type : "other";
}

export function SceneBackdrop({
  artKey,
  className = "",
  children,
}: {
  artKey: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const tint = SCENE_TINT[artKey] ?? SCENE_TINT.other;
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${tint} ${className}`}>
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
        style={{ backgroundImage: `url(/art/scene-${artKey}.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/5"
        aria-hidden="true"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

const PORTRAITS = new Set(["man", "woman", "elder", "child", "unknown"]);

export function Portrait({
  type,
  name,
  size = 48,
  className = "",
}: {
  type?: string;
  name: string;
  size?: number;
  className?: string;
}) {
  const key = type && PORTRAITS.has(type) ? type : "unknown";
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-ink-700 font-serif font-bold text-paper ring-1 ring-lamp/30 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {name.slice(0, 1)}
      <span
        className="absolute inset-0 bg-[length:140%] bg-[position:center_18%] bg-no-repeat"
        style={{ backgroundImage: `url(/art/portrait-${key}.webp)` }}
      />
    </span>
  );
}
