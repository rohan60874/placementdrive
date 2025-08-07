'use client';

import { useState } from 'react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/Auth/Login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        fontFamily: '"Inter", "Segoe UI", sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '12%',
          width: '130px',
          height: '130px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 70%)',
          borderRadius: '50%',
          animation: 'float 7s ease-in-out infinite',
          filter: 'blur(1px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '18%',
          right: '18%',
          width: '90px',
          height: '90px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 70%)',
          borderRadius: '50%',
          animation: 'float 5s ease-in-out infinite reverse',
          filter: 'blur(0.5px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '60%',
          left: '6%',
          width: '70px',
          height: '70px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 70%)',
          borderRadius: '50%',
          animation: 'bounce 3.5s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '25%',
          right: '28%',
          width: '50px',
          height: '50px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 70%)',
          borderRadius: '50%',
          animation: 'pulse 2.5s ease-in-out infinite',
        }}
      />

      {/* Gradient mesh overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.08) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.06) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(25px)',
          padding: '55px 40px',
          borderRadius: '28px',
          width: '380px',
          boxShadow: '0 28px 75px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
          display: 'flex',
          flexDirection: 'column',
          transform: 'translateY(0)',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          position: 'relative',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-8px) scale(1.015)';
          e.target.style.boxShadow = '0 35px 90px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.8)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0) scale(1)';
          e.target.style.boxShadow = '0 28px 75px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.6)';
        }}
      >
        {/* Enhanced decorative elements */}
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            right: '-12px',
            width: '35px',
            height: '35px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '50%',
            opacity: 0.4,
            animation: 'pulse 2.2s ease-in-out infinite',
            filter: 'blur(1.5px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-10px',
            left: '-10px',
            width: '22px',
            height: '22px',
            background: 'linear-gradient(135deg, #f093fb, #f5576c)',
            borderRadius: '50%',
            opacity: 0.4,
            animation: 'float 3.5s ease-in-out infinite',
            filter: 'blur(1px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '35%',
            right: '-6px',
            width: '14px',
            height: '14px',
            background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
            borderRadius: '50%',
            opacity: 0.35,
            animation: 'bounce 2.8s ease-in-out infinite',
          }}
        />

        {/* Subtle top border highlight */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '25%',
            right: '25%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)',
          }}
        />

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2
            style={{
              fontSize: '30px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px',
              letterSpacing: '-0.8px',
              animation: 'gradient 3s ease infinite',
            }}
          >
            Welcome Back
          </h2>
          <p
            style={{
              fontSize: '14px',
              color: '#64748b',
              fontWeight: '500',
              opacity: 0.8,
            }}
          >
            Sign in to your account
          </p>
          <div
            style={{
              width: '50px',
              height: '2px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              margin: '12px auto 0',
              borderRadius: '2px',
              opacity: 0.6,
            }}
          />
        </div>

        {['email', 'password'].map((field, index) => (
          <div
            key={field}
            style={{
              position: 'relative',
              marginBottom: '20px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: focusedField === field ? 'rgba(255,255,255,0.9)' : 'rgba(248,250,252,0.8)',
                borderRadius: '16px',
                padding: '16px 18px',
                border: `2px solid ${focusedField === field ? '#667eea' : 'rgba(226,232,240,0.6)'}`,
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                position: 'relative',
                overflow: 'hidden',
                transform: focusedField === field ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: focusedField === field ? '0 10px 30px rgba(102, 126, 234, 0.2), 0 0 0 4px rgba(102, 126, 234, 0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
              }}
            >
              {/* Animated background shimmer */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                  animation: focusedField === field ? 'shimmer 2s ease-in-out infinite' : 'none',
                }}
              />
              
              <span
                style={{
                  marginRight: '12px',
                  fontSize: '18px',
                  transition: 'all 0.3s ease',
                  transform: focusedField === field ? 'scale(1.1) rotate(3deg)' : 'scale(1)',
                  filter: focusedField === field ? 'drop-shadow(0 2px 4px rgba(102, 126, 234, 0.3))' : 'none',
                }}
              >
                {field === 'email' && '📧'}
                {field === 'password' && '🔒'}
              </span>
              <input
                type={field}
                placeholder={field === 'email' ? 'Email Address' : 'Password'}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                onFocus={() => setFocusedField(field)}
                onBlur={() => setFocusedField(null)}
                required
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '15px',
                  fontWeight: '500',
                  color: '#1e293b',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </div>
            
            {/* Field validation indicator */}
            {form[field] && (
              <div
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981, #34d399)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'checkmark 0.5s ease-in-out',
                  zIndex: 2,
                }}
              >
                <span style={{ color: 'white', fontSize: '10px', fontWeight: 'bold' }}>✓</span>
              </div>
            )}
          </div>
        ))}

        <button
          type="submit"
          onClick={handleSubmit}
          style={{
            padding: '16px 20px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
            backgroundSize: '300% 300%',
            color: '#fff',
            fontWeight: '700',
            fontSize: '15px',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            marginTop: '8px',
            marginBottom: '16px',
            letterSpacing: '0.3px',
            position: 'relative',
            overflow: 'hidden',
            textTransform: 'uppercase',
            animation: 'gradient 3s ease infinite',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-3px) scale(1.015)';
            e.target.style.boxShadow = '0 18px 45px rgba(102, 126, 234, 0.4), 0 0 0 3px rgba(102, 126, 234, 0.2)';
            e.target.style.filter = 'brightness(1.1)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = 'none';
            e.target.style.filter = 'brightness(1)';
          }}
          onMouseDown={(e) => {
            e.target.style.transform = 'translateY(-1px) scale(0.98)';
          }}
          onMouseUp={(e) => {
            e.target.style.transform = 'translateY(-3px) scale(1.015)';
          }}
        >
          <span style={{ position: 'relative', zIndex: 1 }}>Sign In</span>
          {/* Button shine effect */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              animation: 'shine 3s ease-in-out infinite',
            }}
          />
        </button>

        <button
          type="button"
          onClick={() => window.location.href = '/register'}
          style={{
            padding: '14px 20px',
            borderRadius: '16px',
            backgroundColor: 'rgba(248,250,252,0.8)',
            color: '#64748b',
            border: '2px solid rgba(226,232,240,0.6)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = 'rgba(255,255,255,0.95)';
            e.target.style.border = '2px solid #667eea';
            e.target.style.color = '#667eea';
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.15)';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = 'rgba(248,250,252,0.8)';
            e.target.style.border = '2px solid rgba(226,232,240,0.6)';
            e.target.style.color = '#64748b';
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Don't have an account? Sign up
        </button>

        <div
          style={{
            textAlign: 'center',
            marginTop: '24px',
            padding: '16px 0',
            borderTop: '1px solid rgba(0,0,0,0.05)',
          }}
        >
          <p
            style={{
              fontSize: '12px',
              color: '#94a3b8',
              margin: 0,
              fontStyle: 'italic',
            }}
          >
            Secure login with end-to-end encryption
          </p>
        </div>
      </div>

      {/* Enhanced CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.08); opacity: 0.6; }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        @keyframes shine {
          0% { left: -100%; }
          50% { left: 100%; }
          100% { left: 100%; }
        }
        
        @keyframes checkmark {
          0% { transform: translateY(-50%) scale(0); }
          50% { transform: translateY(-50%) scale(1.2); }
          100% { transform: translateY(-50%) scale(1); }
        }
      `}</style>
    </div>
  );
}

