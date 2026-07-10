import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  CopyPlus,
  GitBranch,
  Landmark,
  Layers3,
  LockKeyhole,
  Mail,
  Menu,
  Orbit,
  RotateCcw,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  SquareTerminal,
  TriangleAlert,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import MotionController from "./MotionController";
import styles from "./page.module.css";

const pageTitle = "WolfenSys Axis | Auditable Trading Infrastructure";
const pageDescription =
  "WolfenSys Axis is deterministic trading infrastructure focused on risk control, restart-safe recovery, auditability, and controlled Binance testnet validation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wolfensys.com"),
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "WolfenSys",
    type: "website",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1729,
        height: 910,
        alt: "WolfenSys Axis - Auditable Trading Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og.png"],
  },
};

type Tone = "cyan" | "green" | "amber" | "red" | "violet" | "blue";

type IconItem = {
  icon: LucideIcon;
  tone: Tone;
};

const problems: Array<
  IconItem & { title: string; body: string; index: string }
> = [
  {
    index: "01",
    icon: BrainCircuit,
    tone: "red",
    title: "Emotional Decisions",
    body: "Impulsive entries and poor risk management.",
  },
  {
    index: "02",
    icon: TriangleAlert,
    tone: "amber",
    title: "Unsafe Bots & Weak Controls",
    body: "Many bots ignore risk, reconciliation, and protection.",
  },
  {
    index: "03",
    icon: CopyPlus,
    tone: "violet",
    title: "Duplicate Orders & Blind Retries",
    body: "Cause unintended exposure and account risk.",
  },
  {
    index: "04",
    icon: RotateCcw,
    tone: "blue",
    title: "Unsafe Restarts",
    body: "Most systems are not designed to recover safely.",
  },
  {
    index: "05",
    icon: SlidersHorizontal,
    tone: "green",
    title: "Poor Reconciliation",
    body: "Positions and orders often do not match exchange reality.",
  },
  {
    index: "06",
    icon: ClipboardCheck,
    tone: "green",
    title: "No Audit Trail",
    body: "Hard to prove what happened and why.",
  },
];

const metrics: Array<
  IconItem & { value: string; label: string; detail: string; code: string }
> = [
  {
    icon: BadgeCheck,
    tone: "green",
    value: "11,742",
    label: "Automated tests",
    detail: "Currently reviewed state",
    code: "TESTS",
  },
  {
    icon: Layers3,
    tone: "violet",
    value: "46",
    label: "Audited milestone gates",
    detail: "Through M137",
    code: "CHECKPOINTS",
  },
  {
    icon: SquareTerminal,
    tone: "blue",
    value: "Testnet MVP",
    label: "Software package accepted",
    detail: "Controlled testnet scope",
    code: "PACKAGE",
  },
  {
    icon: LockKeyhole,
    tone: "amber",
    value: "Not for Mainnet",
    label: "Live-money execution",
    detail: "Remains disabled",
    code: "BOUNDARY",
  },
];

const productSuite = [
  {
    index: "01",
    icon: Orbit,
    tone: "cyan" as const,
    title: "Axis",
    body: "Safety-first Binance USD-M Futures testnet infrastructure for BTCUSDT.",
    maturity: "Primary Active Product",
    maturityTone: "productActive" as const,
    primary: true,
  },
  {
    index: "02",
    icon: Landmark,
    tone: "violet" as const,
    title: "Base",
    body: "Planned forex-market foundation for future institutional currency workflows.",
    maturity: "Planned Product",
    maturityTone: "productPlanned" as const,
    primary: false,
  },
  {
    index: "03",
    icon: GitBranch,
    tone: "amber" as const,
    title: "Delta",
    body: "Early research into controlled cross-market price-difference analysis.",
    maturity: "Research Stage",
    maturityTone: "productResearch" as const,
    primary: false,
  },
];

const infrastructureRoadmap: Array<
  IconItem & {
    title: string;
    detail: string;
    code: string;
    status: "Implemented" | "Planned" | "Future";
    statusTone: "implemented" | "roadmapPlanned" | "future";
  }
> = [
  {
    icon: Server,
    tone: "green",
    title: "Current Architecture",
    detail: "Local deterministic software and testnet-governed execution infrastructure.",
    code: "CURRENT",
    status: "Implemented",
    statusTone: "implemented",
  },
  {
    icon: GitBranch,
    tone: "blue",
    title: "Planned Migration",
    detail: "Azure-hosted observability, controlled deployment, and secret-management services.",
    code: "MIGRATION",
    status: "Planned",
    statusTone: "roadmapPlanned",
  },
  {
    icon: Landmark,
    tone: "violet",
    title: "Future Scale Phase",
    detail: "Expanded cloud services only after formal validation and promotion gates.",
    code: "FUTURE SCALE",
    status: "Future",
    statusTone: "future",
  },
];

