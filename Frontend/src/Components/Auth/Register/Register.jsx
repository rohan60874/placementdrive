// 'use client';

// import { useState } from 'react';

// export default function Register() {
//   const [form, setForm] = useState({ name: '', email: '', password: '' });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const res = await fetch('http://localhost:5000/api/auth/signup', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(form),
//     });

//     const data = await res.json();
//     alert(data.message);
//   };

//   return (
//     <div
//       style={{
//         height: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         background: 'linear-gradient(to top right, #8e2de2, #4a00e0)',
//         fontFamily: 'Segoe UI, sans-serif',
//       }}
//     >
//       <form
//         onSubmit={handleSubmit}
//         style={{
//           backgroundColor: 'white',
//           padding: '40px 30px',
//           borderRadius: '20px',
//           width: '360px',
//           boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
//           display: 'flex',
//           flexDirection: 'column',
//         }}
//       >
//         <h2
//           style={{
//             fontSize: '24px',
//             fontWeight: '700',
//             color: '#6c4ed2',
//             textAlign: 'center',
//             marginBottom: '6px',
//           }}
//         >
//           Create Account
//         </h2>
//         <p style={{ textAlign: 'center', fontSize: '14px', color: '#777', marginBottom: '24px' }}>
//           Join us and start your journey
//         </p>

//         {['name', 'email', 'password'].map((field, index) => (
//           <div
//             key={field}
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               background: '#f1f5fd',
//               borderRadius: '10px',
//               padding: '12px 16px',
//               marginBottom: '18px',
//             }}
//           >
//             <span style={{ marginRight: '10px', color: '#999' }}>
//               {field === 'name' && '👤'}
//               {field === 'email' && '📧'}
//               {field === 'password' && '🔒'}
//             </span>
//             <input
//               type={field === 'password' ? 'password' : field}
//               placeholder={
//                 field === 'name'
//                   ? 'Full Name'
//                   : field === 'email'
//                   ? 'Email'
//                   : 'Password'
//               }
//               onChange={(e) => setForm({ ...form, [field]: e.target.value })}
//               required
//               style={{
//                 flex: 1,
//                 border: 'none',
//                 outline: 'none',
//                 background: 'transparent',
//                 fontSize: '14px',
//               }}
//             />
//           </div>
//         ))}

//         <button
//           type="submit"
//           style={{
//             padding: '14px',
//             borderRadius: '10px',
//             background: 'linear-gradient(to right, #4a00e0, #8e2de2)',
//             color: '#fff',
//             fontWeight: '600',
//             fontSize: '15px',
//             border: 'none',
//             cursor: 'pointer',
//             transition: 'opacity 0.3s ease',
//           }}
//           onMouseOver={(e) => (e.target.style.opacity = 0.9)}
//           onMouseOut={(e) => (e.target.style.opacity = 1)}
//         >
//           Create Account
//         </button>

//         <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: '#555' }}>
//           Already have an account?{' '}
//           <a href="login" style={{ color: '#4a00e0', textDecoration: 'none', fontWeight: '500' }}>
//             Sign in
//           </a>
//         </p>
//       </form>
//     </div>
//   );
// }
'use client';

import { useState } from 'react';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

 const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch('http://localhost:5000/api/auth/register', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form), // ✅ fixed from `user` to `form`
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
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        fontFamily: 'Segoe UI, sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '15%',
          width: '120px',
          height: '120px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '20%',
          width: '80px',
          height: '80px',
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '50%',
          animation: 'float 4s ease-in-out infinite reverse',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '5%',
          width: '60px',
          height: '60px',
          background: 'rgba(255, 255, 255, 0.12)',
          borderRadius: '50%',
          animation: 'bounce 3s ease-in-out infinite',
        }}
      />

      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          padding: '50px 40px',
          borderRadius: '25px',
          width: '400px',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          transform: 'translateY(0)',
          transition: 'all 0.3s ease',
          position: 'relative',
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-8px)';
          e.target.style.boxShadow = '0 35px 60px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.3)';
        }}
      >
        {/* Decorative corner elements */}
        <div
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '30px',
            height: '30px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '50%',
            opacity: 0.3,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-8px',
            left: '-8px',
            width: '20px',
            height: '20px',
            background: 'linear-gradient(135deg, #764ba2, #667eea)',
            borderRadius: '50%',
            opacity: 0.3,
          }}
        />

        <h2
          style={{
            fontSize: '28px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textAlign: 'center',
            marginBottom: '8px',
            letterSpacing: '-0.5px',
          }}
        >
          Create Account
        </h2>
        <p
          style={{
            textAlign: 'center',
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '30px',
            fontWeight: '400',
          }}
        >
          Join us and start your journey
        </p>

        {['name', 'email', 'password'].map((field, index) => (
          <div
            key={field}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f8fafc',
              borderRadius: '15px',
              padding: '16px 18px',
              marginBottom: '18px',
              border: '2px solid #e2e8f0',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            onFocus={(e) => {
              e.target.style.border = '2px solid #667eea';
              e.target.style.background = '#ffffff';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.15)';
            }}
            onBlur={(e) => {
              e.target.style.border = '2px solid #e2e8f0';
              e.target.style.background = '#f8fafc';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <span
              style={{
                marginRight: '12px',
                fontSize: '18px',
                transition: 'transform 0.3s ease',
              }}
            >
              {field === 'name' && '👤'}
              {field === 'email' && '📧'}
              {field === 'password' && '🔒'}
            </span>
            <input
              type={field === 'password' ? 'password' : field}
              placeholder={
                field === 'name'
                  ? 'Full Name'
                  : field === 'email'
                  ? 'Email Address'
                  : 'Password'
              }
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              required
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '15px',
                fontWeight: '500',
                color: '#1f2937',
              }}
              onFocus={(e) => {
                e.target.parentElement.style.border = '2px solid #667eea';
                e.target.parentElement.style.background = '#ffffff';
                e.target.parentElement.style.transform = 'translateY(-2px)';
                e.target.parentElement.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.15)';
                e.target.parentElement.firstChild.style.transform = 'scale(1.1)';
              }}
              onBlur={(e) => {
                e.target.parentElement.style.border = '2px solid #e2e8f0';
                e.target.parentElement.style.background = '#f8fafc';
                e.target.parentElement.style.transform = 'translateY(0)';
                e.target.parentElement.style.boxShadow = 'none';
                e.target.parentElement.firstChild.style.transform = 'scale(1)';
              }}
            />
          </div>
        ))}

        <button
          type="submit"
          onClick={handleSubmit}
          style={{
            padding: '16px',
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: '#fff',
            fontWeight: '600',
            fontSize: '16px',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            marginTop: '10px',
            letterSpacing: '0.5px',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.4)';
            e.target.style.background = 'linear-gradient(135deg, #5a6fd8, #6b42a0)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
            e.target.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
          }}
          onMouseDown={(e) => {
            e.target.style.transform = 'translateY(1px)';
          }}
          onMouseUp={(e) => {
            e.target.style.transform = 'translateY(-3px)';
          }}
        >
          Create Account
        </button>

        <p
          style={{
            textAlign: 'center',
            marginTop: '25px',
            fontSize: '13px',
            color: '#6b7280',
          }}
        >
          Already have an account?{' '}
          <a
            href="login"
            style={{
              color: '#667eea',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'color 0.3s ease',
            }}
            onMouseOver={(e) => (e.target.style.color = '#764ba2')}
            onMouseOut={(e) => (e.target.style.color = '#667eea')}
          >
            Sign in
          </a>
        </p>
      </div>

      {/* CSS keyframes for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
}