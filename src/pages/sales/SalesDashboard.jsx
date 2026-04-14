import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function SalesPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--background)' }}>
      {!isSuccess ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '48px 24px', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <header style={{ marginBottom: '48px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined" style={{ color: 'white', fontVariationSettings: "'FILL' 1" }}>electric_moped</span>
              </div>
              <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>Kinetic</h1>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Precision Fleet</p>
              </div>
            </div>
          </header>

          <div className="card" style={{ position: 'relative', overflow: 'hidden', padding: '24px', marginBottom: '32px' }}>
            <div style={{ position: 'absolute', top: '-32px', right: '-32px', width: '160px', height: '160px', backgroundColor: 'var(--primary-container)', opacity: 0.1, borderRadius: '50%', filter: 'blur(40px)' }}></div>
            <div style={{ position: 'relative', zIndex: 10 }}>
              <span style={{ display: 'inline-block', padding: '4px 12px', backgroundColor: 'var(--surface-container-highest)', color: 'var(--primary)', fontSize: '0.625rem', fontWeight: 700, borderRadius: '999px', marginBottom: '16px' }}>PENDING SALE</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '8px' }}>S1</h2>
              <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--outline)', marginBottom: '24px' }}>VIN: S1-294-883-001</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ backgroundColor: 'var(--surface-container-low)', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Battery Health</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--secondary)', fontSize: '1rem' }}>bolt</span>
                    <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>98%</span>
                  </div>
                </div>
                <div style={{ backgroundColor: 'var(--surface-container-low)', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Odometer</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '1rem' }}>route</span>
                    <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>1.2k</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '32px', marginBottom: '-30px', transform: 'translateX(16px)' }}>
              <img src="/4.png" style={{ width: '100%', height: '240px', objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.1))' }} alt="Bike" />
            </div>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ backgroundColor: 'var(--surface-container-high)', padding: '24px', borderRadius: '16px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '8px' }}>Confirm sale of Volt S-Series?</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--outline)' }}>This action will update the inventory count and record the transaction in the dealership ledger.</p>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '20px', fontSize: '1.125rem' }} onClick={() => setIsSuccess(true)}>
              Confirm Sale
            </button>
            <NavLink to="/dealers" className="btn" style={{ width: '100%', justifyContent: 'center', padding: '20px', fontSize: '1.125rem', backgroundColor: 'var(--surface-container-lowest)', color: 'var(--outline)' }}>
              Cancel
            </NavLink>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ marginBottom: '32px', position: 'relative' }}>
            <div style={{ width: '128px', height: '128px', backgroundColor: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(27,109,36,0.3)', position: 'relative', zIndex: 10 }}>
              <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '4rem', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '200px', backgroundColor: 'var(--secondary-container)', opacity: 0.3, borderRadius: '50%', filter: 'blur(60px)', zIndex: 1 }}></div>
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.05em' }}>Sale Recorded!</h2>
          <p style={{ fontSize: '1rem', color: 'var(--outline)', marginBottom: '48px', lineHeight: 1.6 }}>Inventory stock updated. The customer has been sent their digital ownership certificate.</p>

          <div style={{ width: '100%', backgroundColor: 'var(--surface-container-low)', borderRadius: '16px', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
            <div style={{ textAlign: 'left' }}>
              <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Global Stock</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 900 }}>14 <span style={{ fontSize: '0.875rem', color: 'var(--secondary)' }}>(-1)</span></p>
            </div>
            <div style={{ width: '1px', height: '40px', backgroundColor: 'var(--outline-variant)', opacity: 0.3 }}></div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Dealer Target</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 900 }}>92%</p>
            </div>
          </div>

          <NavLink to="/dealers" className="btn" style={{ width: '100%', justifyContent: 'center', padding: '20px', fontSize: '1.125rem', backgroundColor: 'var(--on-background)', color: 'white', fontWeight: 900 }}>
            Done
          </NavLink>
        </div>
      )}
    </div>
  );
}
