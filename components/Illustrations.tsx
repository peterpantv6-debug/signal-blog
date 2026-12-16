// Editorial illustrations redrawn as SVG from the Figma layer geometry.
import type { ReactNode } from "react";

const LIME = "#d8f26a";
const DARK = "#20242b";
const LILAC = "#c5bbed";
const PAPER = "#f9f8f3";

type CircleProps = { x: number; y: number; d: number; fill?: string; stroke?: string };
// Figma ellipses are positioned by their top-left corner and diameter.
const C = ({ x, y, d, fill = "none", stroke }: CircleProps) => (
  <circle cx={x + d / 2} cy={y + d / 2} r={d / 2} fill={fill} stroke={stroke} strokeWidth={stroke ? 1 : undefined} />
);

type RectProps = { x: number; y: number; w: number; h: number; fill: string; r?: number };
const R = ({ x, y, w, h, fill, r = 0 }: RectProps) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;

type TextProps = { x: number; y: number; size: number; fill: string; weight?: number; children: string };
// Figma text boxes are top-anchored; shift to an SVG baseline.
const T = ({ x, y, size, fill, weight = 700, children }: TextProps) => (
  <text x={x} y={y + size * 0.95} fontSize={size} fontWeight={weight} fill={fill} xmlSpace="preserve">
    {children}
  </text>
);

function Grid({ w, h, step = 80 }: { w: number; h: number; step?: number }) {
  const xs = Array.from({ length: Math.floor(w / step) + 1 }, (_, i) => i * step);
  const ys = Array.from({ length: Math.floor(h / step) + 1 }, (_, i) => i * step);
  return (
    <>
      {xs.map((x) => <R key={`x${x}`} x={x} y={0} w={1} h={h} fill="#454a52" />)}
      {ys.map((y) => <R key={`y${y}`} x={0} y={y} w={w} h={1} fill="#454a52" />)}
    </>
  );
}

function Svg({ w, h, label, children }: { w: number; h: number; label?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fontFamily="var(--font-inter), system-ui, sans-serif"
    >
      {children}
    </svg>
  );
}

export function HomeHeroIllustration() {
  return (
    <Svg w={658} h={500} label="A device screen inside orbit rings">
      <R x={0} y={0} w={658} h={500} fill={LILAC} />
      <C x={97} y={5} d={470} stroke="#a197d1" />
      <C x={144} y={52} d={376} stroke="#a197d1" />
      <C x={193} y={101} d={278} stroke="#a197d1" />
      <R x={204} y={113} w={282} h={292} fill="#8e84bc" r={22} />
      <R x={191} y={98} w={282} h={292} fill={DARK} r={22} />
      <R x={215} y={125} w={233} h={31} fill="#373b43" r={5} />
      <T x={228} y={134} size={10} fill="#cfcbe0">SIGNAL  /  001</T>
      <C x={419} y={135} d={8} fill={LIME} />
      <clipPath id="hero-screen">
        <rect x={215} y={177} width={233} height={153} rx={8} />
      </clipPath>
      <g clipPath="url(#hero-screen)">
        <R x={215} y={177} w={233} h={153} fill="#e7e3f5" />
        <C x={276} y={185} d={108} fill={LIME} />
        <R x={215} y={278} w={233} h={52} fill="#b5a9e1" />
      </g>
      <R x={215} y={350} w={142} h={7} fill="#7f808c" r={3} />
      <R x={215} y={366} w={93} h={7} fill="#555b66" r={3} />
      <C x={92} y={222} d={18} fill={LIME} />
      <C x={523} y={104} d={11} fill="#181b20" />
      <T x={28} y={462} size={10} fill="#181b20">IDEAS FOR WHAT’S NEXT</T>
      <T x={574} y={462} size={10} fill="#181b20">VOL. 01</T>
    </Svg>
  );
}

