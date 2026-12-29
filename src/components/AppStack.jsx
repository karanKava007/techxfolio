'use client'

import { layers } from '../data/process.js'

const PLATE = { width: 170, height: 310, rx: 24 }
const GAP = 94
const ISOMETRIC = 'matrix(0.866 0.5 -0.866 0.5 0 0)'
// Where the plate's right-hand corner lands after projection.
const CORNER = { x: 136, y: 85 }
const LABELLED_VIEW = { x: -280, y: -12, width: 680, height: 548 }
const PLAIN_VIEW = { x: -312, y: -12, width: 484, height: 560 }

const order = (i) => ({ '--i': i })

function InterfaceArt() {
  return (
    <g fill="#fff">
      <rect x="18" y="24" width="62" height="11" rx="5.5" />
      <circle cx="145" cy="29" r="9" opacity=".55" />
      <rect x="18" y="54" width="134" height="84" rx="13" opacity=".95" />
      <rect x="18" y="152" width="61" height="58" rx="11" opacity=".38" />
      <rect x="91" y="152" width="61" height="58" rx="11" opacity=".38" />
      <rect x="18" y="226" width="96" height="8" rx="4" opacity=".7" />
      <rect x="18" y="242" width="66" height="8" rx="4" opacity=".4" />
      <rect x="18" y="268" width="134" height="26" rx="13" opacity=".22" />
    </g>
  )
}

const NODES = [
  [38, 62],
  [132, 62],
  [34, 170],
  [138, 188],
  [85, 262],
]

function StateArt() {
  return (
    <g strokeWidth="1.8" style={{ stroke: 'var(--state-line)' }}>
      <path className="flow" fill="none" d={NODES.map(([x, y]) => `M85 155 ${x} ${y}`).join('')} />
      <circle cx="85" cy="155" r="27" fill="#5a90ff" stroke="none" />
      {NODES.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="13" style={{ fill: 'var(--state-node)' }} />
      ))}
    </g>
  )
}

function NativeArt() {
  return (
    <g strokeWidth="1.5" style={{ stroke: 'var(--native-line)' }}>
      {[28, 98, 168, 238].flatMap((y, row) =>
        [24, 96].map((x, column) => {
          const filled = (row + column) % 3 === 0
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="50"
              height="50"
              rx="11"
              fill={filled ? '#8b7bff' : 'none'}
              className={filled ? 'chip' : undefined}
              style={order(row * 2 + column)}
            />
          )
        }),
      )}
      <path fill="none" d="M74 53h22M74 123h22M74 193h22M74 263h22" />
    </g>
  )
}

function ReleaseArt() {
  return (
    <g>
      <rect x="20" y="28" width="58" height="254" rx="13" fill="#5a90ff" />
      <rect x="92" y="28" width="58" height="254" rx="13" fill="#8b7bff" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path className="launch" d="m35 172 14-14 14 14m-14-13v42" />
        <path className="launch" style={order(1)} d="m107 172 14-14 14 14m-14-13v42" />
      </g>
    </g>
  )
}

// Same order as the layers in data/process.js.
const looks = [
  { face: '#2a62f5', edge: '#173a9c', Art: InterfaceArt },
  { face: 'var(--state-face)', edge: 'var(--state-edge)', Art: StateArt },
  { face: 'var(--native-face)', edge: 'var(--native-edge)', Art: NativeArt },
  { face: 'var(--release-face)', edge: 'var(--release-edge)', Art: ReleaseArt },
]

const percent = (value, start, size) => `${((value - start) / size) * 100}%`

/**
 * Exploded view of a mobile app, from the screen down to the store builds.
 * active: index of the layer to pull out, or null.
 * intro: play the opening animation. labels: name the layers beside the stack.
 */
export default function AppStack({ active = null, onActivate, intro = false, labels = false }) {
  const view = labels ? LABELLED_VIEW : PLAIN_VIEW
  const dim = (index) => (active === null || active === index ? 1 : 0.4)

  return (
    <figure
      className={`relative mx-auto w-full max-w-[680px] ${intro ? 'stack-intro' : ''}`}
      aria-hidden={labels ? undefined : true}
      onMouseLeave={() => onActivate?.(null)}
    >
      {labels && (
        <figcaption className="sr-only">
          The layers of a mobile app that Karan works on:{' '}
          {layers.map(({ title, detail }) => `${title}: ${detail}`).join('. ')}.
        </figcaption>
      )}

      <svg
        viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`}
        className="block w-full overflow-visible"
        aria-hidden="true"
      >
        {looks
          .map(({ face, edge, Art }, index) => (
            <g key={layers[index].title} transform={`translate(0 ${index * GAP})`}>
              <g
                className="plate"
                style={{
                  '--closed': `${(1.5 - index) * GAP * 0.86}px`,
                  transform: active === index ? 'translate(-26px, 15px)' : undefined,
                }}
                onMouseEnter={() => onActivate?.(index)}
              >
                <g className="plate-float" style={order(index)}>
                  <rect
                    {...PLATE}
                    transform={`translate(0 9) ${ISOMETRIC}`}
                    style={{ fill: edge }}
                  />
                  <g transform={ISOMETRIC}>
                    <rect {...PLATE} strokeWidth="1.5" style={{ fill: face, stroke: edge }} />
                    <Art />
                  </g>
                  {/* Fades an inactive plate while it still covers the ones below. */}
                  <g className="plate-veil" style={{ opacity: 1 - dim(index) }}>
                    <rect {...PLATE} transform={`translate(0 9) ${ISOMETRIC}`} />
                    <rect {...PLATE} transform={ISOMETRIC} strokeWidth="1.5" />
                  </g>
                </g>
              </g>
              {labels && (
                <path
                  className="stack-label"
                  style={{
                    ...order(index),
                    opacity: dim(index),
                    stroke: 'var(--color-line-strong)',
                  }}
                  d={`M${CORNER.x + 10} ${CORNER.y}H178`}
                  strokeWidth="1.5"
                />
              )}
            </g>
          ))
          .reverse()}
      </svg>

      {labels && (
        <div aria-hidden="true">
          {layers.map(({ title, detail }, index) => (
            <div
              key={title}
              onMouseEnter={() => onActivate?.(index)}
              className="stack-label absolute w-[31%] -translate-y-[0.7rem] leading-snug"
              style={{
                ...order(index),
                left: percent(190, view.x, view.width),
                top: percent(CORNER.y + index * GAP, view.y, view.height),
                opacity: dim(index),
              }}
            >
              <span className="block text-sm font-semibold sm:text-base">{title}</span>
              <span className="hidden text-sm text-muted sm:block lg:hidden xl:block">
                {detail}
              </span>
            </div>
          ))}
        </div>
      )}
    </figure>
  )
}
