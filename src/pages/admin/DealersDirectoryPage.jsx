import React from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

export default function DealersDirectoryPage() {
  return (
    <div className="app-container">
      <Sidebar />
      <Header title="Kinetic Eco-System | Dealer Network" />
      <main className="main-content">
        
        {/* Stats Grid */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px', marginBottom: '40px'}}>
          <div style={{gridColumn: 'span 12'}} className="lg-col-4">
            <div className="card" style={{backgroundColor: 'var(--primary)', color: 'white', position: 'relative', overflow: 'hidden', padding: '32px', height: '100%'}}>
              <div style={{position: 'relative', zIndex: 10}}>
                <p style={{fontSize: '0.875rem', fontWeight: 700, opacity: 0.8, marginBottom: '4px'}}>Total Active Dealers</p>
                <h3 style={{fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.05em'}}>42</h3>
                <div style={{marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: 700, backgroundColor: 'rgba(255,255,255,0.2)', width: 'fit-content', padding: '4px 12px', borderRadius: '999px'}}>
                  <span className="material-symbols-outlined" style={{fontSize: '0.875rem'}}>trending_up</span>
                  <span>+4 This Quarter</span>
                </div>
              </div>
              <span className="material-symbols-outlined" style={{position: 'absolute', bottom: '-16px', right: '-16px', fontSize: '10rem', opacity: 0.1, transform: 'rotate(12deg)'}}>storefront</span>
            </div>
          </div>
          
          {/* We will simulate the lg-col-8 taking up remaining space by just using normal flex/grid on wider screens */}
          <div style={{gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px'}} className="lg-col-8">
            <div className="card" style={{backgroundColor: 'var(--surface-container-low)', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
              <p style={{fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px'}}>Global Stock</p>
              <div>
                <h4 style={{fontSize: '1.875rem', fontWeight: 900, color: 'var(--on-surface)'}}>1,248</h4>
                <p style={{fontSize: '0.625rem', color: 'var(--secondary)', fontWeight: 700, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  <span style={{width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--secondary)'}}></span> 92% Capacity
                </p>
              </div>
            </div>
            <div className="card" style={{backgroundColor: 'var(--surface-container-low)', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
              <p style={{fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px'}}>Monthly Sales</p>
              <div>
                <h4 style={{fontSize: '1.875rem', fontWeight: 900, color: 'var(--on-surface)'}}>312</h4>
                <p style={{fontSize: '0.625rem', color: 'var(--primary)', fontWeight: 700, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  <span className="material-symbols-outlined" style={{fontSize: '0.75rem'}}>bolt</span> 12.5% vs Last Month
                </p>
              </div>
            </div>
            <div className="card" style={{backgroundColor: 'var(--surface-container-low)', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
              <p style={{fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px'}}>Critical Alerts</p>
              <div>
                <h4 style={{fontSize: '1.875rem', fontWeight: 900, color: 'var(--error)'}}>03</h4>
                <p style={{fontSize: '0.625rem', color: 'var(--outline)', fontWeight: 700, marginTop: '4px'}}>Requires Immediate Action</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '24px'}}>
          <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
            <button className="btn" style={{backgroundColor: 'var(--surface-container-highest)', color: 'var(--on-surface)', padding: '10px 20px', borderRadius: '12px'}}>All Dealers</button>
            <button className="btn" style={{backgroundColor: 'transparent', color: 'var(--on-surface-variant)', padding: '10px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <span style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--secondary)'}}></span> Stable
            </button>
            <button className="btn" style={{backgroundColor: 'transparent', color: 'var(--on-surface-variant)', padding: '10px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <span style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f9a825'}}></span> Warning
            </button>
            <button className="btn" style={{backgroundColor: 'transparent', color: 'var(--on-surface-variant)', padding: '10px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <span style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--error)'}}></span> Critical
            </button>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
            <span style={{fontSize: '0.875rem', fontWeight: 700, color: 'var(--outline)'}}>Sort by:</span>
            <select style={{backgroundColor: 'transparent', border: 'none', fontWeight: 700, fontSize: '0.875rem', color: 'var(--primary)', cursor: 'pointer', outline: 'none'}}>
              <option>Highest Sales</option>
              <option>Stock Level</option>
              <option>Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Dealers Table / List */}
        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
          {/* Header Row */}
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', padding: '8px 32px', fontSize: '0.625rem', fontWeight: 700, color: 'var(--outline)', textTransform: 'uppercase', letterSpacing: '0.2em'}}>
            <div style={{gridColumn: 'span 4'}}>Dealer Identity</div>
            <div style={{gridColumn: 'span 2'}}>Location</div>
            <div style={{gridColumn: 'span 2'}}>Stock Level</div>
            <div style={{gridColumn: 'span 2'}}>Performance</div>
            <div style={{gridColumn: 'span 2', textAlign: 'right'}}>Actions</div>
          </div>

          {[
            { name: 'Addis Abeba Hub', id: 'SN-ET-001', loc: 'Addis Abeba, ET', stock: '42/50 units', cap: '84%', color: 'var(--secondary)', rev: '$184,200', sales: '38 Sales / Mo', iconColor: 'var(--primary)', bg: 'var(--surface-container-highest)', icon: 'electric_moped' },
            { name: 'Adama Branch', id: 'SN-ET-002', loc: 'Adama, ET', stock: '08/60 units', cap: '13%', color: 'var(--error)', rev: '$42,500', sales: '12 Sales / Mo', iconColor: 'var(--error)', bg: 'rgba(255, 218, 214, 0.4)', icon: 'warning' },
            { name: 'Hawassa Port', id: 'SN-ET-003', loc: 'Hawassa, ET', stock: '35/80 units', cap: '44%', color: '#f9a825', rev: '$215,900', sales: '54 Sales / Mo', iconColor: 'var(--primary)', bg: 'var(--surface-container-highest)', icon: 'electric_moped' },
            { name: 'Bahir Dar Center', id: 'SN-ET-004', loc: 'Bahir Dar, ET', stock: '58/60 units', cap: '96%', color: 'var(--secondary)', rev: '$156,000', sales: '32 Sales / Mo', iconColor: 'var(--primary)', bg: 'var(--surface-container-highest)', icon: 'electric_moped' },
          ].map(dealer => (
            <div key={dealer.id} className="card" style={{display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', alignItems: 'center', padding: '24px', transition: 'all 0.3s', cursor: 'pointer', border: '1px solid transparent'}}>
              <div style={{gridColumn: 'span 4', display: 'flex', alignItems: 'center', gap: '16px'}}>
                <div style={{width: '48px', height: '48px', borderRadius: '12px', backgroundColor: dealer.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <span className="material-symbols-outlined" style={{color: dealer.iconColor}}>{dealer.icon}</span>
                </div>
                <div>
                  <h5 style={{fontWeight: 700, color: 'var(--on-surface)'}}>{dealer.name}</h5>
                  <p style={{fontSize: '0.75rem', color: 'var(--outline)'}}>ID: {dealer.id}</p>
                </div>
              </div>
              <div style={{gridColumn: 'span 2'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem', fontWeight: 500}}>
                  <span className="material-symbols-outlined" style={{fontSize: '1.125rem', color: 'var(--outline)'}}>location_on</span>
                  {dealer.loc}
                </div>
              </div>
              <div style={{gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '6px'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.625rem', fontWeight: 700}}>
                  <span>{dealer.stock}</span>
                  <span style={{color: dealer.color}}>{dealer.cap}</span>
                </div>
                <div style={{width: '100%', height: '6px', backgroundColor: 'var(--surface-container-highest)', borderRadius: '999px', overflow: 'hidden'}}>
                  <div style={{width: dealer.cap, height: '100%', backgroundColor: dealer.color, borderRadius: '999px'}}></div>
                </div>
              </div>
              <div style={{gridColumn: 'span 2'}}>
                <div style={{display: 'flex', flexDirection: 'column'}}>
                  <span style={{fontSize: '0.875rem', fontWeight: 700}}>{dealer.rev}</span>
                  <span style={{fontSize: '0.625rem', fontWeight: 700, color: 'var(--secondary)'}}>{dealer.sales}</span>
                </div>
              </div>
              <div style={{gridColumn: 'span 2', textAlign: 'right'}}>
                <button style={{backgroundColor: 'var(--surface-container-high)', color: 'var(--primary)', padding: '8px 16px', borderRadius: '12px', fontWeight: 700, fontSize: '0.75rem', border: 'none', cursor: 'pointer'}}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div style={{marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <p style={{fontSize: '0.75rem', fontWeight: 700, color: 'var(--outline)'}}>Showing 4 of 42 dealers</p>
          <div style={{display: 'flex', gap: '8px'}}>
            <button style={{width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'var(--surface-container-high)', color: 'var(--outline)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer'}}>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button style={{width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'var(--primary)', color: 'white', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer'}}>1</button>
            <button style={{width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'var(--surface-container-high)', color: 'var(--on-surface)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer'}}>2</button>
            <button style={{width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'var(--surface-container-high)', color: 'var(--on-surface)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer'}}>3</button>
            <button style={{width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'var(--surface-container-high)', color: 'var(--outline)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer'}}>
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        
      </main>

      {/* FAB for New Dealer Registration */}
      <button style={{position: 'fixed', bottom: '40px', right: '40px', width: '64px', height: '64px', backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,88,188,0.3)', cursor: 'pointer', zIndex: 100}} title="Onboard New Dealer">
        <span className="material-symbols-outlined" style={{fontSize: '2rem'}}>add</span>
      </button>
    </div>
  );
}
