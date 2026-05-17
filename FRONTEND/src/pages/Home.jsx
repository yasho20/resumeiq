import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="grid-bg" style={{ minHeight: '100vh' }}>
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.2rem 3rem',
          background: 'rgba(11,16,32,0.72)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(18px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: '-0.04em',
          }}
        >
          Resume
          <span
            style={{
              background:
                'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            IQ
          </span>
        </div>

        <button
          onClick={() => navigate('/upload')}
          style={{
            background:
              'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
            color: '#fff',
            border: 'none',
            padding: '13px 24px',
            borderRadius: 14,
            fontWeight: 700,
            boxShadow:
              '0 12px 32px rgba(139,92,246,0.28)',
          }}
        >
          Get Started →
        </button>
      </nav>

      <section
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '7rem 2rem 5rem',
          textAlign: 'center',
        }}
      >
        <div
          className="fade-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(45,212,191,0.08)',
            border: '1px solid rgba(45,212,191,0.16)',
            color: 'var(--teal)',
            padding: '8px 18px',
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 700,
            marginBottom: '2rem',
            letterSpacing: '0.12em',
          }}
        >
          AI POWERED RESUME ANALYSIS
        </div>

        <h1
          className="fade-up-1"
          style={{
            fontSize: 'clamp(4rem,9vw,7rem)',
            lineHeight: 0.95,
            fontWeight: 900,
            letterSpacing: '-0.06em',
            marginBottom: '1.5rem',
          }}
        >
          Your Resume.
          <br />

          <span
            style={{
              background:
                'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Decoded by AI.
          </span>
        </h1>

        <p
          className="fade-up-2"
          style={{
            maxWidth: 580,
            margin: '0 auto 2.8rem',
            fontSize: 18,
            lineHeight: 1.8,
            color: 'var(--text-2)',
          }}
        >
          ATS score, missing skills, career matches —
          instantly.
        </p>

        <div
          className="fade-up-3"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={() => navigate('/upload')}
            style={{
              background:
                'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              color: '#fff',
              border: 'none',
              padding: '18px 42px',
              borderRadius: 18,
              fontSize: 17,
              fontWeight: 800,
              boxShadow:
                '0 12px 32px rgba(139,92,246,0.28)',
            }}
          >
            Analyze Resume →
          </button>

          <button
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff',
              padding: '18px 30px',
              borderRadius: 18,
              fontSize: 17,
              fontWeight: 700,
              backdropFilter: 'blur(18px)',
            }}
          >
            Explore
          </button>
        </div>
      </section>
    </div>
  )
}