/**
 * Sample product mockups for the hero strip, drawn in HTML/CSS so they are
 * crisp at any size and never fail to load.
 *
 * Every size inside a mockup is in `em`. The card sets
 * `container-type: inline-size` and a font-size in `cqw`, so the whole
 * mockup scales with the card's width.
 */

const INDIGO = "#2c2167";
const LAV = "#d4cbff";

/* ------------------------------ frames ------------------------------ */

function Browser({ dark = false, children, className = "" }) {
  return (
    <div
      className={`absolute inset-x-[7%] bottom-[-8%] top-[11%] overflow-hidden rounded-[0.9em] shadow-[0_1.4em_2.6em_-1.2em_rgba(0,0,0,0.45)] ${
        dark ? "bg-[#141418] text-white" : "bg-white text-[#141418]"
      } ${className}`}
    >
      <div
        className={`flex h-[1.9em] items-center gap-[0.32em] border-b px-[0.8em] ${
          dark ? "border-white/10" : "border-black/[0.07]"
        }`}
      >
        <i className="h-[0.42em] w-[0.42em] rounded-full bg-[#ff5f57]" />
        <i className="h-[0.42em] w-[0.42em] rounded-full bg-[#febc2e]" />
        <i className="h-[0.42em] w-[0.42em] rounded-full bg-[#28c840]" />
        <span className={`ml-[0.6em] h-[0.8em] flex-1 rounded-full ${dark ? "bg-white/10" : "bg-black/[0.05]"}`} />
      </div>
      <div className="relative h-[calc(100%-1.9em)]">{children}</div>
    </div>
  );
}

function Phone({ dark = false, children }) {
  return (
    <div className="absolute left-1/2 top-[9%] aspect-[9/19] w-[60%] -translate-x-1/2 rounded-[2em] bg-[#0d0d10] p-[0.38em] shadow-[0_1.6em_3em_-1.2em_rgba(0,0,0,0.55)]">
      <div className={`relative h-full w-full overflow-hidden rounded-[1.65em] ${dark ? "bg-[#111115] text-white" : "bg-white text-[#141418]"}`}>
        <span className="absolute left-1/2 top-[0.5em] z-10 h-[0.85em] w-[32%] -translate-x-1/2 rounded-full bg-[#0d0d10]" />
        <div className="h-full px-[0.85em] pt-[2.1em]">{children}</div>
      </div>
    </div>
  );
}

const Line = ({ w = "100%", c = "bg-black/10", h = "0.42em", className = "" }) => (
  <span className={`block rounded-full ${c} ${className}`} style={{ width: w, height: h }} />
);

/* ------------------------------ mockups ------------------------------ */

function ErpDashboard() {
  const bars = [38, 52, 44, 63, 58, 72, 66, 84, 78, 92];
  return (
    <Browser>
      <div className="flex h-full">
        <div className="flex w-[2.3em] flex-col items-center gap-[0.7em] bg-[#1d1836] pt-[0.8em]">
          <span className="h-[0.9em] w-[0.9em] rounded-[0.25em]" style={{ background: LAV }} />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-[0.6em] w-[0.6em] rounded-[0.18em] bg-white/25" />
          ))}
        </div>
        <div className="flex-1 p-[0.8em]">
          <p className="text-[0.95em] font-semibold tracking-tight">Overview</p>
          <div className="mt-[0.6em] grid grid-cols-3 gap-[0.4em]">
            {[
              ["Revenue", "৳4.2M", "+12%"],
              ["Orders", "1,284", "+8%"],
              ["Stock", "312", "−3%"],
            ].map(([l, v, d]) => (
              <div key={l} className="rounded-[0.45em] bg-[#f4f3ef] p-[0.45em]">
                <p className="text-[0.5em] text-black/45">{l}</p>
                <p className="text-[0.78em] font-semibold leading-tight">{v}</p>
                <p className={`text-[0.45em] ${d.startsWith("+") ? "text-emerald-600" : "text-rose-500"}`}>{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-[0.7em] flex h-[5.2em] items-end gap-[0.3em] rounded-[0.45em] bg-[#f4f3ef] p-[0.5em]">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[0.2em]"
                style={{ height: `${h}%`, background: i === bars.length - 1 ? LAV : INDIGO }}
              />
            ))}
          </div>
          <div className="mt-[0.6em] space-y-[0.4em]">
            <Line w="90%" />
            <Line w="72%" />
            <Line w="80%" />
          </div>
        </div>
      </div>
    </Browser>
  );
}