export function AiIllustration() {
  return (
    <Svg w={560} h={410} label="Concentric AI core on a grid">
      <R x={0} y={0} w={560} h={410} fill="#343941" />
      <Grid w={560} h={410} />
      <C x={127} y={35} d={306} stroke="#8a9094" />
      <C x={172} y={80} d={216} fill={LIME} />
      <C x={217} y={125} d={126} fill={DARK} />
      <C x={254} y={162} d={52} fill={LIME} />
      <R x={78} y={324} w={46} h={6} fill={LIME} r={3} />
      <R x={78} y={340} w={100} h={6} fill="#858a83" r={3} />
      <T x={396} y={49} size={16} fill={LIME}>A / I</T>
      <T x={342} y={341} size={10} fill="#e6e8e0">HUMAN INPUT</T>
      <T x={342} y={360} size={9} fill="#aeb4ab" weight={500}>—  THE NEW CREATIVE PARTNER</T>
    </Svg>
  );
}

export function FutureIllustration() {
  return (
    <Svg w={634} h={410} label="A calm app window in front of a sun">
      <R x={0} y={0} w={634} h={410} fill="#d8e3d4" />
      <C x={353} y={33} d={240} fill={LIME} />
      <R x={0} y={274} w={634} h={136} fill="#a9c0ad" />
      <R x={0} y={329} w={634} h={81} fill="#7a9a84" />
      <R x={104} y={80} w={274} h={260} fill="#91aa96" r={16} />
      <R x={94} y={70} w={274} h={260} fill="#f8f8ee" r={16} />
      <R x={114} y={91} w={234} h={30} fill="#e4eadf" r={5} />
      <C x={128} y={102} d={8} fill="#91aa96" />
      <C x={141} y={102} d={8} fill="#bdcbb7" />
      <R x={114} y={137} w={234} h={121} fill={LILAC} r={6} />
      <C x={182} y={151} d={92} fill="#e5e0f4" />
      <R x={114} y={279} w={136} h={6} fill="#a7b1a4" r={3} />
      <R x={114} y={293} w={90} h={6} fill="#ced6ca" r={3} />
      <T x={404} y={362} size={10} fill="#181b20">DESIGNING FOR LIFE</T>
    </Svg>
  );
}

export function ArticleHeroIllustration() {
  return (
    <Svg w={1296} h={440} label="Concentric AI core on a wide grid">
      <R x={0} y={0} w={1296} h={440} fill="#343941" />
      <Grid w={1296} h={440} />
      <C x={426} y={-2} d={444} stroke="#81878a" />
      <C x={477} y={49} d={342} stroke="#81878a" />
      <C x={523} y={95} d={250} fill={LIME} />
      <C x={576} y={148} d={144} fill={DARK} />
      <C x={620} y={192} d={56} fill={LIME} />
      <R x={78} y={347} w={62} h={7} fill={LIME} r={3} />
      <R x={78} y={366} w={130} h={7} fill="#858a83" r={3} />
      <T x={946} y={355} size={11} fill="#e6e8e0">HUMAN INPUT  /  MACHINE OUTPUT</T>
      <T x={946} y={376} size={10} fill="#aeb4ab" weight={500}>THE NEW CREATIVE PARTNER</T>
    </Svg>
  );
}

