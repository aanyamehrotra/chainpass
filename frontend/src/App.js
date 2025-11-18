import './App.css';

const features = [
  {
    title: 'Role-Based Access',
    description:
      'Admins, security guards, and users each have tailored dashboards and permissions enforced by Firebase Auth.',
    badge: 'Auth',
  },
  {
    title: 'Digital QR Badges',
    description:
      'Instantly create tamper-proof QR passes linked to user identities and expiration rules.',
    badge: 'Badge',
  },
  {
    title: 'Real-Time Validation',
    description:
      'Security staff scan QR codes; backend verifies signature via Express & Prisma before granting entry.',
    badge: 'Security',
  },
  {
    title: 'Access Logs',
    description:
      'Every scan writes to PlanetScale with timestamp, device, and guard ID for audit trails.',
    badge: 'Logs',
  },
];

const architectureSteps = [
  'React frontend renders dashboards, QR scanner, and admin tools.',
  'Express backend exposes REST API secured with Firebase JWT middleware.',
  'Prisma ORM persists badge + log data to PlanetScale (MySQL).',
  'CI deploys frontend to Vercel, backend to Render/Railway.',
];

const roles = [
  {
    role: 'Admin',
    actions: [
      'Approve or revoke user badges',
      'View organization-wide scan logs',
      'Manage guard access',
    ],
  },
  {
    role: 'Security Guard',
    actions: [
      'Scan QR codes at entry',
      'Validate badge authenticity',
      'Flag suspicious attempts',
    ],
  },
  {
    role: 'User',
    actions: ['Generate personal badge', 'View access history', 'Update profile'],
  },
];

function App() {
  return (
    <div className="app">
      <header className="hero blur-surface">
        <div>
          <p className="eyebrow">Project Proposal</p>
          <h1>ChainPass — Secure Digital Access Badge System</h1>
          <p className="subtitle">
            Replace fragile plastic IDs with QR-powered, Firebase-authenticated badges.
            Built for offices, campuses, and co-working hubs that need auditable,
            real-time access control.
          </p>
          <div className="cta-group">
            <button className="button primary">View Prototype</button>
            <button className="button ghost">Download Proposal</button>
          </div>
        </div>
        <div className="stats-card blur-surface">
          <h3>Deployment Targets</h3>
          <ul>
            <li>
              <span>Frontend</span>
              <strong>Vercel / Netlify</strong>
            </li>
            <li>
              <span>Backend</span>
              <strong>Render / Railway</strong>
            </li>
            <li>
              <span>Database</span>
              <strong>PlanetScale (MySQL)</strong>
            </li>
          </ul>
        </div>
      </header>

      <section className="section architecture">
        <h2>System Architecture</h2>
        <p>
          ChainPass follows a straightforward HTTP flow: React → Express API → PlanetScale.
          Firebase Authentication guards every request and issues signed JWT tokens that
          the backend validates before executing Prisma queries.
        </p>
        <ol>
          {architectureSteps.map((step, index) => (
            <li key={index}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section features">
        <div className="section-header">
          <h2>Key Features</h2>
          <p>Roadmap-ready capabilities aligned with the proposal.</p>
        </div>
        <div className="grid">
          {features.map((feature) => (
            <article key={feature.title} className="card blur-surface">
              <div className="badge">{feature.badge}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section roles">
        <h2>Personas & Permissions</h2>
        <div className="grid three">
          {roles.map((role) => (
            <article key={role.role} className="card">
              <h3>{role.role}</h3>
              <ul>
                {role.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section form">
        <div>
          <h2>Sample Badge Workflow</h2>
          <p>
            Prototype interaction demonstrating how a user creates a digital badge.
            Backed by Prisma models (<code>User</code>, <code>Pass</code>, <code>Log</code>)
            and secured via Firebase Authentication tokens.
          </p>
          <form className="badge-form blur-surface">
            <label>
              Full Name
              <input type="text" placeholder="Aanya Mehrotra" />
            </label>
            <label>
              Role
              <select>
                <option>User</option>
                <option>Security Guard</option>
                <option>Admin</option>
              </select>
            </label>
            <label>
              Expiration Date
              <input type="date" />
            </label>
            <button type="button" className="button primary">
              Generate Badge Preview
            </button>
          </form>
        </div>
        <div className="badge-preview blur-surface">
          <p className="eyebrow">Preview</p>
          <h3>Access Badge</h3>
          <div className="qr-placeholder">QR</div>
          <ul>
            <li>
              <span>User</span>
              <strong>ChainPass Demo</strong>
            </li>
            <li>
              <span>Role</span>
              <strong>Security Guard</strong>
            </li>
            <li>
              <span>Status</span>
              <strong>Active</strong>
            </li>
          </ul>
        </div>
      </section>

      <section className="section table">
        <h2>API Overview</h2>
        <table>
          <thead>
            <tr>
              <th>Endpoint</th>
              <th>Method</th>
              <th>Description</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>/api/pass/create</td>
              <td>POST</td>
              <td>Generate a digital access pass</td>
              <td>Authenticated User</td>
            </tr>
            <tr>
              <td>/api/pass/verify</td>
              <td>POST</td>
              <td>Validate a QR scan via backend</td>
              <td>Security Guard</td>
            </tr>
            <tr>
              <td>/api/admin/pass/:id</td>
              <td>PUT</td>
              <td>Enable or disable a user pass</td>
              <td>Admin</td>
            </tr>
            <tr>
              <td>/api/logs</td>
              <td>GET</td>
              <td>View access logs</td>
              <td>Admin</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="section callout blur-surface">
        <div>
          <h2>Next Steps</h2>
          <p>
            Configure Firebase Authentication, finalize Prisma schema, then wire the
            React UI to live APIs. When ready, deploy to Vercel + Render, connect PlanetScale,
            and run end-to-end auth + QR verification tests.
          </p>
        </div>
        <button className="button primary">Open Deployment Checklist</button>
      </section>

      <footer>
        <p>ChainPass • Secure Digital Access Badge System</p>
        <small>Copyright © {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}

export default App;
