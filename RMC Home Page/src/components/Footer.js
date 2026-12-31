export default function Footer() {
  return (
    <footer style={{ background: '#0f172a', color: '#cbd5e1', padding: '4rem 2rem 2rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3rem', marginBottom: '2rem' }}>
        
        <div>
          <h4 style={{ color: '#fff', marginBottom: '1.5rem' }}>Contact Us</h4>
          <p>1000 E Hillsboro Blvd, Suite 102<br/>Deerfield Beach, FL 33441</p>
          <p style={{ marginTop: '1rem' }}>Call Us: 1-800-625-3837<br/>Email: info@rmmcenter.com</p>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '1.5rem' }}>Important Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Home</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>About</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Men FAQ</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Women FAQ</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '1.5rem' }}>Programs</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>TRT for Men</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>HRT for Women</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Weight Loss</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Peptides</a></li>
            <li><a href="#" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Sexual Health</a></li>
          </ul>
        </div>

      </div>
      <div className="container" style={{ textAlign: 'center', fontSize: '0.85rem' }}>
        <p>Dispensing Pharmacy: Belmar Pharma Solutions</p>
        <p style={{ marginTop: '0.5rem' }}>Copyright © 2026 Royal Medical Center. All rights reserved</p>
      </div>
    </footer>
  );
}