function RealEstateApp() {
  return (
    <Phone>
      <p className="text-[0.55em] text-black/45">Good morning</p>
      <p className="text-[0.95em] font-semibold leading-tight tracking-tight">Find your home</p>
      <div className="mt-[0.55em] flex h-[1.6em] items-center gap-[0.4em] rounded-full bg-[#f2f1ed] px-[0.6em]">
        <span className="h-[0.55em] w-[0.55em] rounded-full border-[0.12em] border-black/40" />
        <Line w="55%" c="bg-black/15" h="0.35em" />
      </div>
      {[
        ["#cfc7f3", "Downtown loft", "$2,400/mo"],
        ["#e4dccd", "Garden villa", "$3,100/mo"],
      ].map(([bg, place, price]) => (
        <div key={place} className="mt-[0.6em] overflow-hidden rounded-[0.8em] bg-[#f6f5f1]">
          <div className="relative h-[4.6em]" style={{ background: bg }}>
            <span className="absolute bottom-0 left-[18%] h-[60%] w-[34%] bg-white/70" style={{ clipPath: "polygon(50% 0,100% 35%,100% 100%,0 100%,0 35%)" }} />
            <span className="absolute bottom-0 left-[56%] h-[44%] w-[26%] bg-white/50" />
          </div>
          <div className="p-[0.5em]">
            <p className="text-[0.55em] font-semibold">{place}</p>
            <p className="text-[0.5em]" style={{ color: INDIGO }}>{price}</p>
          </div>
        </div>
      ))}
    </Phone>
  );
}

function PosSystem() {
  const tones = ["#e9e4d8", "#d9d3f2", "#dfe7e2", "#efe1d6", "#e3e3e3", "#d9d3f2", "#e9e4d8", "#dfe7e2", "#efe1d6"];
  return (
    <Browser>
      <div className="flex h-full">
        <div className="grid flex-1 grid-cols-3 content-start gap-[0.4em] p-[0.7em]">
          {tones.map((c, i) => (
            <div key={i} className="rounded-[0.45em] p-[0.35em]" style={{ background: c }}>
              <span className="mx-auto block aspect-square w-[70%] rounded-full bg-white/70" />
              <Line w="80%" c="bg-black/20" h="0.3em" className="mx-auto mt-[0.3em]" />
            </div>
          ))}
        </div>
        <div className="flex w-[38%] flex-col border-l border-black/[0.07] p-[0.7em]">
          <p className="text-[0.7em] font-semibold">Order #2048</p>
          <div className="mt-[0.5em] space-y-[0.45em]">
            {["Latte ×2", "Croissant", "Water"].map((x) => (
              <div key={x} className="flex justify-between text-[0.48em] text-black/60">
                <span>{x}</span>
                <span>৳</span>
              </div>
            ))}
          </div>
          <div className="mt-auto">
            <div className="flex justify-between text-[0.62em] font-semibold">
              <span>Total</span>
              <span>৳2,480</span>
            </div>
            <div className="mt-[0.45em] rounded-[0.45em] py-[0.45em] text-center text-[0.55em] font-semibold text-white" style={{ background: INDIGO }}>
              Charge
            </div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

function AiAgent() {
  return (
    <Phone dark>
      <div className="flex items-center gap-[0.45em]">
        <span className="grid h-[1.5em] w-[1.5em] place-items-center rounded-full text-[0.55em] font-bold text-[#0f0a1a]" style={{ background: LAV }}>
          AI
        </span>
        <div>
          <p className="text-[0.62em] font-semibold">Plivix Assistant</p>
          <p className="text-[0.45em] text-emerald-400">● online</p>
        </div>
      </div>
      <div className="mt-[0.8em] space-y-[0.5em] text-[0.52em] leading-snug">
        <p className="w-[82%] rounded-[1em] rounded-tl-[0.3em] bg-white/10 px-[0.8em] py-[0.6em]">Hi! How can I help with your order today?</p>
        <p className="ml-auto w-[70%] rounded-[1em] rounded-tr-[0.3em] px-[0.8em] py-[0.6em] text-[#0f0a1a]" style={{ background: LAV }}>
          Where is order #4821?
        </p>
        <p className="w-[86%] rounded-[1em] rounded-tl-[0.3em] bg-white/10 px-[0.8em] py-[0.6em]">Out for delivery. It arrives today by 4 pm.</p>
        <div className="flex w-[34%] gap-[0.3em] rounded-[1em] bg-white/10 px-[0.8em] py-[0.7em]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[0.45em] w-[0.45em] rounded-full bg-white/50" />
          ))}
        </div>
      </div>
    </Phone>
  );
}

