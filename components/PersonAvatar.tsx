type Hair = "short" | "curly" | "long" | "bob" | "beanie";

interface Look {
  gender: "male" | "female" | "neutral";
  hair: Hair;
  skin: string;
  hairColor: string;
  top: string;
  background: string;
}

/**
 * The avatar look for each built-in person, keyed by lower-case name. Gender picks the hairstyle.
 * Skin, hair and clothing colours are here too, so they are easy to change.
 */
const LOOKS: Record<string, Look> = {
  kadioko: { gender: "neutral", hair: "beanie", skin: "#b07a4f", hairColor: "#134e4a", top: "#0f766e", background: "#ccfbf1" },
  aj: { gender: "male", hair: "short", skin: "#a86f47", hairColor: "#1f1a17", top: "#4338ca", background: "#e0e7ff" },
  joshua: { gender: "male", hair: "curly", skin: "#8d5a3b", hairColor: "#2a1d15", top: "#b45309", background: "#fef3c7" },
  grace: { gender: "female", hair: "long", skin: "#c08559", hairColor: "#4a2c1a", top: "#be185d", background: "#fce7f3" },
  jennifer: { gender: "female", hair: "bob", skin: "#d9a07a", hairColor: "#7c3f1d", top: "#7c3aed", background: "#ede9fe" },
};

interface PersonAvatarProps {
  name: string;
  className?: string;
}

/** A friendly illustrated avatar for a person. People added by hand have no look yet, so they keep their initials. */
export default function PersonAvatar({ name, className = "h-10 w-10" }: PersonAvatarProps) {
  const look = LOOKS[name.trim().toLocaleLowerCase()];

  if (!look) {
    return (
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 ${className}`}
      >
        {name.trim().slice(0, 2).toLocaleUpperCase()}
      </span>
    );
  }

  const { skin, hairColor, top, background } = look;

  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={`${name} avatar`} className={`shrink-0 ${className}`}>
      <circle cx="60" cy="60" r="60" fill={background} />

      {look.hair === "long" && (
        <path d="M32 46 C28 24 42 14 60 14 C78 14 92 24 88 46 L92 96 C78 102 42 102 28 96 Z" fill={hairColor} />
      )}
      {look.hair === "bob" && (
        <path d="M32 52 C28 24 42 14 60 14 C78 14 92 24 88 52 L90 74 C84 70 80 64 78 56 L42 56 C40 64 36 70 30 74 Z" fill={hairColor} />
      )}

      <path d="M16 120 C16 92 34 82 60 82 C86 82 104 92 104 120 Z" fill={top} />
      <rect x="51" y="70" width="18" height="18" rx="8" fill={skin} />
      <circle cx="37" cy="54" r="5.5" fill={skin} />
      <circle cx="83" cy="54" r="5.5" fill={skin} />
      <ellipse cx="60" cy="52" rx="23" ry="26" fill={skin} />

      {look.hair === "short" && (
        <path d="M36 46 C34 28 44 20 60 20 C76 20 86 28 84 46 C80 38 74 34 60 34 C48 34 40 38 36 46 Z" fill={hairColor} />
      )}
      {look.hair === "curly" && (
        <g fill={hairColor}>
          <ellipse cx="60" cy="34" rx="27" ry="15" />
          <circle cx="36" cy="40" r="8" />
          <circle cx="46" cy="26" r="9" />
          <circle cx="60" cy="22" r="9" />
          <circle cx="74" cy="26" r="9" />
          <circle cx="84" cy="40" r="8" />
        </g>
      )}
      {look.hair === "long" && (
        <path d="M36 44 C38 30 48 26 60 30 C72 26 82 30 84 44 C76 38 68 36 60 40 C52 36 44 38 36 44 Z" fill={hairColor} />
      )}
      {look.hair === "bob" && (
        <path d="M34 48 C36 30 50 24 62 28 C74 24 84 32 86 48 C76 40 66 38 56 42 C48 40 40 42 34 48 Z" fill={hairColor} />
      )}
      {look.hair === "beanie" && (
        <g>
          <path d="M33 44 C33 24 45 14 60 14 C75 14 87 24 87 44 Z" fill={hairColor} />
          <rect x="31" y="38" width="58" height="9" rx="4.5" fill={hairColor} />
          <circle cx="60" cy="12" r="6" fill="#ffffff" />
        </g>
      )}

      <circle cx="51" cy="54" r="2.6" fill="#1f2937" />
      <circle cx="69" cy="54" r="2.6" fill="#1f2937" />
      <path d="M52 64 Q60 70 68 64" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="44" cy="62" r="4" fill="#f472b6" opacity="0.35" />
      <circle cx="76" cy="62" r="4" fill="#f472b6" opacity="0.35" />
    </svg>
  );
}
