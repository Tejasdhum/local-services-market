import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, CalendarCheck } from 'lucide-react';

const Home = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [bookingFor, setBookingFor] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3001/api/providers')
      .then(res => res.json())
      .then(data => {
        setProviders(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const handleBook = async (provider) => {
    setBookingFor(provider.id);
    try {
      const res = await fetch('http://localhost:3001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ providerId: provider.id, service: provider.service })
      });
      const data = await res.json();
      if (data._id) {
        navigate(`/track/${data._id}`);
      }
    } catch (e) {
      console.error(e);
      setBookingFor(null);
    }
  };

  const filteredProviders = providers.filter(p => 
    p.service.toLowerCase().includes(query.toLowerCase()) || 
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: '1rem', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Hero Search Box */}
      <div className="glass-panel" style={{ 
        padding: '3rem 2rem', 
        borderRadius: '1.5rem', 
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '600px', position: 'relative', zIndex: 10 }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Find your local expert.</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Book trusted plumbers, electricians, and educators in your area instantly.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', background: 'white', padding: '0.75rem 1.5rem', borderRadius: '1rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <Search color="var(--text-secondary)" size={20} style={{ marginRight: '1rem' }} />
            <input 
              type="text" 
              placeholder="Search 'Plumber', 'Tutor'..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '1.1rem', width: '100%' }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Top Rated Next to You</h2>
        
        {loading ? (
           <div style={{display: 'flex', justifyContent: 'center', padding: '3rem'}}><div className="loader"><Search color="var(--accent-color)" size={40}/></div></div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '1.5rem' }}>
            {filteredProviders.length === 0 && <p style={{color: 'var(--text-secondary)'}}>No services matched your query.</p>}
            
            {filteredProviders.map(p => (
              <div key={p.id} className="provider-card">
                <img src={p.avatar} alt={p.name} className="provider-avatar" />
                <div className="provider-info">
                  <div className="badge">{p.service}</div>
                  <div className="provider-name">{p.name}</div>
                  <div className="provider-meta">
                    <span style={{display: 'flex', alignItems: 'center', gap:'0.25rem', color: '#F59E0B'}}>
                      <Star size={14} fill="#F59E0B" /> {p.rating} ({p.reviews})
                    </span>
                    <span style={{display: 'flex', alignItems: 'center', gap:'0.25rem'}}>
                      <MapPin size={14} /> {p.location}
                    </span>
                  </div>
                  <div style={{ marginTop: '0.5rem', fontWeight: '600', color: 'var(--accent-color)' }}>
                    {p.price}
                  </div>
                </div>
                
                <button 
                  className="btn-primary" 
                  onClick={() => handleBook(p)}
                  disabled={bookingFor === p.id}
                  style={{ opacity: bookingFor === p.id ? 0.7 : 1, padding: '0.75rem 1rem' }}
                >
                  {bookingFor === p.id ? "Booking..." : "Book Now"}
                  <CalendarCheck size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default Home;
