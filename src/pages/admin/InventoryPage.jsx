import React from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

export default function InventoryPage() {
  return (
    <div className="app-container">
      <Sidebar />
      <Header title="Kinetic Eco-System | Inventory Dashboard" />
      <main className="main-content">

        {/* View Controls & Action Bar */}
        <section style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>Filter by Dealer</label>
              <select style={{ backgroundColor: 'var(--surface-container-highest)', border: 'none', borderRadius: '12px', padding: '12px 16px', fontSize: '0.875rem', fontWeight: 500, minWidth: '200px' }}>
                <option>All Regional Dealers</option>
                <option>Addis Abeba Hub</option>
                <option>Adama Branch</option>
                <option>Hawassa Port</option>
                <option>Bahir Dar Center</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>Filter by Model</label>
              <select style={{ backgroundColor: 'var(--surface-container-highest)', border: 'none', borderRadius: '12px', padding: '12px 16px', fontSize: '0.875rem', fontWeight: 500, minWidth: '180px' }}>
                <option>All Models</option>
                <option>S1 Performance</option>
                <option>FV Touring</option>
                <option>FS 3000 Urban</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>Stock Status</label>
              <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--surface-container-low)', borderRadius: '12px', padding: '4px' }}>
                <button style={{ padding: '8px 16px', backgroundColor: 'var(--primary)', color: 'white', fontSize: '0.75rem', fontWeight: 700, borderRadius: '8px', border: 'none', cursor: 'pointer' }}>All</button>
                <button style={{ padding: '8px 16px', backgroundColor: 'transparent', color: 'var(--on-surface-variant)', fontSize: '0.75rem', fontWeight: 700, borderRadius: '8px', border: 'none', cursor: 'pointer' }}>Warning</button>
                <button style={{ padding: '8px 16px', backgroundColor: 'transparent', color: 'var(--on-surface-variant)', fontSize: '0.75rem', fontWeight: 700, borderRadius: '8px', border: 'none', cursor: 'pointer' }}>Critical</button>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button className="btn" style={{ backgroundColor: 'transparent', border: '1px solid rgba(193,198,215,0.3)', color: 'var(--primary)', padding: '12px 20px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>download</span> Export CSV
            </button>
            <button className="btn btn-primary" style={{ padding: '12px 24px', boxShadow: '0 8px 16px rgba(0,88,188,0.2)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>swap_horiz</span> Transfer Stock
            </button>
          </div>
        </section>

        {/* KPI Bento Grid */}
        <section className="grid-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '40px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--primary)', backgroundColor: 'var(--primary-fixed)', padding: '8px', borderRadius: '8px' }}>inventory_2</span>
              <span style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '0.75rem' }}>+12%</span>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>Total Units</p>
              <h3 style={{ fontSize: '1.875rem', fontWeight: 800, marginTop: '4px' }}>1,482</h3>
            </div>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--secondary)', backgroundColor: 'var(--secondary-container)', padding: '8px', borderRadius: '8px' }}>check_circle</span>
              <span style={{ color: 'var(--on-surface-variant)', fontWeight: 700, fontSize: '0.75rem' }}>88%</span>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>Healthy Stock</p>
              <h3 style={{ fontSize: '1.875rem', fontWeight: 800, marginTop: '4px' }}>1,310</h3>
            </div>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--error)', backgroundColor: 'var(--error-container)', padding: '8px', borderRadius: '8px' }}>warning</span>
              <span style={{ color: 'var(--error)', fontWeight: 700, fontSize: '0.75rem' }}>High Risk</span>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>Low Stock Alerts</p>
              <h3 style={{ fontSize: '1.875rem', fontWeight: 800, marginTop: '4px' }}>42</h3>
            </div>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--tertiary)', backgroundColor: 'var(--tertiary-fixed)', padding: '8px', borderRadius: '8px' }}>local_shipping</span>
              <span style={{ color: 'var(--on-surface-variant)', fontWeight: 700, fontSize: '0.75rem' }}>Active</span>
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--outline-variant)' }}>In Transit</p>
              <h3 style={{ fontSize: '1.875rem', fontWeight: 800, marginTop: '4px' }}>124</h3>
            </div>
          </div>
        </section>

        {/* Data Table */}
        <section className="card" style={{ padding: 0 }}>
          <div style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--surface-container-low)' }}>
            <div>
              <h4 style={{ fontSize: '1.125rem', fontWeight: 800 }}>Active Inventory Log</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)' }}>Real-time status of all units across the dealer network.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--surface-container-low)', padding: '8px 16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', marginLeft: '-8px' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid white', backgroundColor: 'var(--primary)', color: 'white', fontSize: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginLeft: '-8px' }}>5</div>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid white', backgroundColor: 'var(--secondary)', color: 'white', fontSize: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginLeft: '-8px' }}>12</div>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid white', backgroundColor: 'var(--tertiary)', color: 'white', fontSize: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, marginLeft: '-8px' }}>8</div>
              </div>
              <span style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--on-surface-variant)', letterSpacing: '-0.02em' }}>Active Transfers</span>
            </div>
          </div>

          <div className="data-table-container">
            <table className="data-table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead style={{ backgroundColor: 'rgba(230,246,255,0.5)' }}>
                <tr>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Model Details</th>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>VIN / Serial</th>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Dealer Location</th>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Arrival Date</th>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Stock Level</th>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)' }}>Status</th>
                  <th style={{ padding: '16px 32px', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ transition: 'background-color 0.2s', cursor: 'pointer', borderBottom: '1px solid var(--surface-container-low)' }}>
                  <td style={{ padding: '20px 32px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--surface-container-highest)', borderRadius: '12px', overflow: 'hidden' }}>
                        <img src="/S1 Black.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>S1 Performance</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Standard Edition</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '20px 32px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', fontWeight: 500, color: 'var(--tertiary)' }}>SN-9981-L90</span>
                  </td>
                  <td style={{ padding: '20px 32px' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Addis Abeba Hub</p>
                    <p style={{ fontSize: '0.625rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase' }}>Central Region</p>
                  </td>
                  <td style={{ padding: '20px 32px', fontSize: '0.875rem', fontWeight: 500 }}>Oct 12, 2023</td>
                  <td style={{ padding: '20px 32px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ flex: 1, minWidth: '96px', height: '6px', backgroundColor: 'var(--surface-container-highest)', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: '85%', height: '100%', backgroundColor: 'var(--secondary)', borderRadius: '999px' }}></div>
                      </div>
                      <span style={{ fontSize: '0.625rem', fontWeight: 700 }}>85%</span>
                    </div>
                  </td>
                  <td style={{ padding: '20px 32px' }}>
                    <span className="badge secondary">Good</span>
                  </td>
                  <td style={{ padding: '20px 32px', textAlign: 'right' }}>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--on-surface-variant)', cursor: 'pointer', padding: '8px' }}>
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>

                <tr style={{ transition: 'background-color 0.2s', cursor: 'pointer', borderBottom: '1px solid var(--surface-container-low)' }}>
                  <td style={{ padding: '20px 32px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--surface-container-highest)', borderRadius: '12px', overflow: 'hidden' }}>
                        <img src="/fs3000 1.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>FS 3000 Urban</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Off-road Peak</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '20px 32px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', fontWeight: 500, color: 'var(--tertiary)' }}>SN-4421-R02</span>
                  </td>
                  <td style={{ padding: '20px 32px' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Hawassa Port</p>
                    <p style={{ fontSize: '0.625rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase' }}>Southern Region</p>
                  </td>
                  <td style={{ padding: '20px 32px', fontSize: '0.875rem', fontWeight: 500 }}>Nov 04, 2023</td>
                  <td style={{ padding: '20px 32px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ flex: 1, minWidth: '96px', height: '6px', backgroundColor: 'var(--surface-container-highest)', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ width: '20%', height: '100%', backgroundColor: 'var(--error)', borderRadius: '999px' }}></div>
                      </div>
                      <span style={{ fontSize: '0.625rem', fontWeight: 700 }}>20%</span>
                    </div>
                  </td>
                  <td style={{ padding: '20px 32px' }}>
                    <span className="badge critical">Critical</span>
                  </td>
                  <td style={{ padding: '20px 32px', textAlign: 'right' }}>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--on-surface-variant)', cursor: 'pointer', padding: '8px' }}>
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ padding: '16px 32px', backgroundColor: 'rgba(230,246,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--surface-container-low)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--on-surface-variant)' }}>Showing 4 of 1,482 units</span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'var(--on-surface-variant)' }}><span className="material-symbols-outlined">chevron_left</span></button>
              <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--primary)', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'white', fontWeight: 700, fontSize: '0.75rem' }}>1</button>
              <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'var(--on-surface-variant)', fontWeight: 700, fontSize: '0.75rem' }}>2</button>
              <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', color: 'var(--on-surface-variant)' }}><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
