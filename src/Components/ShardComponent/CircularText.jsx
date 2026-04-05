
const CircularText = ({
  text = '',
  spinDuration = 20,
  className = '',
  children,
}) => {
  const radius = 80
  const size = (radius + 20) * 2
  const duration = spinDuration

  const chars = text.split('')
  const angleStep = 360 / chars.length

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}

    >
      {/* Spinning text ring */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute top-0 left-0"
        style={{
          animation: duration > 0 ? `spin ${duration}s linear infinite` : 'none',
        }}
      >
        <defs>
          <path
            id="circularPath"
            d={`
              M ${size / 2}, ${size / 2 - radius}
              a ${radius},${radius} 0 1,1 -0.01,0
            `}
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="12"
          fontWeight="600"
          letterSpacing="2"
          className="uppercase"
        >
          <textPath href="#circularPath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center content (children) */}
      <div className="relative z-10 flex items-center justify-center">
        {children}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default CircularText
