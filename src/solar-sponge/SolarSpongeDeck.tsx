import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { appear, draw, loopWave, rise } from "../deck/animation";
import { getSlideTimings } from "../deck/timeline";
import type { SolarSpongeSlide } from "./solar-slides";

export type SolarSpongeDeckProps = {
  readonly slides: readonly SolarSpongeSlide[];
};

const c = {
  ink: "#101820",
  grid: "#233342",
  paper: "#fbf7ec",
  yellow: "#f7c948",
  orange: "#f28c38",
  green: "#1f9d69",
  teal: "#0e7c86",
  blue: "#2d6cdf",
  red: "#d64545",
  white: "#fffdf7",
  coal: "#0c1116",
} as const;

const softShadow = "0 28px 90px rgba(16,24,32,0.16)";
const deckBg = `linear-gradient(135deg, ${c.paper} 0%, #f3ecd9 42%, #e7f2ed 100%)`;

type SceneProps = {
  readonly slide: SolarSpongeSlide;
  readonly index: number;
  readonly totalSlides: number;
  readonly visual: ReactNode;
};

const Scene = ({ slide, index, totalSlides, visual }: SceneProps) => {
  const frame = useCurrentFrame();
  const titleSize =
    slide.visualKind === "hero" || slide.visualKind === "close"
      ? 72
      : slide.visualKind === "starter-kit"
        ? 58
        : 62;

  return (
    <AbsoluteFill
      style={{
        background: deckBg,
        color: c.ink,
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(16,24,32,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(16,24,32,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 34,
          background: `linear-gradient(180deg, ${c.yellow}, ${c.green})`,
        }}
      />
      <main
        style={{
          position: "absolute",
          inset: "74px 86px 70px 116px",
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          columnGap: 58,
          alignItems: "center",
        }}
      >
        <section>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              color: c.teal,
              fontSize: 22,
              fontWeight: 900,
              marginBottom: 26,
              opacity: appear(frame, 0),
              transform: `translateY(${rise(frame, 0, 16)}px)`,
            }}
          >
            <span style={{ width: 38, height: 10, borderRadius: 5, background: c.yellow }} />
            {slide.kicker}
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: titleSize,
              lineHeight: 0.98,
              maxWidth: 820,
              opacity: appear(frame, 8),
              transform: `translateY(${rise(frame, 8, 38)}px)`,
            }}
          >
            {slide.title}
          </h1>
          <p
            style={{
              margin: "30px 0 0",
              maxWidth: 780,
              fontSize: 30,
              fontWeight: 620,
              lineHeight: 1.28,
              opacity: appear(frame, 22),
              transform: `translateY(${rise(frame, 22, 28)}px)`,
            }}
          >
            {slide.body}
          </p>
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 36,
              opacity: appear(frame, 34),
              transform: `translateY(${rise(frame, 34, 22)}px)`,
            }}
          >
            {slide.metrics.map((metric) => (
              <div
                key={metric.value}
                style={{
                  minWidth: 198,
                  borderRadius: 10,
                  border: "2px solid rgba(16,24,32,0.18)",
                  background: "rgba(255,253,247,0.86)",
                  padding: "18px 20px",
                  boxShadow: "0 20px 60px rgba(16,24,32,0.12)",
                }}
              >
                <div style={{ color: c.teal, fontSize: 42, fontWeight: 950, lineHeight: 1 }}>
                  {metric.value}
                </div>
                <div style={{ color: c.ink, fontSize: 18, fontWeight: 750, lineHeight: 1.15, marginTop: 8, maxWidth: 210 }}>
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section style={{ minHeight: 780, position: "relative" }}>{visual}</section>
      </main>
      <footer
        style={{
          position: "absolute",
          left: 116,
          right: 86,
          bottom: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "rgba(16,24,32,0.62)",
          fontSize: 17,
          fontWeight: 750,
        }}
      >
        <span>Solar Sponge / Battery Builder</span>
        <span>{String(index + 1).padStart(2, "0")} / {totalSlides}</span>
      </footer>
    </AbsoluteFill>
  );
};

const Panel = ({ children, title }: { readonly children: ReactNode; readonly title?: string }) => (
  <div
    style={{
      position: "absolute",
      inset: "42px 24px 42px",
      borderRadius: 12,
      background: c.white,
      border: "4px solid rgba(16,24,32,0.14)",
      boxShadow: softShadow,
      overflow: "hidden",
    }}
  >
    {title ? <div style={{ position: "absolute", left: 42, top: 30, color: c.grid, fontSize: 24, fontWeight: 900 }}>{title}</div> : null}
    {children}
  </div>
);

const Home = ({ x, y, delay }: { readonly x: number; readonly y: number; readonly delay: number }) => {
  const frame = useCurrentFrame();
  const active = appear(frame, delay);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 124, height: 98, opacity: active, transform: `translateY(${(1 - active) * 30}px)` }}>
      <div style={{ position: "absolute", left: 8, top: 36, width: 108, height: 58, borderRadius: 8, background: c.white, border: `3px solid ${c.ink}` }} />
      <div style={{ position: "absolute", left: 4, top: 10, width: 116, height: 66, background: c.yellow, clipPath: "polygon(50% 0, 100% 46%, 100% 58%, 0 58%, 0 46%)" }} />
      <div style={{ position: "absolute", left: 26, top: 48, width: 72, height: 18, borderRadius: 5, background: c.blue, boxShadow: `0 0 ${26 + active * 24}px rgba(45,108,223,0.58)` }} />
    </div>
  );
};