const credibility = [
  {
    label: "System Verification",
    title: "Verifiable Behavior",
    body: "Deterministic state transitions, auditable evidence, and test-backed operating contracts.",
  },
  {
    label: "Fail-Safe Automation",
    title: "Restart-Safe Recovery",
    body: "Recovery-first architecture designed to reconcile incomplete or ambiguous state before action.",
  },
  {
    label: "Boundary Protocols",
    title: "Explicit Authority Boundaries",
    body: "Clear separation between strategy, risk, execution, reconciliation, supervision, and operator control.",
  },
];

const phaseMetrics = [
  {
    label: "STAGE",
    value: "Controlled Testnet",
    subtext: "Software and governance scope accepted for controlled Binance testnet use.",
  },
  {
    label: "EVIDENCE",
    value: "11,742 Tests",
    subtext: "Automated tests in the currently reviewed software state.",
  },
  {
    label: "BOUNDARY",
    value: "Mainnet Disabled",
    subtext: "No Binance mainnet or live-money execution authority is enabled.",
  },
  {
    label: "NEXT GATE",
    value: "Operator Evidence Pending",
    subtext: "Evidence framework implemented; actual operator-run Binance testnet submit/cancel evidence has not yet been produced.",
  },
];

export default function WolfenSysLandingPage() {
  return (
    <main className={styles.site}>
      <MotionController />
      <Header />

      <section className={styles.hero} id="top">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <div className={styles.heroCopy} data-reveal="hero">
            <div className={styles.heroSignal}>
              <span>Auditable Financial Infrastructure</span>
              <strong>
                <i /> Testnet software accepted
              </strong>
            </div>
            <h1>
              WolfenSys <em>Axis</em>
            </h1>
            <p className={styles.heroStatement}>
              Risk. Recovery. Auditability. <strong>Built in.</strong>
            </p>
            <p className={styles.heroLede}>
              Execution infrastructure for deterministic risk control,
              restart-safe recovery, and auditable derivatives-market
              operations.
            </p>
            <div className={styles.heroStatusLine} aria-label="Current safety status">
              <span>Controlled testnet software accepted</span>
              <span>Mainnet disabled</span>
              <span>Operator-run evidence pending</span>
            </div>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#product-brief">
                View Technical Brief
                <ArrowRight aria-hidden="true" />
              </a>
              <a className={styles.secondaryButton} href="#about">
                <ClipboardCheck aria-hidden="true" />
                Review Engineering Evidence
              </a>
            </div>
            <div className={styles.heroMicrocopy}>
              <span>
                <ShieldCheck aria-hidden="true" />
                Safety-first financial infrastructure
              </span>
              <span>
                <CircleDot aria-hidden="true" />
                BTCUSDT perpetual futures
              </span>
            </div>
          </div>

          <HeroPipeline />
        </div>
        <a className={styles.scrollCue} href="#problem" aria-label="Explore Axis">
          Explore system
          <ArrowDown aria-hidden="true" />
        </a>
      </section>

      <section className={styles.problemSection} id="problem">
        <div className={styles.wrap}>
          <div className={styles.sectionHeading} data-reveal="section">
            <div>
              <p className={styles.kicker}>The Problem / Failure Surface</p>
              <h2>Why Most Trading Systems Fail</h2>
            </div>
            <p>
              Reliability breaks where intent, execution, exchange state, and
              recovery stop agreeing. Axis is engineered around those fault
              lines.
            </p>
          </div>
          <div className={styles.problemGrid}>
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <article
                  className={styles.problemItem}
                  key={problem.title}
                  data-reveal="item"
                  style={{ "--delay": `${index * 55}ms` } as CSSProperties}
                >
                  <div className={styles.problemMeta}>
                    <span>{problem.index}</span>
                    <Icon className={styles[problem.tone]} aria-hidden="true" />
                  </div>
                  <h3>{problem.title}</h3>
                  <p>{problem.body}</p>
                </article>
              );
            })}
          </div>

          <div
            className={styles.phaseMetrics}
            aria-label="Active Testnet phase metrics"
          >
            {phaseMetrics.map((metric, index) => (
              <article
                className={styles.phaseMetricCard}
                key={metric.label}
                data-reveal="item"
                style={{ "--delay": `${index * 65}ms` } as CSSProperties}
              >
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <p>{metric.subtext}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.statusSection} id="roadmap">
        <div className={`${styles.wrap} ${styles.statusLayout}`}>
          <article className={styles.statusCopy} data-reveal="section">
            <p className={styles.kicker}>Current Stage / Verified State</p>
            <h2>Technical MVP in Controlled Testnet Phase</h2>
            <p>
              WolfenSys Axis has completed a controlled testnet software/package
              acceptance checkpoint. This does not grant Binance mainnet or
              live-money execution authority.
            </p>
            <div className={styles.nextGate}>
              <Activity aria-hidden="true" />
              <span>
                <strong>Next validation gate</strong>
                Operator-run Binance testnet submit/cancel evidence
              </span>
            </div>
            <a
              className={styles.textLink}
              href="mailto:contact@wolfensys.com?subject=WolfenSys%20Axis%20Validation%20Roadmap"
            >
              Request validation roadmap
              <ArrowRight aria-hidden="true" />
            </a>
          </article>

          <div className={styles.metricsGrid} aria-label="Technical MVP metrics">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <article
                  className={styles.metricCard}
                  key={metric.value}
                  data-reveal="item"
                  style={{ "--delay": `${index * 70}ms` } as CSSProperties}
                >
                  <div className={styles.metricTopline}>
                    <span>{metric.code}</span>
                    <Icon className={styles[metric.tone]} aria-hidden="true" />
                  </div>
                  <strong>{metric.value}</strong>
                  <div>
                    <span>{metric.label}</span>
                    <small>{metric.detail}</small>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.portfolioSection} id="product-brief">
        <div className={`${styles.wrap} ${styles.familyCloud}`}>
          <div className={styles.productFamily} id="products" data-reveal="section">
            <div className={styles.blockHeading}>
              <p className={styles.kicker}>WolfenSys Systems</p>
              <h2>Product Family Suite</h2>
            </div>
            <div className={styles.productList}>
              {productSuite.map((product) => {
                const Icon = product.icon;
                return (
                  <article
                    className={`${styles.productCard} ${product.primary ? styles.productCardPrimary : ""}`}
                    key={product.title}
                  >
                    <div className={styles.productMark}>
                      <span className={styles.productNumber}>{product.index}</span>
                      <Icon className={styles[product.tone]} aria-hidden="true" />
                    </div>
                    <div>
                      <div className={styles.productCardHeading}>
                        <h3>{product.title}</h3>
                        <em
                          className={`${styles.productMaturity} ${styles[product.maturityTone]}`}
                        >
                          {product.maturity}
                        </em>
                      </div>
                      <p>{product.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className={styles.azureRoadmap} id="cloud-roadmap" data-reveal="section">
            <div className={styles.azureHeading}>
              <div className={styles.blockHeading}>
                <p className={styles.kicker}>Cloud Delivery Plan</p>
                <h2>Azure Cloud Roadmap</h2>
              </div>
              <span>Roadmap, not a production deployment claim</span>
            </div>
            <div className={styles.azureGrid}>
              {infrastructureRoadmap.map((item) => {
                const Icon = item.icon;
                return (
                  <article className={styles.azureItem} key={item.title}>
                    <div className={styles.azureRail} aria-hidden="true">
                      <div className={styles.azureMarker}>
                        <Icon className={styles[item.tone]} />
                      </div>
                    </div>
                    <div className={styles.azureContent}>
                      <div className={styles.azureTopline}>
                        <span>{item.code}</span>
                        <em
                          className={`${styles.roadmapStatus} ${styles[item.statusTone]}`}
                        >
                          {item.status}
                        </em>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.credibilitySection} id="about">
        <div className={styles.wrap}>
          <div className={styles.credibilityHeading} data-reveal="section">
            <div>
              <p className={styles.kicker}>Evidence Before Claims</p>
              <h2>Technical credibility is a product feature.</h2>
            </div>
            <p>
              Axis is built to produce sound, verifiable behavior through
              recoverable state and explicit operating boundaries.
            </p>
          </div>
          <div className={styles.credibilityGrid}>
            {credibility.map((item, index) => (
              <article
                key={item.title}
                data-reveal="item"
                style={{ "--delay": `${index * 50}ms` } as CSSProperties}
              >
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={`${styles.wrap} ${styles.ctaInner}`} data-reveal="section">
          <div className={styles.ctaSignal} aria-hidden="true">
            <Orbit />
          </div>
          <div>
            <p className={styles.kicker}>WolfenSys / Auditable Infrastructure</p>
            <h2>Building the Future of Auditable Financial Systems</h2>
            <p>
              WolfenSys is developing deterministic financial infrastructure
              with explicit risk, recovery, and authority boundaries.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a className={styles.lightButton} href="#product-brief">
              View Product Brief
              <ArrowRight aria-hidden="true" />
            </a>
            <a href="#about">
              Review Engineering Evidence
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className={styles.header}>
      <nav className={`${styles.wrap} ${styles.nav}`} aria-label="Primary navigation">
        <a className={styles.wordmark} href="#top" aria-label="WolfenSys home">
          WOLF<span>E</span>NSYS
        </a>

        <div className={styles.desktopNav}>
          <NavMenu label="Products">
            <a href="#products">Axis / Crypto Futures</a>
            <a href="#products">Base / Forex</a>
            <a href="#products">Delta / Arbitrage</a>
          </NavMenu>
          <NavMenu label="Architecture">
            <a href="#product-brief">Product Systems</a>
            <a href="#roadmap">Technical MVP</a>
            <a href="#cloud-roadmap">Azure Roadmap</a>
          </NavMenu>
          <a href="#roadmap">Roadmap</a>
          <a href="#about">Evidence</a>
          <a href="mailto:contact@wolfensys.com">Contact</a>
        </div>

        <a className={styles.headerCta} href="#product-brief">
          Product Brief
          <ArrowRight aria-hidden="true" />
        </a>

        <details className={styles.mobileMenu}>
          <summary aria-label="Open navigation">
            <Menu aria-hidden="true" />
          </summary>
          <div>
            <a href="#product-brief">Product Brief</a>
            <a href="#product-brief">Architecture</a>
            <a href="#roadmap">Technical MVP</a>
            <a href="#products">Product Family</a>
            <a href="#cloud-roadmap">Azure Roadmap</a>
            <a href="#about">Evidence</a>
            <a href="mailto:contact@wolfensys.com">Contact</a>
          </div>
        </details>
      </nav>
    </header>
  );
}

function NavMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.navMenu}>
      <button type="button" aria-haspopup="true">
        {label}
        <ChevronDown aria-hidden="true" />
      </button>
      <div className={styles.navDropdown}>{children}</div>
    </div>
  );
}

function HeroPipeline() {
  return (
    <div
      className={styles.heroPipeline}
      aria-label="WolfenSys Axis infrastructure pipeline"
      data-reveal="hero"
    >
      <HeroPipelineNode
        step="Step 01 / Input"
        title="Market Execution"
        body="Validated BTCUSDT intent and Binance USD-M Futures testnet order-routing inputs."
      />
      <HeroPipelineConnector />
      <HeroPipelineNode
        step="Step 02 / Axis Core"
        title="Deterministic Audit"
        body="Objective runtime verification logic checking for state divergence and threats."
        highlighted
      />
      <HeroPipelineConnector slow />
      <HeroPipelineNode
        step="Step 03 / Output"
        title="Restart-Safe State"
        body="Structured SQLite and JSONL evidence with reconciliation and restart-safe recovery pathways."
      />
    </div>
  );
}

function HeroPipelineNode({
  step,
  title,
  body,
  highlighted = false,
}: {
  step: string;
  title: string;
  body: string;
  highlighted?: boolean;
}) {
  return (
    <article
      className={`${styles.heroPipelineNode} ${highlighted ? styles.heroPipelineCore : ""}`}
    >
      <div className={styles.heroPipelineMeta}>
        <span
          className={`${styles.heroPipelineStatus} ${highlighted ? styles.heroPipelineStatusActive : ""}`}
          aria-hidden="true"
        />
        <span>{step}</span>
      </div>
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  );
}

function HeroPipelineConnector({ slow = false }: { slow?: boolean }) {
  return (
    <div
      className={`${styles.heroPipelineConnector} ${slow ? styles.heroPipelineConnectorSlow : ""}`}
      aria-hidden="true"
    >
      <i />
    </div>
  );
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerInner}`}>
        <a className={styles.wordmark} href="#top" aria-label="WolfenSys home">
          WOLF<span>E</span>NSYS
        </a>
        <span>&copy; 2026 WolfenSys. All rights reserved.</span>
        <div className={styles.footerContact}>
          <a href="mailto:contact@wolfensys.com">
            <Mail aria-hidden="true" />
            contact@wolfensys.com
          </a>
          <a
            href="https://github.com/mpaulprosper"
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/paul-prosper-mbonimpa/"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
