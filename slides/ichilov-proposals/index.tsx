import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';

export const design: DesignSystem = {
  palette: { bg: '#0c0c0c', text: '#f0f0f0', accent: '#00AEEF' },
  fonts: {
    display: 'system-ui, -apple-system, sans-serif',
    body: 'system-ui, -apple-system, sans-serif',
  },
  typeScale: { hero: 140, body: 36 },
  radius: 6,
};

const muted = '#888888';
const tealAccent = '#2DD4BF';
const violetAccent = '#A78BFA';
const roseAccent = '#F472B6';
const amberAccent = '#FB923C';

const fill = { width: '100%', height: '100%', fontFamily: 'var(--osd-font-body)' } as const;
const PAD = 120;

// ── Shared sub-components ───────────────────────────────────────────────────

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div>
    <div style={{ fontSize: 52, fontWeight: 900, color: 'var(--osd-accent)', lineHeight: 1 }}>
      {value}
    </div>
    <div style={{ fontSize: 24, color: muted, marginTop: 10 }}>{label}</div>
  </div>
);

const FundingLine = ({
  accent,
  name,
  amount,
}: {
  accent: string;
  name: string;
  amount: string;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
    <div
      style={{ width: 6, height: 44, background: accent, borderRadius: 3, flexShrink: 0 }}
    />
    <div>
      <div
        style={{
          fontSize: 20,
          color: muted,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        {name}
      </div>
      <div style={{ fontSize: 34, fontWeight: 700 }}>{amount}</div>
    </div>
  </div>
);

const ProjectPage = ({
  number,
  accent,
  name,
  body,
  funding,
  fundingNote,
}: {
  number: string;
  accent: string;
  name: string;
  body: string;
  funding: string;
  fundingNote: string;
}) => (
  <div
    style={{
      ...fill,
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      padding: `${PAD}px`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <div
      style={{
        fontSize: 20,
        letterSpacing: '0.2em',
        color: accent,
        textTransform: 'uppercase',
        marginBottom: 16,
      }}
    >
      Project {number}
    </div>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 64,
        fontWeight: 800,
        lineHeight: 1.1,
        margin: 0,
        marginBottom: 44,
        maxWidth: 1400,
      }}
    >
      {name}
    </h2>
    <p
      style={{
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.7,
        maxWidth: 1100,
        margin: 0,
        marginBottom: 56,
      }}
    >
      {body}
    </p>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
      <div style={{ fontSize: 52, fontWeight: 900, color: accent }}>{funding}</div>
      {fundingNote ? (
        <div style={{ fontSize: 26, color: muted }}>{fundingNote}</div>
      ) : null}
    </div>
  </div>
);

// ── Pages ───────────────────────────────────────────────────────────────────

const Cover: Page = () => (
  <div
    style={{
      ...fill,
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: `0 ${PAD}px`,
    }}
  >
    <div
      style={{
        fontSize: 20,
        letterSpacing: '0.2em',
        color: 'var(--osd-accent)',
        textTransform: 'uppercase',
        marginBottom: 48,
      }}
    >
      Association of Friends · Tel Aviv Sourasky University Medical Center
    </div>
    <h1
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 118,
        fontWeight: 900,
        lineHeight: 1.05,
        margin: 0,
        marginBottom: 48,
        maxWidth: 1440,
      }}
    >
      Funding Proposals
      <br />
      for the Iranian Federation
    </h1>
    <div
      style={{ width: 80, height: 3, background: 'var(--osd-accent)', marginBottom: 48 }}
    />
    <div style={{ display: 'flex', gap: 56, alignItems: 'center' }}>
      <div style={{ fontSize: 36, color: muted }}>June 2026</div>
      <div style={{ width: 1, height: 32, background: muted }} />
      <div style={{ fontSize: 36, color: muted }}>4 Projects · $1.11M Total</div>
    </div>
  </div>
);

const About: Page = () => (
  <div
    style={{
      ...fill,
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      padding: `${PAD}px`,
    }}
  >
    <div
      style={{
        fontSize: 20,
        letterSpacing: '0.2em',
        color: 'var(--osd-accent)',
        textTransform: 'uppercase',
        marginBottom: 24,
      }}
    >
      About Ichilov
    </div>
    <h2
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 68,
        fontWeight: 800,
        lineHeight: 1.1,
        margin: 0,
        marginBottom: 48,
        maxWidth: 1300,
      }}
    >
      Israel's Largest and Most Comprehensive
      <br />
      University Medical Center
    </h2>
    <p
      style={{
        fontSize: 'var(--osd-size-body)',
        lineHeight: 1.7,
        maxWidth: 1100,
        margin: 0,
        marginBottom: 56,
      }}
    >
      Located in the heart of Tel Aviv, Ichilov treats over one million patients annually
      across every field of medicine — from emergency and trauma care to oncology, neurology,
      cardiology, women's health, and pediatrics. As a university hospital affiliated with
      Tel Aviv University, it combines world-class clinical expertise with a deep commitment
      to advancing medical knowledge and bringing cutting-edge innovation to the bedside.
    </p>
    <div style={{ display: 'flex', gap: 80 }}>
      <Stat value="1M+" label="Patients Treated Annually" />
      <Stat value="#1" label="Trauma Center, Tel Aviv Region" />
      <Stat value="Global" label="Research & Philanthropic Network" />
    </div>
  </div>
);

