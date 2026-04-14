import React from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

export default function AnalyticsPage() {
  return (
    <div className="app-container">
      <Sidebar />
      <Header title="Kinetic Eco-System | Analytics & Insights" />
      <main className="main-content">

        {/* Insights Dashboard Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

          {/* Hero Stats Row */}
          <div className="grid-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <div className="card" style={{ padding: '24px' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Fleet Health</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                <h3 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--on-surface)' }}>98.4%</h3>
                <span style={{ color: 'var(--secondary)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', paddingBottom: '4px' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '0.75rem' }}>trending_up</span> 2.1%
                </span>
              </div>
            </div>
            <div className="card" style={{ padding: '24px' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Total Sales (YTD)</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                <h3 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--on-surface)' }}>$12.8M</h3>
                <span style={{ color: 'var(--secondary)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', paddingBottom: '4px' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '0.75rem' }}>trending_up</span> 14%
                </span>
              </div>
            </div>
            <div className="card" style={{ padding: '24px' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Active Dealers</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                <h3 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--on-surface)' }}>412</h3>
                <span style={{ color: 'var(--error)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', paddingBottom: '4px' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '0.75rem' }}>trending_down</span> 0.4%
                </span>
              </div>
            </div>
            <div className="card" style={{ padding: '24px', backgroundColor: 'var(--primary-container)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'relative', zIndex: 10 }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Eco Impact</p>
                <h3 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'white' }}>4.2kT</h3>
                <p style={{ fontSize: '0.625rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700, marginTop: '4px' }}>CO2 EMISSIONS SAVED</p>
              </div>
              <span className="material-symbols-outlined" style={{ position: 'absolute', right: '-16px', bottom: '-16px', fontSize: '10rem', color: 'rgba(255,255,255,0.1)' }}>eco</span>
            </div>
          </div>

          {/* Main Chart Section: Sales vs Imports */}
          <div className="card" style={{ padding: '32px', backgroundColor: 'var(--surface-container-low)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--on-surface)', letterSpacing: '-0.02em' }}>Sales vs. Imports</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--outline)' }}>Market performance over the last 12 fiscal months</p>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--primary)' }}></span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>Actual Sales</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--surface-container-highest)' }}></span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>Units Imported</span>
                </div>
              </div>
            </div>

            {/* Chart Area Mock */}
            <div style={{ height: '320px', width: '100%', display: 'flex', alignItems: 'flex-end', gap: '8px', padding: '0 16px' }}>
              {['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((month, i) => {
                const heightPrimary = [60, 70, 65, 80, 75, 90, 95, 85, 95, 75, 60, 40][i];
                const heightBg = [40, 45, 50, 60, 55, 70, 75, 80, 85, 90, 95, 100][i];
                return (
                  <div key={month} style={{ flex: 1, backgroundColor: 'var(--surface-container-highest)', borderRadius: '8px 8px 0 0', height: `${heightBg}%`, position: 'relative', transition: 'all 0.3s' }}>
                    <div style={{ position: 'absolute', bottom: 0, width: '100%', backgroundColor: 'var(--primary)', borderRadius: '8px 8px 0 0', height: `${heightPrimary}%`, opacity: 0.8, transition: 'all 0.3s' }}></div>
                    <p style={{ position: 'absolute', bottom: '-24px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>{month}</p>
                  </div>
                );
              })}
            </div>
            <div style={{ height: '24px' }}></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {/* Sales by Region */}
            <div className="card" style={{ gridColumn: 'span 2', padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Regional Market Density</h4>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                  VIEW FULL MAP <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>chevron_right</span>
                </button>
              </div>
              <div style={{ width: '100%', height: '300px', backgroundColor: 'var(--surface-container-low)', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
                <img src="/ethio.png" style={{ width: '95%', height: '95%', objectFit: 'cover', opacity: 0.2, filter: 'grayscale(1)' }} />
                <div style={{ position: 'absolute', inset: 0, padding: '32px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', gap: '160px', paddingLeft: '130px' }}>
                    <div className="card" style={{ padding: '12px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', border: '1px solid white' }}>
                      <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>Bahir Dar</p>
                      <p style={{ fontSize: '0.875rem', fontWeight: 900 }}>4,210 Units</p>
                    </div>
                    <div className="card" style={{ padding: '12px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', border: '1px solid white', marginTop: '48px' }}>
                      <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>DIRE DAWA</p>
                      <p style={{ fontSize: '0.875rem', fontWeight: 900 }}>2,840 Units</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', paddingLeft: '280px' }}>
                    <div className="card" style={{ padding: '16px', backgroundColor: 'var(--primary)', color: 'white', transform: 'scale(1.1)', boxShadow: '0 20px 40px rgba(0,88,188,0.3)' }}>
                      <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>ADDIS ABABA (HQ)</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 900 }}>8,920 Units</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Insights & Recommendations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="card" style={{ backgroundColor: 'var(--secondary-container)', padding: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--secondary)' }}>auto_awesome</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--on-secondary-container)' }}>Import Recommendation</span>
                  </div>
                  <p style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--on-secondary-container)', lineHeight: 1.4, marginBottom: '16px' }}>
                    Suggest ordering 200 units of Volt-X based on current 15% WoW growth in the SEA market.
                  </p>
                  <button style={{ backgroundColor: 'var(--secondary)', color: 'white', padding: '8px 16px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                    EXECUTE ORDER
                  </button>
                </div>
                <div style={{ position: 'absolute', right: '-48px', bottom: '-48px', width: '128px', height: '128px', backgroundColor: 'rgba(27,109,36,0.1)', borderRadius: '50%' }}></div>
              </div>

              <div className="card" style={{ backgroundColor: 'var(--surface-container-highest)', padding: '24px', flex: 1 }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, marginBottom: '16px' }}>Inventory Turnover Rate</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ width: '96px', height: '96px', borderRadius: '50%', border: '10px solid var(--primary)', borderTopColor: 'var(--outline-variant)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 900 }}>4.2x</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 700 }}>High Efficiency</p>
                    <p style={{ fontSize: '0.625rem', color: 'var(--outline)' }}>Stock cycling every 86 days average across all regions.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>K3</span>
                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--secondary)' }}>6.8x</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--surface-container-low)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ width: '85%', height: '100%', backgroundColor: 'var(--secondary)' }}></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>FS 3000</span>
                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--primary)' }}>3.1x</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--surface-container-low)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ width: '45%', height: '100%', backgroundColor: 'var(--primary)' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Leaderboard */}
          <div className="card" style={{ padding: '32px', backgroundColor: 'var(--surface-container-low)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 900 }}>Dealer Performance Leaderboard</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--outline)' }}>Top performing partners based on quarterly target attainment</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ padding: '8px 16px', backgroundColor: 'var(--surface-container-highest)', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, border: 'none' }}>Q2 2024</button>
                <button style={{ padding: '8px 16px', backgroundColor: 'var(--surface-container-lowest)', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, border: 'none', color: 'var(--outline)' }}>Export List</button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
              {[
                { rank: '01', name: 'Dealer one', metric: '142% Target Met', rev: '$2.4M', stock: '124 Units', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALtYuKvr6h3ziLn_s76AYWP3WD4a11EKP_FabwAlqJZYv-i-7mB5OZnEsh5uPEa4QrDfThE1HpqoR18rlYgOpTz0HNm6CpM79ztkbMB0ynJ6VyCJ40mvJSysf381eNw72bj87OR0dxn_x6rJpPwWenwkPdpbCvUK4BrikMCDge402G2m3yOfj7JxyVsKBHRCWI0grjIrcb9VoNLuyNRfTVWfmBaf7ICGKTDHEMgEmEwWqprWG2ac9tQ3o7nBAHFQpMZZf_lEFP69Y' },
                { rank: '02', name: 'Dealer two', metric: '118% Target Met', rev: '$1.9M', stock: '86 Units', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7DbhCWo4IQKAkluWB3EAHBjJcFpI5ZeSvdK7_TpUv2mvIBkfbzcYJt8xHmKgyfSQMiBL-yB47TdQ6ycamfmOVoZqFYGdxQEjTHQaupb2RAWTfaqvPLmqTo1mk5orRjHOOGxoke1I5zdJo4DPewCY1rTSGWfCmEx5racZWPqhpVb21-0PUJHUxchc5G4SwBU6sFZsZXMIkp6vncjlMhuLHLzsUySbjOjvdhrfuC5ZMexfHhl7esOyFOIrjkAV6zDVMVx2MRA2vyTY' },
                { rank: '03', name: 'Dealer three', metric: '112% Target Met', rev: '$1.7M', stock: '92 Units', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr12NQmVZmeM3kIq3On6TOFCv-4hmL0QrfdOKnBnXb_SNMWQ_3_7rYUp-4R4x-_7dBRyFXxBcdRPYV2yq9eThcINnn4AvW8vs3oIkK4fjI0Y6BaTh-gzBIlajwwyt73ap7FXs8lfEkoAqX__SU1ADLU4cZ6WoBkvO3jlCHSbp4TAgxXAv5lobM4r757itQ9d9ycRt_LVbV3TBoLrM7kD6g9bDv1cDMvWfaEX4cbbKtmXN7-Fn690uMIdFnvATbB4zTutlxUB34TeM' }
              ].map(dealer => (
                <div key={dealer.rank} className="card" style={{ padding: '24px', position: 'relative', transition: 'all 0.3s' }}>
                  <span style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '2.25rem', fontWeight: 900, color: 'rgba(0,88,188,0.1)' }}>{dealer.rank}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', overflow: 'hidden' }}>
                      <img src={dealer.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <h5 style={{ fontWeight: 700 }}>{dealer.name}</h5>
                      <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--tertiary)' }}>{dealer.metric}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                      <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>TOTAL REVENUE</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 900 }}>{dealer.rev}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)' }}>ACTIVE STOCK</p>
                      <p style={{ fontSize: '1.125rem', fontWeight: 900 }}>{dealer.stock}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