const HeroVisual = () => {
  const frame = useCurrentFrame();
  const pulse = draw(frame, 24, 80);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", right: 80, top: 44, width: 190, height: 190, borderRadius: "50%", background: c.yellow, boxShadow: "0 0 100px rgba(247,201,72,0.68)" }} />
      <Panel>
        {[0, 1, 2, 3, 4, 5].map((home) => (
          <Home key={home} x={78 + (home % 3) * 220} y={258 + Math.floor(home / 3) * 148} delay={28 + home * 7} />
        ))}
        <div style={{ position: "absolute", left: 360, top: 160, width: 250, height: 250, borderRadius: "50%", background: `conic-gradient(${c.green} ${pulse * 360}deg, rgba(16,24,32,0.1) 0deg)`, display: "grid", placeItems: "center", color: c.white, fontSize: 34, fontWeight: 950, boxShadow: "0 26px 90px rgba(31,157,105,0.28)" }}>
          Autopilot
        </div>
      </Panel>
    </div>
  );
};

const ProblemVisual = () => {
  const frame = useCurrentFrame();
  const progress = draw(frame, 20, 90);
  const points = [260, 224, 160, 120, 138, 210, 358, 474, 412, 320];
  return (
    <Panel title="household net load across a sunny day">
      <div style={{ position: "absolute", left: 84, top: 120, right: 76, bottom: 110 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, height: 3, background: "rgba(16,24,32,0.22)" }} />
        <div style={{ position: "absolute", left: 188, top: 252, width: 170, height: 118, background: "rgba(31,157,105,0.16)", borderTop: `4px solid ${c.green}` }} />
        <div style={{ position: "absolute", left: 494, top: 76, width: 160, height: 176, background: "rgba(214,69,69,0.13)", borderBottom: `4px solid ${c.red}` }} />
        {points.map((point, index) => (
          <div key={index} style={{ position: "absolute", left: index * 70, top: point, width: 20, height: 20, borderRadius: "50%", background: index / (points.length - 1) <= progress ? c.ink : "transparent" }} />
        ))}
        {points.slice(0, -1).map((point, index) => {
          const nextPoint = points[index + 1] ?? point;
          const length = Math.sqrt(70 * 70 + (nextPoint - point) * (nextPoint - point));
          const angle = (Math.atan2(nextPoint - point, 70) * 180) / Math.PI;
          return (
            <div key={index} style={{ position: "absolute", left: index * 70 + 10, top: point + 9, width: length, height: 7, borderRadius: 4, background: (index + 1) / (points.length - 1) <= progress ? c.ink : "transparent", transform: `rotate(${angle}deg)`, transformOrigin: "left center" }} />
          );
        })}
        <Tag left={202} top={294} color={c.green} text="surplus" />
        <Tag left={506} top={44} color={c.red} text="evening peak" />
      </div>
    </Panel>
  );
};

const Tag = ({ left, top, color, text }: { readonly left: number; readonly top: number; readonly color: string; readonly text: string }) => (
  <div style={{ position: "absolute", left, top, borderRadius: 8, background: color, color: c.white, padding: "12px 16px", fontSize: 19, fontWeight: 900 }}>{text}</div>
);

