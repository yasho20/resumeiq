import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  extractText,
  analyzeResume,
} from '../services/analyzeResume'

import LoadingScreen from '../components/LoadingScreen'

export default function Upload() {
  const navigate = useNavigate()

  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!file) return

    try {
      setLoading(true)

      const text = await extractText(file)

      const result = await analyzeResume(text)

      sessionStorage.setItem(
        'resumeData',
        JSON.stringify(result)
      )

      setTimeout(() => {
        navigate('/dashboard')
      }, 3500)
    } catch (err) {
      console.error(err)
      alert('Analysis failed')
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div
      className="grid-bg"
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'fixed',
          top: '-20%',
          left: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(45,212,191,0.18), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'fixed',
          bottom: '-20%',
          right: '-10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.16), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* NAVBAR */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.2rem 3rem',
          background: 'rgba(11,16,32,0.72)',
          borderBottom:
            '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(18px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          onClick={() => navigate('/')}
          style={{
            cursor: 'pointer',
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
          onClick={() => navigate('/')}
          style={{
            background:
              'rgba(255,255,255,0.06)',
            border:
              '1px solid rgba(255,255,255,0.08)',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: 14,
            fontWeight: 700,
            backdropFilter: 'blur(18px)',
          }}
        >
          Back Home
        </button>
      </nav>

      {/* MAIN */}
      <div
        style={{
          width: '100%',
          minHeight: 'calc(100vh - 82px)',
          padding: '3rem 4rem',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        {/* LEFT SIDE */}
        <div
          className="fade-up"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background:
                'rgba(45,212,191,0.08)',
              border:
                '1px solid rgba(45,212,191,0.14)',
              color: 'var(--teal)',
              padding: '8px 18px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              marginBottom: '2rem',
              letterSpacing: '0.12em',
              width: 'fit-content',
            }}
          >
            AI ANALYSIS ENGINE
          </div>

          <h1
            style={{
              fontSize:
                'clamp(3.5rem,6vw,5.5rem)',
              lineHeight: 0.95,
              fontWeight: 900,
              letterSpacing: '-0.06em',
              marginBottom: '1.5rem',
            }}
          >
            Upload.
            <br />

            <span
              style={{
                background:
                  'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Analyze.
            </span>

            <br />
            Improve.
          </h1>

          <p
            style={{
              maxWidth: 520,
              fontSize: 18,
              lineHeight: 1.8,
              color: 'var(--text-2)',
              marginBottom: '2.5rem',
            }}
          >
            Get ATS insights, skill gaps,
            career matches, and resume
            optimization in seconds.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            {[
              'ATS Score',
              'Missing Skills',
              'Career Match',
              'Instant Feedback',
            ].map((item) => (
              <div
                key={item}
                style={{
                  background:
                    'rgba(255,255,255,0.05)',
                  border:
                    '1px solid rgba(255,255,255,0.08)',
                  padding: '12px 18px',
                  borderRadius: 14,
                  fontWeight: 600,
                  color: 'var(--text-2)',
                  backdropFilter:
                    'blur(18px)',
                }}
              >
                ✦ {item}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="glass fade-up-2"
          style={{
            padding: '3.5rem',
            height: '100%',
            minHeight: 620,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(135deg,rgba(45,212,191,0.05),rgba(139,92,246,0.05))',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 1,
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: 30,
                background:
                  'linear-gradient(135deg,rgba(45,212,191,0.18),rgba(139,92,246,0.18))',
                border:
                  '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 42,
                marginBottom: '1.8rem',
              }}
            >
              📄
            </div>

            <h2
              style={{
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: '-0.05em',
                marginBottom: 10,
              }}
            >
              Upload Resume
            </h2>

            <p
              style={{
                color: 'var(--text-2)',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              PDF, DOCX or TXT supported.
            </p>

            <label
              style={{
                display: 'block',
                border:
                  '1.5px dashed rgba(255,255,255,0.12)',
                borderRadius: 24,
                padding: '3rem 2rem',
                textAlign: 'center',
                background:
                  'rgba(255,255,255,0.03)',
                cursor: 'pointer',
                transition: '0.2s',
              }}
            >
              <input
                hidden
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(e) =>
                  setFile(e.target.files[0])
                }
              />

              <div
                style={{
                  fontSize: 48,
                  marginBottom: '1rem',
                }}
              >
                ⬆
              </div>

              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                Drop your file here
              </div>

              <div
                style={{
                  color: 'var(--text-3)',
                }}
              >
                or click to browse
              </div>
            </label>

            {file && (
              <div
                style={{
                  marginTop: '1.5rem',
                  background:
                    'rgba(255,255,255,0.05)',
                  border:
                    '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 18,
                  padding: '1rem',
                }}
              >
                <div
                  style={{
                    color: 'var(--teal)',
                    fontWeight: 700,
                  }}
                >
                  {file.name}
                </div>

                <div
                  style={{
                    color: 'var(--text-3)',
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  Ready for AI analysis
                </div>
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              style={{
                marginTop: '2rem',
                width: '100%',
                background:
                  'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                color: '#fff',
                border: 'none',
                padding: '18px',
                borderRadius: 18,
                fontSize: 16,
                fontWeight: 800,
                boxShadow:
                  '0 12px 32px rgba(139,92,246,0.28)',
                opacity:
                  !file || loading ? 0.7 : 1,
                cursor:
                  !file || loading
                    ? 'not-allowed'
                    : 'pointer',
              }}
            >
              {loading
                ? 'Analyzing...'
                : 'Analyze Resume →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}