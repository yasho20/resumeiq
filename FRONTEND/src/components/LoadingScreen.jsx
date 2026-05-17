import { useEffect, useState } from 'react'

const steps = [
  'Scanning Resume...',
  'Checking ATS Compatibility...',
  'Analyzing Skills...',
  'Matching Career Paths...',
  'Generating AI Insights...',
]

export default function LoadingScreen() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length)
    }, 1400)

    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="grid-bg"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(45,212,191,0.18), transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.16), transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Main */}
      <div
        className="glass"
        style={{
          width: 520,
          padding: '3rem',
          borderRadius: 32,
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Loader Circle */}
        <div
          style={{
            width: 130,
            height: 130,
            margin: '0 auto 2rem',
            borderRadius: '50%',
            border: '6px solid rgba(255,255,255,0.06)',
            borderTop:
              '6px solid var(--teal)',
            borderRight:
              '6px solid var(--purple)',
            animation: 'spin 1s linear infinite',
          }}
        />

        {/* Title */}
        <h1
          style={{
            fontSize: 42,
            fontWeight: 900,
            letterSpacing: '-0.05em',
            marginBottom: '1rem',
          }}
        >
          AI Analysis
        </h1>

        {/* Dynamic Text */}
        <p
          style={{
            color: 'var(--text-2)',
            fontSize: 18,
            marginBottom: '2rem',
            minHeight: 28,
            transition: '0.3s',
          }}
        >
          {steps[step]}
        </p>

        {/* Progress */}
        <div
          style={{
            height: 10,
            borderRadius: 999,
            background:
              'rgba(255,255,255,0.06)',
            overflow: 'hidden',
            marginBottom: '1rem',
          }}
        >
          <div
            style={{
              width: `${((step + 1) / steps.length) * 100}%`,
              height: '100%',
              borderRadius: 999,
              background:
                'linear-gradient(135deg,#2dd4bf,#8b5cf6)',
              transition: '0.5s',
            }}
          />
        </div>

        <div
          style={{
            color: 'var(--text-3)',
            fontSize: 13,
            letterSpacing: '0.08em',
          }}
        >
          POWERED BY RESUMEIQ AI
        </div>
      </div>
    </div>
  )
}