const ReverseDrVisual = () => {
  const frame = useCurrentFrame();
  const fill = draw(frame, 26, 78);
  return (
    <div style={{ position: "absolute", inset: "50px 20px" }}>
      {[
        ["Traditional DR", "use less at peaks", c.red, "PEAK"],
        ["Solar Sponge", "use/store more at surplus", c.green, "SURPLUS"],
      ].map(([heading, copy, color, label], index) => (
        <div key={heading} style={{ position: "absolute", left: index * 402, top: 60, width: 366, height: 560, borderRadius: 12, background: c.white, border: `4px solid ${color}`, boxShadow: softShadow, opacity: appear(frame, 18 + index * 16), transform: `translateY(${rise(frame, 18 + index * 16, 28)}px)` }}>
          <div style={{ padding: "34px 34px 0", color, fontSize: 34, fontWeight: 950 }}>{heading}</div>
          <div style={{ padding: "12px 34px", fontSize: 24, fontWeight: 760, lineHeight: 1.16 }}>{copy}</div>
          <div style={{ position: "absolute", left: 44, right: 44, bottom: 88, height: 240, borderRadius: 12, border: "2px solid rgba(16,24,32,0.16)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: `${index === 0 ? 76 - fill * 36 : 18 + fill * 62}%`, background: color }} />
          </div>
          <div style={{ position: "absolute", left: 44, bottom: 48, color, fontSize: 22, fontWeight: 950 }}>{label}</div>
        </div>
      ))}
    </div>
  );
};

const AutopilotVisual = () => {
  const frame = useCurrentFrame();
  const items = ["EV charged by 7am", "hot water ready", "comfort limits", "pool filtered", "battery reserve", "tariff rules"];
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 260, top: 246, width: 270, height: 270, borderRadius: "50%", background: c.ink, color: c.white, display: "grid", placeItems: "center", textAlign: "center", fontSize: 34, fontWeight: 950, boxShadow: softShadow }}>AI<br />Autopilot</div>
      {items.map((item, index) => {
        const angle = (index / items.length) * Math.PI * 2 - Math.PI / 2;
        const x = 348 + Math.cos(angle) * 314;
        const y = 326 + Math.sin(angle) * 238;
        return <Node key={item} x={x - 118} y={y - 36} text={item} delay={20 + index * 6} color={index % 2 === 0 ? c.teal : c.yellow} />;
      })}
    </div>
  );
};

const Node = ({ x, y, text, delay, color }: { readonly x: number; readonly y: number; readonly text: string; readonly delay: number; readonly color: string }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 236, minHeight: 72, borderRadius: 10, background: c.white, border: `3px solid ${color}`, display: "grid", placeItems: "center", textAlign: "center", padding: "10px 14px", fontSize: 20, fontWeight: 850, opacity: appear(frame, delay), transform: `translateY(${rise(frame, delay, 20)}px)` }}>
      {text}
    </div>
  );
};

const ControlLadderVisual = () => {
  const frame = useCurrentFrame();
  const rows = [
    ["user-installed", "AU smart plugs", "selected plug-in loads", c.green],
    ["API-connected", "EV, battery, inverter", "supported partner devices", c.teal],
    ["installer-installed", "CT, DIN, hot water", "bigger household loads", c.blue],
    ["partner-integrated", "VPP / DNSP / CSIP-AUS", "grid-grade orchestration", c.ink],
  ] as const;
  return (
    <div style={{ position: "absolute", inset: "54px 18px" }}>
      {rows.map(([tier, device, scope, color], index) => (
        <div key={tier} style={{ position: "absolute", left: 50 + index * 42, top: 56 + index * 122, width: 690 - index * 70, height: 96, borderRadius: 12, background: c.white, border: `4px solid ${color}`, boxShadow: "0 22px 70px rgba(16,24,32,0.12)", opacity: appear(frame, 18 + index * 11), transform: `translateX(${rise(frame, 18 + index * 11, 34)}px)` }}>
          <div style={{ position: "absolute", left: 28, top: 18, fontSize: 20, fontWeight: 950, color: c.teal }}>{tier}</div>
          <div style={{ position: "absolute", left: 28, bottom: 16, fontSize: 30, fontWeight: 950 }}>{device}</div>
          <div style={{ position: "absolute", right: 28, top: 32, width: 220, fontSize: 19, fontWeight: 760, lineHeight: 1.14 }}>{scope}</div>
        </div>
      ))}
    </div>
  );
};