// Keyed by post slug (the file name in content/posts). A post without art shows an empty frame.
const CARD_ART: Record<string, ReactNode> = {
  "human-side-of-ai": (
    <>
      <R x={0} y={0} w={408} h={210} fill={LILAC} />
      <C x={151} y={17} d={176} fill={LIME} />
      <C x={184} y={50} d={110} fill={DARK} />
      <C x={216} y={82} d={46} fill={LIME} />
      <R x={36} y={170} w={94} h={5} fill="#716b9e" r={2.5} />
    </>
  ),
  "thoughtful-digital-future": (
    <>
      <R x={0} y={0} w={408} h={210} fill="#d8e3d4" />
      <C x={248} y={-10} d={180} fill={LIME} />
      <R x={70} y={36} w={204} h={142} fill={PAPER} r={8} />
      <R x={86} y={55} w={172} h={81} fill={LILAC} r={4} />
      <R x={86} y={150} w={96} h={5} fill="#a7b1a4" r={2.5} />
    </>
  ),
  "ideas-meet-machines": (
    <>
      <R x={0} y={0} w={408} h={210} fill={DARK} />
      {[54, 112, 170, 228, 286].map((x) => <R key={x} x={x} y={39} w={30} h={130} fill="#454a52" r={3} />)}
      <C x={149} y={43} d={124} fill={LIME} />
      <C x={179} y={73} d={64} fill={DARK} />
    </>
  ),
  "going-offline": (
    <>
      <R x={0} y={0} w={408} h={210} fill="#e5d3bf" />
      <C x={46} y={27} d={160} fill={LILAC} />
      <R x={173} y={45} w={164} h={120} fill={DARK} r={8} />
      <R x={189} y={62} w={132} h={70} fill={PAPER} r={4} />
      <R x={189} y={146} w={82} h={5} fill="#7f808c" r={2.5} />
    </>
  ),
  "small-interfaces": (
    <>
      <R x={0} y={0} w={408} h={210} fill="#dce7c6" />
      <R x={67} y={39} w={270} h={130} fill={PAPER} r={10} />
      <C x={98} y={63} d={82} fill={LILAC} />
      <R x={198} y={68} w={106} h={8} fill="#82917f" r={4} />
      <R x={198} y={88} w={76} h={8} fill="#b2bead" r={4} />
      <R x={198} y={108} w={92} h={8} fill="#b2bead" r={4} />
    </>
  ),
  "staying-curious": (
    <>
      <R x={0} y={0} w={408} h={210} fill="#d9d5e9" />
      <C x={114} y={12} d={186} fill={PAPER} />
      <C x={146} y={44} d={122} fill="#a9c0ad" />
      <C x={179} y={77} d={56} fill={LIME} />
      <R x={40} y={171} w={90} h={5} fill="#77728e" r={2.5} />
    </>
  ),
};

// Used for any post without its own art above (for example a new post made in
// Keystatic with no cover image), picked by topic so the cards still vary.
const DEFAULT_CARD_ART: Record<string, ReactNode> = {
  ai: (
    <>
      <R x={0} y={0} w={408} h={210} fill="#343941" />
      <C x={129} y={30} d={150} stroke="#81878a" />
      <C x={154} y={55} d={100} fill={LIME} />
      <C x={184} y={85} d={40} fill={DARK} />
      <R x={40} y={171} w={60} h={5} fill={LIME} r={2.5} />
    </>
  ),
  digital: (
    <>
      <R x={0} y={0} w={408} h={210} fill="#d8e3d4" />
      <C x={40} y={30} d={110} fill={LILAC} />
      <R x={120} y={40} w={220} h={130} fill={PAPER} r={8} />
      <R x={136} y={58} w={188} h={70} fill={LIME} r={4} />
      <R x={136} y={142} w={100} h={5} fill="#a7b1a4" r={2.5} />
    </>
  ),
  creativity: (
    <>
      <R x={0} y={0} w={408} h={210} fill={LILAC} />
      <C x={234} y={20} d={170} fill={LIME} />
      <R x={60} y={50} w={140} h={110} fill={DARK} r={8} />
      <C x={100} y={75} d={60} fill={LILAC} />
      <R x={40} y={180} w={90} h={5} fill="#77728e" r={2.5} />
    </>
  ),
};

export function CardIllustration({ slug, topic }: { slug: string; topic?: string }) {
  return <Svg w={408} h={210}>{CARD_ART[slug] ?? DEFAULT_CARD_ART[topic ?? ""] ?? DEFAULT_CARD_ART.ai}</Svg>;
}
