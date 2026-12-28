import { ProjectId } from "../data/portfolio";

interface ProjectVisualProps {
  projectId: ProjectId;
  compact?: boolean;
}

export function ProjectVisual({ projectId, compact = false }: ProjectVisualProps) {
  if (projectId === "ledgerflow") {
    return (
      <div
        className={`pv-frame pv-ledgerflow ${compact ? "pv-compact" : ""}`}
        aria-hidden="true"
      >
        <div className="pv-chrome">
          <div className="pv-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="pv-url">ledgerflow.app / review</span>
          <span className="pv-pill">Next.js · Prisma</span>
        </div>

        <div className="pv-body">
          <div className="pv-kpi-row">
            <div className="pv-kpi">
              <small>Math Gate</small>
              <strong className="pv-accent">±0.02</strong>
            </div>
            <div className="pv-kpi">
              <small>Ledger</small>
              <strong>Debit=Credit</strong>
            </div>
            <div className="pv-kpi">
              <small>Currencies</small>
              <strong>USD · EUR</strong>
            </div>
          </div>

          <div className="pv-table">
            <div className="pv-table-head">
              <span>Document</span>
              <span>Status</span>
              <span>Account</span>
            </div>
            <div className="pv-table-row">
              <span className="pv-mono">Vercel Inc. · $43.20</span>
              <span className="pv-badge-ok">Verified</span>
              <span className="pv-mono">5300 SaaS</span>
            </div>
            <div className="pv-table-row">
              <span className="pv-mono">Office Depot · $95.72</span>
              <span className="pv-badge-info">Math Flag</span>
              <span className="pv-mono">Review</span>
            </div>
            <div className="pv-table-row">
              <span className="pv-mono">Hetzner GmbH · €34.51</span>
              <span className="pv-badge-blue">Posted</span>
              <span className="pv-mono">2100 Card</span>
            </div>
          </div>

          <div className="pv-schema">
            <span>Upload</span>
            <span>→</span>
            <span>Gemini / Mock</span>
            <span>→</span>
            <span>Decimal Check</span>
            <span>→</span>
            <span>Double-Entry</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "fixnear") {
    return (
      <div
        className={`pv-frame pv-fixnear ${compact ? "pv-compact" : ""}`}
        aria-hidden="true"
      >
        <div className="pv-chrome">
          <div className="pv-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="pv-url">fixnear-mu.vercel.app</span>
          <span className="pv-pill">Spring Boot · React</span>
        </div>

        <div className="pv-body">
          <div className="pv-kpi-row">
            <div className="pv-kpi">
              <small>Dashboards</small>
              <strong className="pv-accent">3 Roles</strong>
            </div>
            <div className="pv-kpi">
              <small>Language</small>
              <strong>EN / বাংলা</strong>
            </div>
            <div className="pv-kpi">
              <small>Media</small>
              <strong>GridFS</strong>
            </div>
          </div>

          <div className="pv-table">
            <div className="pv-table-head">
              <span>Ticket</span>
              <span>Status</span>
              <span>SLA</span>
            </div>
            <div className="pv-table-row">
              <span className="pv-mono">FX-1042 · Streetlight</span>
              <span className="pv-badge-ok">Resolved</span>
              <span className="pv-mono">On time</span>
            </div>
            <div className="pv-table-row">
              <span className="pv-mono">FX-1049 · Road Repair</span>
              <span className="pv-badge-blue">Assigned</span>
              <span className="pv-mono">14h left</span>
            </div>
            <div className="pv-table-row">
              <span className="pv-mono">FX-1051 · Drainage</span>
              <span className="pv-badge-info">In Review</span>
              <span className="pv-mono">24h target</span>
            </div>
          </div>

          <div className="pv-schema">
            <span>Citizen</span>
            <span>→</span>
            <span>JWT API</span>
            <span>→</span>
            <span>Worker</span>
            <span>→</span>
            <span>Admin SLA</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "evcharge") {
    return (
      <div
        className={`pv-frame pv-evcharge ${compact ? "pv-compact" : ""}`}
        aria-hidden="true"
      >
        <div className="pv-chrome">
          <div className="pv-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="pv-url">evcharge.ops / dashboard</span>
          <span className="pv-pill">Tomcat · MySQL</span>
        </div>

        <div className="pv-body">
          <div className="pv-kpi-row">
            <div className="pv-kpi">
              <small>Free Ports</small>
              <strong className="pv-accent">2 / 3</strong>
            </div>
            <div className="pv-kpi">
              <small>Queue</small>
              <strong>#1 FIFO</strong>
            </div>
            <div className="pv-kpi">
              <small>Tariff</small>
              <strong>14.50/kWh</strong>
            </div>
          </div>

          <div className="pv-port-grid">
            <div className="pv-port pv-port-free">
              <div className="pv-port-head">
                <span className="pv-mono">MG-P1</span>
                <span className="pv-badge-ok">Available</span>
              </div>
              <small>AC 7 kW · Ready</small>
            </div>
            <div className="pv-port pv-port-res">
              <div className="pv-port-head">
                <span className="pv-mono">MG-P2</span>
                <span className="pv-badge-info">Reserved</span>
              </div>
              <small>DC 50 kW · KA-01-EV</small>
            </div>
            <div className="pv-port pv-port-chg">
              <div className="pv-port-head">
                <span className="pv-mono">MG-P3</span>
                <span className="pv-badge-blue">Charging</span>
              </div>
              <small>DC 150 kW · 18.4 kWh</small>
            </div>
          </div>

          <div className="pv-schema">
            <span>stations</span>
            <span>→</span>
            <span>chargers</span>
            <span>→</span>
            <span>charging_sessions</span>
            <span>·</span>
            <span>FOR UPDATE</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "fitgo") {
    return (
      <div
        className={`pv-frame pv-fitgo ${compact ? "pv-compact" : ""}`}
        aria-hidden="true"
      >
        <div className="pv-chrome">
          <div className="pv-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="pv-url">fitgo.app / workspace</span>
          <span className="pv-pill">Java · SQL</span>
        </div>

        <div className="pv-body">
          <div className="pv-kpi-row">
            <div className="pv-kpi">
              <small>Manual Effort</small>
              <strong className="pv-accent">-49%</strong>
            </div>
            <div className="pv-kpi">
              <small>Operations</small>
              <strong>CRUD</strong>
            </div>
            <div className="pv-kpi">
              <small>Database</small>
              <strong>3NF SQL</strong>
            </div>
          </div>

          <div className="pv-table">
            <div className="pv-table-head">
              <span>Module</span>
              <span>Status</span>
              <span>Action</span>
            </div>
            <div className="pv-table-row">
              <span>Workout Logs</span>
              <span className="pv-badge-ok">Synced</span>
              <span className="pv-mono">SELECT / PUT</span>
            </div>
            <div className="pv-table-row">
              <span>Grocery Inventory</span>
              <span className="pv-badge-ok">Normalized</span>
              <span className="pv-mono">INSERT / DEL</span>
            </div>
            <div className="pv-table-row">
              <span>Mobile Dashboard</span>
              <span className="pv-badge-info">Responsive</span>
              <span className="pv-mono">HTML / CSS / JS</span>
            </div>
          </div>

          <div className="pv-schema">
            <span>users</span>
            <span>→</span>
            <span>workouts</span>
            <span>→</span>
            <span>groceries</span>
            <span>→</span>
            <span>records</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`pv-frame pv-shopify ${compact ? "pv-compact" : ""}`}
      aria-hidden="true"
    >
      <div className="pv-chrome">
        <div className="pv-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="pv-url">graharatna.theme / product.liquid</span>
        <span className="pv-pill pv-pill-warm">Shopify</span>
      </div>

      <div className="pv-body">
        <div className="pv-store-layout">
          <div className="pv-store-main">
            <div className="pv-store-nav">
              <span className="pv-store-logo">GRAHARATNA</span>
              <div className="pv-store-links">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="pv-store-grid">
              <div className="pv-product-media">
                <div className="pv-media-ring" />
                <span>section/hero-product</span>
              </div>
              <div className="pv-product-info">
                <div className="pv-line pv-line-lg" />
                <div className="pv-line pv-line-sm" />
                <div className="pv-line pv-line-md" />
                <div className="pv-store-btn">Modular CTA Block</div>
              </div>
            </div>
          </div>

          <div className="pv-store-mobile">
            <div className="pv-notch" />
            <div className="pv-mobile-card" />
            <div className="pv-line pv-line-sm" />
            <div className="pv-mobile-btn" />
          </div>
        </div>

        <div className="pv-metrics-strip">
          <span>
            <strong>95%</strong> pages optimized
          </span>
          <span>
            <strong>~6 hrs/wk</strong> saved
          </span>
          <span>
            <strong>Liquid</strong> reusable blocks
          </span>
        </div>
      </div>
    </div>
  );
}