const starterKitAssets = [
  {
    label: "Tapo P110M",
    role: "plug telemetry",
    src: "solar-sponge/starter-kit/tp-link-tapo-p110m-au.png",
  },
  {
    label: "Major Tech MTS10",
    role: "AU smart plug",
    src: "solar-sponge/starter-kit/major-tech-mts10.jpg",
  },
  {
    label: "Sensibo Air",
    role: "HVAC IR proxy",
    src: "solar-sponge/starter-kit/sensibo-air.jpg",
  },
  {
    label: "Home Assistant Green",
    role: "demo hub",
    src: "solar-sponge/starter-kit/home-assistant-green.jpg",
  },
  {
    label: "Connect ZBT-2",
    role: "radio add-on",
    src: "solar-sponge/starter-kit/home-assistant-connect-zbt-2.jpg",
  },
] as const;

const roadmapAssets = [
  {
    label: "Wattwatchers Auditor 6M",
    role: "electrician-installed CT telemetry",
    src: "solar-sponge/starter-kit/wattwatchers-auditor-6m.png",
  },
  {
    label: "Ocular IQ Home Solar",
    role: "installer/API EV charging path",
    src: "solar-sponge/starter-kit/ocular-iq-home-solar.jpg",
  },
] as const;

const ProductCard = ({
  label,
  role,
  src,
  x,
  y,
  width,
  height,
  delay,
  accent,
}: {
  readonly label: string;
  readonly role: string;
  readonly src: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly delay: number;
  readonly accent: string;
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        borderRadius: 12,
        background: c.white,
        border: `3px solid ${accent}`,
        boxShadow: "0 18px 52px rgba(16,24,32,0.12)",
        overflow: "hidden",
        opacity: appear(frame, delay),
        transform: `translateY(${rise(frame, delay, 22)}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 12,
          bottom: 56,
          display: "grid",
          placeItems: "center",
        }}
      >
        <Img
          src={staticFile(src)}
          alt={label}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
            filter: "drop-shadow(0 10px 18px rgba(16,24,32,0.14))",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 12,
          borderRadius: 8,
          background: "rgba(255,253,247,0.9)",
          padding: "6px 8px",
          boxShadow: "0 8px 20px rgba(16,24,32,0.08)",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 950, lineHeight: 1.05 }}>
          {label}
        </div>
        <div
          style={{
            color: "rgba(16,24,32,0.68)",
            fontSize: 14,
            fontWeight: 820,
            lineHeight: 1.12,
            marginTop: 4,
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
};

const GroupLabel = ({
  x,
  y,
  text,
  color,
}: {
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly color: string;
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      borderRadius: 999,
      background: color,
      color: c.white,
      padding: "10px 18px",
      fontSize: 18,
      fontWeight: 950,
      letterSpacing: 0,
      boxShadow: "0 14px 34px rgba(16,24,32,0.14)",
    }}
  >
    {text}
  </div>
);

const StarterKitVisual = () => {
  return (
    <Panel>
      <GroupLabel x={44} y={28} text="User-installable / demo kit" color={c.green} />
      {starterKitAssets.map((asset, index) => {
        const positions = [
          [44, 86],
          [280, 86],
          [516, 86],
          [162, 264],
          [398, 264],
        ] as const;
        const [x, y] = positions[index] ?? positions[0];
        return (
          <ProductCard
            key={asset.label}
            {...asset}
            x={x}
            y={y}
            width={194}
            height={152}
            delay={16 + index * 6}
            accent={index % 2 === 0 ? c.green : c.teal}
          />
        );
      })}

      <GroupLabel x={44} y={428} text="Installer/API roadmap" color={c.blue} />
      {roadmapAssets.map((asset, index) => (
        <ProductCard
          key={asset.label}
          {...asset}
          x={44 + index * 356}
          y={480}
          width={318}
          height={106}
          delay={54 + index * 8}
          accent={c.blue}
        />
      ))}

      <div
        style={{
          position: "absolute",
          left: 34,
          right: 34,
          bottom: 18,
          borderRadius: 10,
          background: c.coal,
          color: c.white,
          padding: "13px 18px",
          fontSize: 16,
          fontWeight: 820,
          lineHeight: 1.16,
        }}
      >
        Smart plugs are only for safe plug-in loads. EV charging, hot water,
        switchboards, pool pumps, fixed HVAC, batteries/inverters, and hardwired
        loads use certified API, electrician, or partner-installed paths.
      </div>
    </Panel>
  );
};

const FlywheelVisual = () => {
  const frame = useCurrentFrame();
  const sweep = draw(frame, 26, 100);
  const nodes = ["flexible load", "verified event", "Storage Balance", "home upgrade", "more flexibility"];
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 172, top: 122, width: 490, height: 490, borderRadius: "50%", background: `conic-gradient(${c.green} ${sweep * 360}deg, rgba(16,24,32,0.08) 0deg)`, maskImage: "radial-gradient(circle, transparent 0 150px, black 151px)", WebkitMaskImage: "radial-gradient(circle, transparent 0 150px, black 151px)" }} />
      {nodes.map((node, index) => {
        const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = 417 + Math.cos(angle) * 250;
        const y = 367 + Math.sin(angle) * 250;
        return <Node key={node} x={x - 104} y={y - 42} text={node} delay={34 + index * 8} color={index === 2 ? c.yellow : c.green} />;
      })}
      <div style={{ position: "absolute", left: 326, top: 322, color: c.ink, fontSize: 34, fontWeight: 950, textAlign: "center" }}>Battery<br />Builder</div>
    </div>
  );
};

const BeachheadVisual = () => {
  const frame = useCurrentFrame();
  const regions = [
    ["NSW", "launch", 150, 130, c.green],
    ["SA", "proof", 342, 342, c.teal],
    ["WA", "program", 60, 440, c.blue],
  ] as const;
  return (
    <div style={{ position: "absolute", inset: "44px 22px" }}>
      <div style={{ position: "absolute", left: 88, top: 48, width: 620, height: 600, borderRadius: "48% 52% 46% 54%", background: "rgba(16,24,32,0.08)", border: "4px solid rgba(16,24,32,0.18)" }} />
      {regions.map(([name, label, x, y, color], index) => (
        <div key={name} style={{ position: "absolute", left: x, top: y, width: name === "NSW" ? 250 : 190, height: name === "NSW" ? 150 : 118, borderRadius: 12, background: color, color: c.white, boxShadow: softShadow, opacity: appear(frame, 20 + index * 14), transform: `scale(${0.88 + appear(frame, 20 + index * 14) * 0.12})` }}>
          <div style={{ position: "absolute", left: 24, top: 20, fontSize: 48, fontWeight: 950 }}>{name}</div>
          <div style={{ position: "absolute", left: 24, bottom: 22, fontSize: 24, fontWeight: 850 }}>{label}</div>
        </div>
      ))}
      <div style={{ position: "absolute", right: 28, top: 122, width: 250, color: c.ink, fontSize: 28, fontWeight: 950, lineHeight: 1.08 }}>Start where rooftop solar pressure and partner pathways overlap.</div>
    </div>
  );
};

const WhyNowVisual = () => {
  const frame = useCurrentFrame();
  const bands = ["smart meters", "dynamic tariffs", "device APIs", "VPP batteries", "EV uptake", "subsidy tailwinds"];
  return (
    <div style={{ position: "absolute", inset: "58px 16px" }}>
      {bands.map((band, index) => (
        <div key={band} style={{ position: "absolute", left: 70 + (index % 2) * 92, top: 42 + index * 92, width: 600, height: 62, borderRadius: 31, background: index % 2 === 0 ? c.ink : c.green, color: c.white, display: "flex", alignItems: "center", paddingLeft: 30, fontSize: 26, fontWeight: 900, opacity: appear(frame, 16 + index * 8), transform: `translateX(${rise(frame, 16 + index * 8, 48)}px)` }}>
          {band}
        </div>
      ))}
    </div>
  );
};

const ValueStackVisual = () => {
  const frame = useCurrentFrame();
  const lanes = [
    ["Households", "lower bills + Storage Balance", c.green],
    ["Retailers", "price-risk optimisation", c.teal],
    ["Networks", "local constraint relief", c.blue],
    ["Installers/OEMs", "qualified upgrade pipeline", c.orange],
  ] as const;
  return (
    <div style={{ position: "absolute", inset: "60px 24px" }}>
      {lanes.map(([name, value, color], index) => (
        <div key={name} style={{ position: "absolute", left: 42, top: 40 + index * 132, width: 720, height: 96, borderRadius: 10, background: c.white, borderLeft: `18px solid ${color}`, boxShadow: "0 20px 60px rgba(16,24,32,0.11)", opacity: appear(frame, 18 + index * 10), transform: `translateY(${rise(frame, 18 + index * 10, 24)}px)` }}>
          <div style={{ position: "absolute", left: 34, top: 20, fontSize: 30, fontWeight: 950 }}>{name}</div>
          <div style={{ position: "absolute", right: 34, top: 28, width: 320, fontSize: 23, fontWeight: 780, lineHeight: 1.15 }}>{value}</div>
        </div>
      ))}
    </div>
  );
};

const SimulationVisual = () => {
  const frame = useCurrentFrame();
  const progress = draw(frame, 28, 116);
  const steps = ["11am event", "dispatch", "9.6 kWh", "bill saving", "Storage Balance"];
  return (
    <div style={{ position: "absolute", inset: "54px 20px" }}>
      <div style={{ position: "absolute", left: 46, right: 46, top: 130, height: 14, borderRadius: 7, background: "rgba(16,24,32,0.14)", overflow: "hidden" }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", background: `linear-gradient(90deg, ${c.yellow}, ${c.green}, ${c.teal})` }} />
      </div>
      {steps.map((step, index) => (
        <Node key={step} x={22 + index * 154} y={74 + (index % 2) * 138} text={step} delay={34 + index * 12} color={index === 2 ? c.green : c.ink} />
      ))}
      <div style={{ position: "absolute", left: 82, right: 82, bottom: 86, borderRadius: 12, background: c.coal, color: c.white, padding: "30px 34px", fontSize: 24, fontWeight: 800, lineHeight: 1.24 }}>
        Illustrative only: final economics depend on tariff, device mix, partner rules, verified kWh, and local program eligibility.
      </div>
    </div>
  );
};

const SustainabilityVisual = () => {
  const useful = ["hot water", "mobility", "comfort", "pool filtration", "battery charging"];
  return (
    <div style={{ position: "absolute", inset: "58px 24px" }}>
      {useful.map((item, index) => (
        <Node key={item} x={110 + Math.cos((index / useful.length) * Math.PI * 2) * 260} y={250 + Math.sin((index / useful.length) * Math.PI * 2) * 190} text={item} delay={18 + index * 9} color={c.green} />
      ))}
      <div style={{ position: "absolute", left: 294, top: 304, width: 180, height: 180, borderRadius: "50%", background: c.green, color: c.white, display: "grid", placeItems: "center", textAlign: "center", fontSize: 28, fontWeight: 950 }}>useful<br />demand</div>
    </div>
  );
};

const CloseVisual = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 86, top: 140, width: 590, height: 390, borderRadius: 16, background: c.ink, color: c.white, boxShadow: softShadow }}>
        <div style={{ position: "absolute", left: 46, top: 42, fontSize: 42, fontWeight: 950, lineHeight: 1.02 }}>NSW pilot partner ask</div>
        {["retailer or DNSP", "hardware supplier", "installer network", "model validation"].map((item, index) => (
          <div key={item} style={{ position: "absolute", left: 50, top: 132 + index * 58, fontSize: 26, fontWeight: 820, opacity: appear(frame, 30 + index * 8) }}>{item}</div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 82, bottom: 118, width: 240, height: 240, borderRadius: "50%", background: c.yellow, boxShadow: "0 0 100px rgba(247,201,72,0.5)", transform: `scale(${0.92 + appear(frame, 62) * 0.08 + loopWave(frame, 120, 0.02)})` }} />
    </div>
  );
};

const visualFor = (slide: SolarSpongeSlide): ReactNode => {
  switch (slide.visualKind) {
    case "hero":
      return <HeroVisual />;
    case "problem":
      return <ProblemVisual />;
    case "reverse-dr":
      return <ReverseDrVisual />;
    case "autopilot":
      return <AutopilotVisual />;
    case "control-ladder":
      return <ControlLadderVisual />;
    case "starter-kit":
      return <StarterKitVisual />;
    case "flywheel":
      return <FlywheelVisual />;
    case "beachhead":
      return <BeachheadVisual />;
    case "why-now":
      return <WhyNowVisual />;
    case "value-stack":
      return <ValueStackVisual />;
    case "simulation":
      return <SimulationVisual />;
    case "sustainability":
      return <SustainabilityVisual />;
    case "close":
      return <CloseVisual />;
  }
};

export const SolarSpongeDeck = ({ slides }: SolarSpongeDeckProps) => {
  const timings = getSlideTimings(slides);
  return (
    <AbsoluteFill>
      {timings.map((timing) => (
        <Sequence key={timing.slide.id} from={timing.startFrame} durationInFrames={timing.durationFrames}>
          <Scene
            slide={timing.slide}
            index={timing.index}
            totalSlides={slides.length}
            visual={visualFor(timing.slide)}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
