import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function Dashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const saved = sessionStorage.getItem('resumeData')

    if (!saved) {
      navigate('/upload')
      return
    }

    setData(JSON.parse(saved))
  }, [navigate])

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isTablet = width < 1100
  const isMobile = width < 768

  const courses = [
    {
      title: 'Frontend Development',
      platform: 'Coursera',
      link: 'https://www.coursera.org',
    },
    {
      title: 'Machine Learning',
      platform: 'Udemy',
      link: 'https://www.udemy.com',
    },
    {
      title: 'Power BI Analytics',
      platform: 'Microsoft Learn',
      link: 'https://learn.microsoft.com',
    },
    {
      title: 'SQL Bootcamp',
      platform: 'freeCodeCamp',
      link: 'https://www.freecodecamp.org',
    },
  ]

  const downloadReport = async () => {
    const input = document.getElementById('dashboard-report')
    if (!input) return

    const canvas = await html2canvas(input, {
      scale: 2,
      backgroundColor: '#0b1020',
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('ResumeIQ-Report.pdf')
  }

  if (!data) return null

  return (
    <div
      id="dashboard-report"
      className="grid-bg"
      style={{
        minHeight: '100vh',
        padding: isMobile ? '1rem' : '1.5rem',
        color: 'white',
      }}
    >
      {/* TOP NAV */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            fontSize: isMobile ? 28 : 34,
            fontWeight: 900,
            letterSpacing: '-0.05em',
          }}
        >
          Resume
          <span
            style={{
              background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            IQ
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '0.8rem',
            flexWrap: 'wrap',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          <button
            onClick={downloadReport}
            style={{
              flex: isMobile ? 1 : 'unset',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff',
              padding: '14px 20px',
              borderRadius: 16,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Download
          </button>

          <button
            onClick={() => navigate('/upload')}
            style={{
              flex: isMobile ? 1 : 'unset',
              background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              border: 'none',
              color: '#fff',
              padding: '14px 20px',
              borderRadius: 16,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Analyze Another
          </button>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isTablet ? '1fr' : '260px 1fr 320px',
          gap: '1.5rem',
          alignItems: 'start',
        }}
      >
        {/* SIDEBAR */}
        <div
          className="glass"
          style={{
            padding: '1.5rem',
            borderRadius: 28,
            position: isTablet ? 'relative' : 'sticky',
            top: 20,
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 900,
              marginBottom: '1.5rem',
            }}
          >
            {data.candidate?.name?.[0] || 'C'}
          </div>

          <div
            style={{
              fontSize: 26,
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: 10,
            }}
          >
            {data.candidate?.name || 'Candidate'}
          </div>

          <div
            style={{
              color: 'var(--text-2)',
              marginBottom: '2rem',
            }}
          >
            {data.candidate?.title || 'Resume Analysis'}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(4,1fr)' : '1fr',
              gap: '1rem',
            }}
          >
            {['ATS Optimized', 'AI Scanned', 'Career Ready', 'Skill Checked'].map((item) => (
              <div
                key={item}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  padding: '14px',
                  borderRadius: 16,
                  color: 'var(--text-2)',
                  fontWeight: 600,
                }}
              >
                ✦ {item}
              </div>
            ))}
          </div>
        </div>

        {/* CENTER */}
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {/* HERO */}
          <div
            className="glass"
            style={{
              padding: isMobile ? '1.5rem' : '2rem',
              borderRadius: 30,
              background:
                'linear-gradient(135deg,rgba(45,212,191,0.10),rgba(139,92,246,0.10))',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: width < 950 ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: width < 950 ? 'flex-start' : 'center',
                gap: '2rem',
              }}
            >
              <div>
                <div
                  style={{
                    color: 'var(--teal)',
                    fontSize: 12,
                    letterSpacing: '0.1em',
                    fontWeight: 700,
                    marginBottom: 20,
                  }}
                >
                  AI REPORT GENERATED
                </div>

                <h1
                  style={{
                    fontSize: isMobile ? 44 : 70,
                    lineHeight: 0.95,
                    fontWeight: 900,
                    letterSpacing: '-0.06em',
                    marginBottom: 18,
                  }}
                >
                  Resume
                  <br />
                  Intelligence.
                </h1>

                <p
                  style={{
                    color: 'var(--text-2)',
                    maxWidth: 500,
                    lineHeight: 1.8,
                    fontSize: 16,
                  }}
                >
                  Advanced ATS analysis powered by AI. Optimize your resume and
                  improve hiring visibility instantly.
                </p>
              </div>

              {/* ATS CIRCLE */}
              <div
                style={{
                  width: isMobile ? 210 : 260,
                  height: isMobile ? 210 : 260,
                  borderRadius: '50%',
                  background:
                    'conic-gradient(#2dd4bf 0%, #8b5cf6 85%, rgba(255,255,255,0.08) 85%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  alignSelf: isMobile ? 'center' : 'auto',
                }}
              >
                <div
                  style={{
                    width: isMobile ? 155 : 190,
                    height: isMobile ? 155 : 190,
                    borderRadius: '50%',
                    background: '#0b1020',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: isMobile ? 52 : 72,
                      fontWeight: 900,
                      background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {data.atsScore}
                  </div>

                  <div
                    style={{
                      color: 'var(--text-3)',
                      marginTop: 6,
                      fontSize: 13,
                    }}
                  >
                    ATS SCORE
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ANALYTICS */}
          <div
            className="glass"
            style={{
              padding: '1.8rem',
              borderRadius: 28,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)',
                gap: '1rem',
              }}
            >
              {[
                ['Keywords', data.atsBreakdown?.keywords || 0],
                ['Formatting', data.atsBreakdown?.formatting || 0],
                ['Readability', data.atsBreakdown?.readability || 0],
                ['Impact', data.atsBreakdown?.impact || 0],
              ].map(([label, value]) => (
                <div key={label}>
                  <div style={{ color: 'var(--text-3)', marginBottom: 10 }}>
                    {label}
                  </div>

                  <div
                    style={{
                      fontSize: isMobile ? 32 : 42,
                      fontWeight: 900,
                      marginBottom: 10,
                    }}
                  >
                    {value}%
                  </div>

                  <div
                    style={{
                      height: 8,
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 999,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${value}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CAREERS */}
          <div className="glass" style={{ padding: '2rem', borderRadius: 28 }}>
            <h2 style={{ fontSize: isMobile ? 28 : 34, fontWeight: 900, marginBottom: '1.5rem' }}>
              Career Matches
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2,1fr)',
                gap: '1rem',
              }}
            >
              {data.careerPaths?.map((career) => (
                <div
                  key={career.title}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: '1.5rem',
                    borderRadius: 22,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
                        📊 {career.title}
                      </div>
                      <div style={{ color: 'var(--text-3)' }}>{career.salary}</div>
                    </div>

                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: 20,
                        flexShrink: 0,
                      }}
                    >
                      {career.match}%
                    </div>
                  </div>

                  <div
                    style={{
                      height: 10,
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 999,
                      overflow: 'hidden',
                      marginBottom: 12,
                    }}
                  >
                    <div
                      style={{
                        width: `${career.match}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                      }}
                    />
                  </div>

                  <div style={{ color: 'var(--text-2)' }}>
                    Growth: {career.growth}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COURSES */}
          <div className="glass" style={{ padding: '2rem', borderRadius: 28 }}>
            <h2 style={{ fontSize: isMobile ? 28 : 34, fontWeight: 900, marginBottom: '1.5rem' }}>
              Recommended Courses
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2,1fr)',
                gap: '1rem',
              }}
            >
              {courses.map((course) => (
                <a
                  key={course.title}
                  href={course.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      padding: '1.5rem',
                      borderRadius: 22,
                    }}
                  >
                    <div style={{ color: 'var(--teal)', fontWeight: 700, marginBottom: 10 }}>
                      {course.platform}
                    </div>

                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: '#fff',
                        marginBottom: 14,
                      }}
                    >
                      {course.title}
                    </div>

                    <div style={{ color: '#8b5cf6', fontWeight: 700 }}>
                      Open Course →
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
            position: isTablet ? 'relative' : 'sticky',
            top: 20,
          }}
        >
          {/* STRONG SKILLS */}
          <div className="glass" style={{ padding: '1.8rem', borderRadius: 28 }}>
            <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: '1.5rem' }}>
              Strong Skills
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {data.strongSkills?.map((skill) => (
                <div
                  key={skill}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 14,
                    background: 'rgba(45,212,191,0.10)',
                    border: '1px solid rgba(45,212,191,0.16)',
                    color: 'var(--teal)',
                    fontWeight: 700,
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* MISSING */}
          <div className="glass" style={{ padding: '1.8rem', borderRadius: 28 }}>
            <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: '1.5rem' }}>
              Missing Skills
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {data.missingSkills?.map((skill) => (
                <div
                  key={skill}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 14,
                    background: 'rgba(139,92,246,0.10)',
                    border: '1px solid rgba(139,92,246,0.16)',
                    color: '#c4b5fd',
                    fontWeight: 700,
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* QUICK WINS */}
          <div className="glass" style={{ padding: '1.8rem', borderRadius: 28 }}>
            <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: '1.5rem' }}>
              Quick Wins
            </h2>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {data.quickWins?.map((tip, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    ⚡
                  </div>

                  <div style={{ color: 'var(--text-2)', lineHeight: 1.7 }}>
                    {tip}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FEEDBACK */}
          <div className="glass" style={{ padding: '1.8rem', borderRadius: 28 }}>
            <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: '1rem' }}>
              ATS Feedback
            </h2>

            <p style={{ color: 'var(--text-2)', lineHeight: 1.8 }}>
              {data.atsFeedback}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}