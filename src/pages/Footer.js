import React from 'react';

function Footer() {
  return (
    <>
      <style>{`
        footer {
          background: linear-gradient(to right, rgb(203, 17, 26), rgb(224, 16, 68));
          color: white;
          text-align: center;
          padding: 1rem 0;
          font-family: 'Segoe UI', sans-serif;
          font-size: 1rem;
          box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          footer {
            font-size: 0.9rem;
            padding: 0.8rem 0;
          }
        }
      `}</style>

      <footer>
        <p>© 2025 Concert Booking. Experience the sound of life.</p>
      </footer>
    </>
  );
}

export default Footer;
