const PLATES = [
  { y: 74, spread: '14px', opacity: 0.35 },
  { y: 37, spread: '0px', opacity: 0.65 },
  { y: 0, spread: '-14px', opacity: 1 },
]

// Alternate cards face the other way so the grid does not repeat itself.
const FACING = [
  { matrix: 'matrix(0.866 0.5 -0.866 0.5 0 0)', x: 201, y: 98 },
  { matrix: 'matrix(0.866 -0.5 0.866 0.5 0 0)', x: 36, y: 150 },
]

const getInitials = (name) =>
  name
    .split(/[\s.]+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

/** Shown until a project has a screenshot. */
export default function ProjectPlaceholder({ name, index }) {
  const facing = FACING[(index + Math.floor(index / 4)) % 2]
  const tint = `color-mix(in oklab, #2a62f5, #8b7bff ${(index * 100) / 7}%)`

  return (
    <svg
      viewBox="22 28 276 345"
      className="size-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g transform={`translate(${facing.x} ${facing.y})`}>
        {PLATES.map(({ y, spread, opacity }, plate) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <g className="mini-plate" style={{ '--spread': spread }}>
              <g transform={facing.matrix}>
                <rect
                  width="104"
                  height="182"
                  rx="16"
                  strokeWidth="1.5"
                  style={{
                    fill: plate === 2 ? tint : 'var(--color-base-700)',
                    stroke: tint,
                    strokeOpacity: opacity,
                  }}
                />
                {plate === 2 && (
                  <text
                    x="52"
                    y="107"
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="46"
                    fontWeight="700"
                    letterSpacing="-2"
                  >
                    {getInitials(name)}
                  </text>
                )}
              </g>
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}
