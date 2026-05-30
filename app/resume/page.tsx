export default function ResumePage() {
  return (
    <div style={{ padding: '80px 20px 40px' }}>
      <h1 style={{ textAlign: 'center', color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>
        My <span style={{ color: '#ff6b6b' }}>Resume</span>
      </h1>
      <p style={{ textAlign: 'center', color: '#888', marginBottom: '30px' }}>Download my resume in PDF format</p>

      {/* Download Button */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <a 
          href="/resume.pdf" 
          download="My_Resume.pdf"
          style={{
            display: 'inline-block',
            padding: '15px 35px',
            background: 'linear-gradient(135deg, #ff6b6b, #ffe66d)',
            color: '#0a0a0f',
            borderRadius: '12px',
            fontSize: '1.1rem',
            fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          📥 Download PDF Resume
        </a>
      </div>

      {/* Resume Content */}
      <div style={{ maxWidth: '700px', margin: '0 auto', background: '#12121a', borderRadius: '20px', padding: '30px' }}>
        
        <h2 style={{ color: '#fff', marginBottom: '15px' }}>Chenelle Mae D. Agustin</h2>
        <p style={{ color: '#888', marginBottom: '25px' }}>2nd year Bachelor of Science in Information Technology</p>

        <hr style={{ border: 'none', borderBottom: '1px solid #333', marginBottom: '25px' }} />

        <h3 style={{ color: '#4ecdc4', marginBottom: '15px' }}>Education</h3>
        <div style={{ marginBottom: '20px' }}>
    
       <h4 style={{ color: '#fff' }}>Primary Education</h4>
          <p style={{ color: '#888' }}>Bula Elementary School | 2011 -2018</p>
          <h4 style={{ color: '#fff' }}>Highschool</h4>
          <p style={{ color: '#888' }}>Recto Memorial National High School | 2018 - 2022</p>
          <h4 style={{ color: '#fff' }}>Senior Highschool</h4>
          <p style={{ color: '#888' }}>Asian Institute of Technology and Education | 2022 - 2024</p>
          <h4 style={{ color: '#fff' }}>Bachelor of Science in Information Technology</h4>
          <p style={{ color: '#888' }}>Pamantasan ng Lungsod ng San Pablo | 2024 - 2026</p>
       
       
       
        </div>

        <h3 style={{ color: '#4ecdc4', marginBottom: '15px' }}>Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '25px' }}>
          {['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'].map(skill => (
            <span key={skill} style={{ padding: '8px 15px', background: '#1a1a1a', borderRadius: '8px', color: '#fff' }}>
              {skill}
            </span>
          ))}
        </div>

        <h3 style={{ color: '#4ecdc4', marginBottom: '15px' }}>Project</h3>
        <div>
          <h4 style={{ color: '#fff' }}>Registrar System</h4>
          <p style={{ color: '#888' }}>School management system built with HTML, CSS, JavaScript, PHP, MySQL</p>
        </div>

      </div>
    </div>
  );
}