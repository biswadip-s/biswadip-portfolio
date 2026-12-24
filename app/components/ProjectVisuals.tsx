import { ProjectId } from "../data/portfolio";

interface ProjectVisualProps {
  projectId: ProjectId;
  compact?: boolean;
}

export function ProjectVisual({ projectId, compact = false }: ProjectVisualProps) {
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