const ProjectGeffen: Page = () => (
  <ProjectPage
    number="01"
    accent={tealAccent}
    name="GEFFEN — The National Trauma Center"
    body="Born from the crisis following October 7th, GEFFEN will occupy a dedicated floor in the new Rehabilitation Hospital Tower. Physical rehabilitation, psychiatry, psychology, occupational therapy, and social reintegration will work as one continuum of care — addressing body and mind together. Beyond the hospital, GEFFEN will serve as a national engine for training, education, and knowledge sharing across Israel."
    funding="$100K – $500K"
    fundingNote="for a variety of units in the Center"
  />
);

const ProjectEric: Page = () => (
  <ProjectPage
    number="02"
    accent={violetAccent}
    name="ERIC — Extended-Reality Innovation Center"
    body="ERIC will be a first-of-its-kind infrastructure for the development, research, and integration of Extended Reality (XR) in healthcare. In fields such as oncology and cardiology, XR will enable advanced spatial understanding of anatomy, more precise procedure planning, and shortened learning curves. In parallel, ERIC will train physicians, nurses, and students through advanced simulations in a safe, measurable environment."
    funding="$350,000"
    fundingNote=""
  />
);

const ProjectLis: Page = () => (
  <ProjectPage
    number="03"
    accent={roseAccent}
    name="Lis Maternity — Induction & Late Stage Labor Rooms"
    body="Four dedicated induction and late-stage labor rooms will offer women and their loved ones a new standard of birth experience, with a wide range of pain-relief options including physio-balls, nitrous oxide, hydrotherapy, and complementary medicine. The dedicated space will also free delivery rooms to admit women only once active labor begins, reducing ward pressure and creating a calmer environment for medical teams."
    funding="$360,000"
    fundingNote="$90,000 per room × 4 rooms"
  />
);

const ProjectTriage: Page = () => (
  <ProjectPage
    number="04"
    accent={amberAccent}
    name="Advanced Procedures Room — Lis Maternity Triage Unit"
    body="A dedicated procedures room within the maternity triage unit will allow medical teams to perform focused clinical interventions directly on-site, without transferring women in urgent situations to the delivery room. The room will enable procedures quickly, safely, and within a dignified, private environment — improving both medical efficiency and the patient experience at one of the most vulnerable moments in a woman's life."
    funding="$300,000"
    fundingNote=""
  />
);

const Closing: Page = () => (
  <div
    style={{
      ...fill,
      background: 'var(--osd-bg)',
      color: 'var(--osd-text)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: `0 ${PAD}px`,
    }}
  >
    <h1
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 900,
        lineHeight: 1.05,
        margin: 0,
        marginBottom: 48,
      }}
    >
      Thank You
    </h1>
    <div style={{ fontSize: 36, color: muted, marginBottom: 56, maxWidth: 1100 }}>
      Four projects. One shared vision: a healthier, more resilient Israel.
    </div>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '28px 100px',
        maxWidth: 1100,
        marginBottom: 56,
      }}
    >
      <FundingLine accent={tealAccent} name="GEFFEN" amount="$100K – $500K" />
      <FundingLine accent={violetAccent} name="ERIC" amount="$350,000" />
      <FundingLine accent={roseAccent} name="Lis Labor Rooms" amount="$360,000" />
      <FundingLine accent={amberAccent} name="Lis Triage Unit" amount="$300,000" />
    </div>
    <div style={{ width: 80, height: 3, background: 'var(--osd-accent)', marginBottom: 28 }} />
    <div style={{ fontSize: 26, color: muted }}>
      Association of Friends · Tel Aviv Sourasky University Medical Center (Ichilov)
    </div>
  </div>
);

// ── Metadata & export ───────────────────────────────────────────────────────

export const meta: SlideMeta = {
  title: 'Ichilov Funding Proposals — Iranian Federation',
  createdAt: '2026-06-29T13:39:48.820Z',
};

export default [
  Cover,
  About,
  ProjectGeffen,
  ProjectEric,
  ProjectLis,
  ProjectTriage,
  Closing,
] satisfies Page[];
