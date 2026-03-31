import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { Map, Truck, Wrench, CheckCircle, Clock } from 'lucide-react';

const STAGES = [
  { id: 'requested', label: 'Requested', icon: Clock },
  { id: 'en-route', label: 'On the Way', icon: Truck },
  { id: 'in-progress', label: 'In Progress', icon: Wrench },
  { id: 'completed', label: 'Completed', icon: CheckCircle }
];

const Tracker = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('requested');
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Establish connection to backend
    const s = io('http://localhost:3001');
    setSocket(s);

    s.emit('join-tracking', bookingId);
    
    // Listen for real-time status updates
    s.on('status-update', (data) => {
      console.log('Real-time update:', data);
      setStatus(data.status);
    });

    return () => {
      s.disconnect();
    };
  }, [bookingId]);

  // Calculate progress for UI rendering
  const currentIndex = STAGES.findIndex(s => s.id === status);

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '1rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
           <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Live Tracking</h1>
           <p style={{ color: 'var(--text-secondary)' }}>Booking ID: {bookingId.substring(0,8)}...</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/')} style={{ background: 'white', color: 'var(--text-primary)', border: '1px solid #E2E8F0', boxShadow: 'none' }}>
           Back to Services
        </button>
      </div>

      <div className="glass-panel" style={{ 
        padding: '3rem', 
        borderRadius: '1.5rem', 
        background: 'white', 
        boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)',
        border: '1px solid rgba(0,0,0,0.05)'
      }}>
         
         <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <Map size={48} color="var(--accent-color)" opacity={0.2} style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '1.5rem' }}>
               {status === 'requested' && "Awaiting Provider..."}
               {status === 'en-route' && "Provider is driving to your location."}
               {status === 'in-progress' && "Service is currently happening."}
               {status === 'completed' && "Service finished successfully!"}
            </h2>
         </div>

         <div className="timeline">
            {STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const isCompleted = index < currentIndex;
              const isActive = index === currentIndex;
              
              const classes = `timeline-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
              
              return (
                <div key={stage.id} className={classes}>
                  <div className="timeline-icon">
                     <Icon size={24} />
                  </div>
                  <div className="timeline-label">
                     {stage.label}
                  </div>
                </div>
              );
            })}
         </div>

      </div>

    </div>
  );
};

export default Tracker;