function HospitalSystem() {
  const rows = [
    ["Ayesha Rahman", "Admitted", "bg-[#d9d3f2] text-[#2c2167]"],
    ["Imran Hossain", "Waiting", "bg-[#efe1d6] text-[#8a4b1f]"],
    ["Sana Malik", "Discharged", "bg-[#dfe7e2] text-[#2f5d45]"],
    ["Rafi Ahmed", "Admitted", "bg-[#d9d3f2] text-[#2c2167]"],
    ["Nadia Karim", "Waiting", "bg-[#efe1d6] text-[#8a4b1f]"],
  ];
  return (
    <Browser>
      <div className="p-[0.8em]">
        <div className="flex items-center justify-between">
          <p className="text-[0.9em] font-semibold tracking-tight">Patients</p>
          <span className="rounded-full px-[0.7em] py-[0.25em] text-[0.48em] font-semibold text-white" style={{ background: INDIGO }}>
            + New
          </span>
        </div>
        <div className="mt-[0.6em] divide-y divide-black/[0.06]">
          {rows.map(([n, s, cls]) => (
            <div key={n} className="flex items-center gap-[0.5em] py-[0.45em]">
              <span className="h-[1.3em] w-[1.3em] shrink-0 rounded-full bg-[#ecebe6]" />
              <div className="flex-1">
                <p className="text-[0.55em] font-medium">{n}</p>
                <Line w="45%" c="bg-black/10" h="0.3em" />
              </div>
              <span className={`rounded-full px-[0.6em] py-[0.2em] text-[0.42em] font-semibold ${cls}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </Browser>
  );
}

function WebsiteLanding() {
  return (
    <Browser>
      <div className="flex items-center justify-between px-[0.8em] pt-[0.6em]">
        <span className="text-[0.6em] font-bold tracking-tight">brew.</span>
        <div className="flex gap-[0.5em]">
          <Line w="1.6em" h="0.32em" />
          <Line w="1.6em" h="0.32em" />
          <Line w="1.6em" h="0.32em" />
        </div>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr] gap-[0.6em] p-[0.8em]">
        <div className="pt-[0.6em]">
          <p className="text-[1.15em] font-semibold leading-[1.02] tracking-tight">Fresh coffee, delivered.</p>
          <div className="mt-[0.6em] space-y-[0.3em]">
            <Line w="95%" h="0.32em" />
            <Line w="70%" h="0.32em" />
          </div>
          <span className="mt-[0.7em] inline-block rounded-full bg-[#141418] px-[0.8em] py-[0.35em] text-[0.48em] font-semibold text-white">Order now</span>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[0.7em] bg-[#3b2a22]">
          <span className="absolute bottom-[12%] left-1/2 h-[46%] w-[52%] -translate-x-1/2 rounded-b-[40%] rounded-t-[0.3em] bg-[#efe6da]" />
          <span className="absolute bottom-[50%] left-1/2 h-[10%] w-[44%] -translate-x-1/2 rounded-full bg-[#7a5440]" />
        </div>
      </div>
    </Browser>
  );
}

function PayrollApp() {
  return (
    <Phone>
      <p className="text-[0.55em] text-black/45">Payroll · November</p>
      <p className="text-[1.05em] font-semibold tracking-tight">৳18,42,500</p>
      <div className="mt-[0.5em] grid grid-cols-7 gap-[0.22em]">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            className="aspect-square rounded-[0.2em]"
            style={{ background: i % 7 === 5 || i % 7 === 6 ? "#ecebe6" : i === 9 || i === 17 ? "#efe1d6" : LAV }}
          />
        ))}
      </div>
      <div className="mt-[0.7em] space-y-[0.5em]">
        {[
          ["Hassan", "৳62,000"],
          ["Muneeb", "৳58,500"],
          ["Fatima", "৳71,000"],
          ["Arif", "৳49,000"],
        ].map(([n, a]) => (
          <div key={n} className="flex items-center gap-[0.45em]">
            <span className="h-[1.2em] w-[1.2em] rounded-full bg-[#ecebe6]" />
            <span className="flex-1 text-[0.52em] font-medium">{n}</span>
            <span className="text-[0.5em] text-black/55">{a}</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

function Analytics() {
  const pts = "0,70 12,62 24,66 36,48 48,52 60,36 72,40 84,22 100,14";
  return (
    <Browser dark>
      <div className="p-[0.8em]">
        <p className="text-[0.5em] text-white/45">Monthly sales</p>
        <p className="text-[1.05em] font-semibold tracking-tight">
          $128,430 <span className="text-[0.5em] text-emerald-400">+24.6%</span>
        </p>
        <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="mt-[0.5em] h-[6em] w-full">
          <defs>
            <linearGradient id="plx-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={LAV} stopOpacity="0.35" />
              <stop offset="1" stopColor={LAV} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,80 ${pts} 100,80`} fill="url(#plx-area)" />
          <polyline points={pts} fill="none" stroke={LAV} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mt-[0.6em] grid grid-cols-3 gap-[0.4em]">
          {[
            ["Visitors", "48.2k"],
            ["Conv.", "3.8%"],
            ["AOV", "$62"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-[0.45em] bg-white/[0.06] p-[0.45em]">
              <p className="text-[0.45em] text-white/45">{l}</p>
              <p className="text-[0.7em] font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </Browser>
  );
}

/* ------------------------------ list ------------------------------ */

export const SAMPLES = [
  { key: "erp", title: "ERP dashboard", href: "/#services", bg: "#e6e2d8", aspect: "aspect-[4/5]", Mock: ErpDashboard },
  { key: "realestate", title: "Real estate app", href: "/#services", bg: "#d9d2f4", aspect: "aspect-[3/4]", Mock: RealEstateApp },
  { key: "pos", title: "POS system", href: "/#services", bg: "#dce5df", aspect: "aspect-[1/1]", Mock: PosSystem },
  { key: "ai", title: "AI support agent", href: "/#services", bg: "#1a1a1f", aspect: "aspect-[3/4]", Mock: AiAgent },
  { key: "hospital", title: "Hospital management", href: "/#services", bg: "#ece6dc", aspect: "aspect-[5/6]", Mock: HospitalSystem },
  { key: "web", title: "Business website", href: "/#services", bg: "#e8dfd3", aspect: "aspect-[1/1]", Mock: WebsiteLanding },
  { key: "payroll", title: "HR & payroll", href: "/#services", bg: "#e3e0f0", aspect: "aspect-[3/4]", Mock: PayrollApp },
  { key: "analytics", title: "Sales analytics", href: "/#services", bg: "#0f0f13", aspect: "aspect-[4/5]", Mock: Analytics },
];
