import React from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

export default function AdminPage() {
  return (
    <div className="app-container">
      <Sidebar />
      <Header title="Kinetic Eco-System" />
      <main className="main-content">
        <div className="grid-stats">
          <div className="card">
            <span className="card-label">Total Global Stock</span>
            <div className="card-value">
              <span>1,240</span>
              <span className="card-delta">
                <span className="material-symbols-outlined" style={{ fontSize: '1em' }}>trending_up</span> 4%
              </span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '75%' }}></div></div>
          </div>
          <div className="card">
            <span className="card-label">Active Dealers</span>
            <div className="card-value">
              <span>42</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--outline)' }}>Globally Verified</span>
            </div>
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>+39 more...</span>
            </div>
          </div>
          <div className="card">
            <span className="card-label">Monthly Sales</span>
            <div className="card-value">
              <span>854</span>
              <span className="card-delta">
                <span className="material-symbols-outlined" style={{ fontSize: '1em' }}>arrow_upward</span> 12%
              </span>
            </div>
            <p style={{ fontSize: '0.65rem', color: 'var(--outline)', marginTop: '8px' }}>Performance vs last month</p>
          </div>
          <div className="card error-card">
            <span className="card-label">Critical Stock Alerts</span>
            <div className="card-value">
              <span>3</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>Dealers Offline</span>
            </div>
            <button style={{ marginTop: '16px', background: 'transparent', border: 'none', color: 'var(--error)', fontWeight: 700, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              VIEW DETAILS <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
            </button>
          </div>
        </div>

        <div className="grid-main">
          <section>
            <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
              <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h2>Dealer Stock Health</h2>
                  <p>Real-time inventory distribution across key regions.</p>
                </div>
                <button className="btn btn-primary" style={{ backgroundColor: 'transparent', color: 'var(--primary)', boxShadow: 'none' }}>
                  <span className="material-symbols-outlined">filter_list</span> Filter
                </button>
              </div>
              <div className="data-table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Dealer Name</th>
                      <th>Location</th>
                      <th>Inventory</th>
                      <th>Health</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Dealer One</strong></td>
                      <td style={{ color: 'var(--outline)' }}>Addis Abeba. ET</td>
                      <td>142 Units</td>
                      <td>
                        <div className="progress-bar"><div className="progress-fill" style={{ width: '100%', backgroundColor: 'var(--secondary)' }}></div></div>
                      </td>
                      <td><span className="badge stable">STABLE</span></td>
                    </tr>
                    <tr>
                      <td><strong>Dealer Two</strong></td>
                      <td style={{ color: 'var(--outline)' }}>Adama. ET</td>
                      <td>88 Units</td>
                      <td>
                        <div className="progress-bar"><div className="progress-fill" style={{ width: '60%' }}></div></div>
                      </td>
                      <td><span className="badge medium">MEDIUM</span></td>
                    </tr>
                    <tr>
                      <td><strong>Dealer Three</strong></td>
                      <td style={{ color: 'var(--outline)' }}>Hawassa. ET</td>
                      <td>12 Units</td>
                      <td>
                        <div className="progress-bar"><div className="progress-fill" style={{ width: '15%', backgroundColor: 'var(--error)' }}></div></div>
                      </td>
                      <td><span className="badge critical">CRITICAL</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div className="section-header">
                <h2>Best Selling Models</h2>
              </div>
              <div className="chart-bars">
                <div className="chart-col">
                  <div className="chart-bar-bg">
                    <div className="chart-fill primary-fill" style={{ height: '85%' }}></div>
                    <span className="chart-label" style={{ color: 'var(--primary)' }}>85% Share</span>
                  </div>
                  <h3>S1</h3>
                  <p>Performance Class</p>
                </div>
                <div className="chart-col">
                  <div className="chart-bar-bg">
                    <div className="chart-fill secondary-fill" style={{ height: '55%' }}></div>
                    <span className="chart-label" style={{ color: 'var(--secondary)' }}>55% Share</span>
                  </div>
                  <h3>FV</h3>
                  <p>Sustainable Touring</p>
                </div>
                <div className="chart-col">
                  <div className="chart-bar-bg">
                    <div className="chart-fill tertiary-fill" style={{ height: '35%' }}></div>
                    <span className="chart-label" style={{ color: 'var(--tertiary)' }}>35% Share</span>
                  </div>
                  <h3>FS 3000</h3>
                  <p>Urban Agility</p>
                </div>
              </div>
            </div>
          </section>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div className="card" style={{ backgroundColor: '#071e27', color: 'white', overflow: 'hidden', position: 'relative' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--error)' }}>warning</span> Low Stock Alerts
              </h2>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '12px', height: 'fit-content' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--error)' }}>store</span>
                </div>
                <div>
                  <h3 style={{ fontSize: '0.875rem', marginBottom: '4px' }}>Addis Abeba Volt Hub</h3>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '12px' }}>Only 12 units remaining. Last order: 18 days ago.</p>
                  <button className="btn btn-error" style={{ fontSize: '0.75rem', padding: '8px 16px' }}>INITIATE TRANSFER</button>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '0.75rem', color: 'var(--tertiary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>Featured Fleet Unit</h3>
              <div style={{ width: '100%', height: '280px', backgroundColor: 'var(--surface-dim)', borderRadius: '16px', marginBottom: '24px', overflow: 'hidden' }}>
                <img src="/4.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)' }}>MODEL ID</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>K3</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)' }}>LOCATED</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>Hawassa Distribution</span>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <span className="material-symbols-outlined">map</span> TRACK LIVE POSITION
              </button>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
