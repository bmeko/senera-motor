import React from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';

export default function DealersPage() {
  return (
    <div className="app-container">
      <Sidebar />
      <Header title="Kinetic Eco-System (Dealers)" />
      <main className="main-content">
        <header style={{marginBottom: '48px'}}>
          <h1 style={{fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px'}}>
            Welcome, Kinetic East Coast | <span style={{color: 'var(--primary)'}}>Your Current Stock: 24 Units</span>
          </h1>
          <p style={{fontSize: '1.125rem', color: 'var(--outline)'}}>Manage your inventory and finalize customer transactions with kinetic precision.</p>
        </header>

        <div className="grid-main" style={{gridTemplateColumns: '1fr', gap: '32px'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px'}}>
            <div className="card" style={{padding: '24px', transition: 'all 0.3s'}}>
              <div style={{width: '100%', height: '200px', backgroundColor: 'var(--surface-container-low)', borderRadius: '12px', marginBottom: '24px', position: 'relative', overflow: 'hidden'}}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkw24Lag39EhyuP5IV4HCT0GUoKTzEf1fgYimqjcORGATa3bNPbHpw9vcTjdJ7ql1kQvEIWFqCaIj1hhFyuYgIa6Mb5Fs2wwnL6CAy_M0NQZMgnFT4u6Zpr9MGNVUo0FXFOOdohHGUGyJp_nu-yFiDWUbSbMyxa2R5vKvUWwbnKO5XYdFMaeqr5iMIj0IZCrmR8Z4IQT1Vi3DuvTQSjRSKo4Q8UeukeTgjV4gMaw6pa8975IM_ttgY2OpPOzR_ZfxKR_5E3mag4Dg" style={{width: '100%', height: '100%', objectFit: 'cover'}} alt="Motorbike" />
                <div style={{position: 'absolute', top: '16px', right: '16px', backgroundColor: 'var(--primary)', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '4px 12px', borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.1em'}}>High Demand</div>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px'}}>
                <div>
                  <h3 style={{fontSize: '1.25rem', fontWeight: 800}}>Volt S-Series</h3>
                  <p style={{fontSize: '0.875rem', fontWeight: 700, color: 'var(--tertiary)'}}>Eco-Performance Mode</p>
                </div>
                <div style={{textAlign: 'right'}}>
                  <span style={{fontSize: '2.25rem', fontWeight: 800, color: 'var(--primary)'}}>08</span>
                  <p style={{fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--outline)', letterSpacing: '0.1em'}}>In Stock</p>
                </div>
              </div>
              <button className="btn btn-primary" style={{width: '100%', justifyContent: 'center'}}>
                <span className="material-symbols-outlined">payments</span> SELL ONE
              </button>
            </div>

            <div className="card" style={{padding: '24px', transition: 'all 0.3s'}}>
              <div style={{width: '100%', height: '200px', backgroundColor: 'var(--surface-container-low)', borderRadius: '12px', marginBottom: '24px', position: 'relative', overflow: 'hidden'}}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTzjTq9ylILZuKE9abOvv8GkiUy5gYVveF4E6EdJpC2UhpoiSldOCk5C4U_R6R581yKX5zKqkjse31x0nl47dYwkPIkm40ZeALLdaIH0UsOXAH5KoXlG3ozB5qdrQcmkMSzX17fIV6rxovew_CTdg-_l1elzlgPl9_ul5qCP9WYRWHQFStg1SLGyL4nSl-xrVK3dt8u7izLX6VnIgm9GecNr1kMf7e1n4O1UOcK8JjHfEIt_NKhHa_6j5belT6YwRiQLYQ7f8QPWk" style={{width: '100%', height: '100%', objectFit: 'cover'}} alt="Motorbike" />
                <div style={{position: 'absolute', top: '16px', right: '16px', backgroundColor: 'var(--secondary)', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '4px 12px', borderRadius: '999px', textTransform: 'uppercase', letterSpacing: '0.1em'}}>Eco Standard</div>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px'}}>
                <div>
                  <h3 style={{fontSize: '1.25rem', fontWeight: 800}}>G-Trail Adventure</h3>
                  <p style={{fontSize: '0.875rem', fontWeight: 700, color: 'var(--tertiary)'}}>Long Range Battery</p>
                </div>
                <div style={{textAlign: 'right'}}>
                  <span style={{fontSize: '2.25rem', fontWeight: 800, color: 'var(--primary)'}}>12</span>
                  <p style={{fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--outline)', letterSpacing: '0.1em'}}>In Stock</p>
                </div>
              </div>
              <button className="btn btn-primary" style={{width: '100%', justifyContent: 'center'}}>
                <span className="material-symbols-outlined">payments</span> SELL ONE
              </button>
            </div>

            <div className="card" style={{padding: '24px', transition: 'all 0.3s'}}>
              <div style={{width: '100%', height: '200px', backgroundColor: 'var(--surface-container-low)', borderRadius: '12px', marginBottom: '24px', position: 'relative', overflow: 'hidden'}}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9_sW2IgzQIr1F2yMV5ZeajOTEgk7kyh4FF7b6cduQsP5memJhLs5xu6M67GfjJJo5FGhzyz3qLQmzhk6pON4k3UphwSzeUKsgUMxriWXvuvBlHe5Rkz1zIXiqTDSoybd-nsd4LhUshsCk5zSi5y8lBgjmvy2Qvj0JmbOVdAKH-F5rpEd3Wl2PAGGLDbxNF0ru0jIE0N7TSipaBMasX9G6wDzC6-qYFsVAc5VJnKgTFWIRB1XLQISTT4NT5BSLtxqqqbehBaRIZlE" style={{width: '100%', height: '100%', objectFit: 'cover'}} alt="Motorbike" />
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px'}}>
                <div>
                  <h3 style={{fontSize: '1.25rem', fontWeight: 800}}>Urban Flux</h3>
                  <p style={{fontSize: '0.875rem', fontWeight: 700, color: 'var(--tertiary)'}}>City Commuter Pack</p>
                </div>
                <div style={{textAlign: 'right'}}>
                  <span style={{fontSize: '2.25rem', fontWeight: 800, color: 'var(--primary)'}}>04</span>
                  <p style={{fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--outline)', letterSpacing: '0.1em'}}>In Stock</p>
                </div>
              </div>
              <button className="btn btn-primary" style={{width: '100%', justifyContent: 'center'}}>
                <span className="material-symbols-outlined">payments</span> SELL ONE
              </button>
            </div>
          </div>
        </div>

        <button style={{position: 'fixed', bottom: '40px', right: '40px', width: '64px', height: '64px', backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,88,188,0.3)', cursor: 'pointer', zIndex: 100}}>
          <span className="material-symbols-outlined" style={{fontSize: '2rem'}}>add</span>
        </button>
      </main>
    </div>
  );
}
