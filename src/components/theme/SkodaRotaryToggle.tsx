"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

/**
 * Skoda headlamp-inspired 3-position rotary switch:
 * Press cycle: Dark (Moon, -42deg) -> Light (Sun, 0deg) -> Auto (AUTO, +42deg) -> Dark
 */
export function SkodaRotaryToggle() {
  const { preference, resolvedTheme, cycleTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  const angle =
    preference === "dark" ? -42 : preference === "light" ? 0 : 42;

  const activeColor = isLight ? "#0073e6" : "#e1251b";

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={`Appearance mode: ${preference}${
        preference === "auto" ? ` (currently ${resolvedTheme})` : ""
      }. Click to rotate switch.`}
      title={`Mode: ${preference.toUpperCase()}`}
      className="group relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-0 bg-transparent p-0 cursor-pointer select-none"
    >
      {/* Outer Recessed Skoda Bezel */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full transition-colors duration-300"
        style={{
          background: isLight
            ? "radial-gradient(circle at 35% 30%, #dfe3ea 0%, #c6ccd6 72%, #b0b7c4 100%)"
            : "radial-gradient(circle at 35% 30%, #2b303a 0%, #191c22 72%, #111317 100%)",
          boxShadow: isLight
            ? "inset 0 2px 4px rgba(255,255,255,0.7), inset 0 -3px 6px rgba(17,20,26,0.22), 0 4px 12px rgba(17,20,26,0.16)"
            : "inset 0 1px 2px rgba(255,255,255,0.12), inset 0 -3px 6px rgba(0,0,0,0.65), 0 6px 16px rgba(0,0,0,0.5)",
          border: isLight
            ? "1px solid rgba(17,20,26,0.18)"
            : "1px solid rgba(255,255,255,0.12)",
        }}
      />

      {/* Bezel Perimeter Markings: Moon (-42deg), Sun (0deg), AUTO (+42deg) */}
      <svg
        viewBox="0 0 74 74"
        className="pointer-events-none relative z-10 h-[74px] w-[74px]"
        aria-hidden="true"
      >
        {/* Moon Icon at -42 deg (top-left) */}
        <g transform="translate(15.2, 12.6)">
          <path
            d="M 5.8 1.4 A 4.4 4.4 0 1 0 9.8 6.8 A 3.4 3.4 0 1 1 5.8 1.4 Z"
            fill={
              preference === "dark"
                ? activeColor
                : isLight
                  ? "rgba(17,20,26,0.45)"
                  : "rgba(241,239,233,0.45)"
            }
          />
        </g>

        {/* Sun Icon at 0 deg (top-center) */}
        <g transform="translate(37, 10)">
          <circle
            cx="0"
            cy="0"
            r="2.3"
            fill={
              preference === "light"
                ? activeColor
                : isLight
                  ? "rgba(17,20,26,0.48)"
                  : "rgba(241,239,233,0.48)"
            }
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-3.7"
              x2="0"
              y2="-5.1"
              stroke={
                preference === "light"
                  ? activeColor
                  : isLight
                    ? "rgba(17,20,26,0.48)"
                    : "rgba(241,239,233,0.48)"
              }
              strokeWidth="1.1"
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>

        {/* AUTO Label at +42 deg (top-right) */}
        <text
          x="57.5"
          y="21.5"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="700"
          letterSpacing="0.4"
          className="font-mono-tech"
          fill={
            preference === "auto"
              ? activeColor
              : isLight
                ? "rgba(17,20,26,0.48)"
                : "rgba(241,239,233,0.48)"
          }
        >
          AUTO
        </text>
      </svg>

      {/* Inner Circular Well */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute h-[42px] w-[42px] rounded-full"
        style={{
          background: isLight ? "#ced4de" : "#121419",
          boxShadow: isLight
            ? "inset 0 2px 5px rgba(17,20,26,0.22)"
            : "inset 0 2px 6px rgba(0,0,0,0.8)",
        }}
      />

      {/* Rotating Sculpted Bar Grip (Skoda Headlamp Rotor) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute z-20 flex flex-col items-center justify-between py-1.5 rounded-full transition-transform duration-400 ease-[cubic-bezier(0.34,1.38,0.64,1)]"
        style={{
          width: "16px",
          height: "38px",
          transform: `rotate(${angle}deg)`,
          background: isLight
            ? "linear-gradient(145deg, #f7f8fa 0%, #d4dae3 100%)"
            : "linear-gradient(145deg, #2d323d 0%, #16191f 100%)",
          border: isLight
            ? "1px solid rgba(17,20,26,0.24)"
            : "1px solid rgba(255,255,255,0.16)",
          boxShadow: isLight
            ? "0 3px 7px rgba(17,20,26,0.24)"
            : "0 4px 10px rgba(0,0,0,0.65)",
        }}
      >
        {/* Illuminated Pointer Bar */}
        <span
          className="h-2.5 w-1 rounded-full transition-colors duration-300"
          style={{
            backgroundColor: activeColor,
            boxShadow: `0 0 6px ${activeColor}`,
          }}
        />
        {/* Subtle Knurled Grip End */}
        <span
          className="h-1.5 w-1.5 rounded-full opacity-40"
          style={{
            backgroundColor: isLight ? "#11141a" : "#f1efe9",
          }}
        />
      </span>
    </button>
  );
}
