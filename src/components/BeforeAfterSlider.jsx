import { MoveHorizontal } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'

export default function BeforeAfterSlider({ pair }) {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(52)
  const [isDragging, setIsDragging] = useState(false)

  const updatePosition = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    const percent = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.max(4, Math.min(96, percent)))
  }, [])

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
    updatePosition(e.clientX)
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    updatePosition(e.clientX)
  }

  const handlePointerUp = (e) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId)
      setIsDragging(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPosition((p) => Math.max(4, p - 4))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPosition((p) => Math.min(96, p + 4))
    }
  }

  return (
    <div className="relative grid items-center gap-8 overflow-hidden rounded-3xl border border-[#F7F6F2]/12 bg-[#25232A]/90 p-5 backdrop-blur-md shadow-beauty sm:p-8 lg:grid-cols-12 lg:gap-12">
      {/* Soft Glow Behind Comparison Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 hidden h-64 w-64 rounded-full bg-[#B9B0C9]/14 blur-[80px] md:block"
      />

      {/* Interactive Paired Image Canvas */}
      <div className="relative z-10 lg:col-span-6">
        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label="Before and after makeup comparison slider"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative mx-auto aspect-[3/4] w-full max-w-md select-none overflow-hidden rounded-2xl border border-[#F7F6F2]/14 bg-[#18161B] touch-none cursor-ew-resize focus:outline-2 focus:outline-[#D69FAE]"
        >
          {/* After Image */}
          <img
            src={pair.afterImage}
            alt={pair.afterLabel}
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Clipped Before Image */}
          <img
            src={pair.beforeImage}
            alt={pair.beforeLabel}
            draggable={false}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Glass Labels */}
          <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-[#18161B]/82 px-3 py-1 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#F7F6F2] backdrop-blur-sm">
            {pair.beforeLabel}
          </span>
          <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-[#F7F6F2]/92 px-3 py-1 text-[9px] font-semibold tracking-[0.18em] uppercase text-[#18161B] backdrop-blur-sm">
            {pair.afterLabel}
          </span>

          {/* Vertical Hairline & Rose Handle */}
          <div
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
          >
            <div className="mx-auto h-full w-[2px] bg-[#F7F6F2]" />
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F7F6F2] bg-[#D69FAE] text-[#18161B] shadow-beauty">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Narrative & Touch-Friendly Preset Pills */}
      <div className="relative z-10 lg:col-span-6">
        <span className="inline-block rounded-full bg-[#B9B0C9]/20 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
          {pair.subtitle}
        </span>

        <h3 className="mt-4 font-serif text-3xl font-normal text-[#F7F6F2] sm:text-4xl">
          {pair.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#F7F6F2]/75">
          {pair.caption}
        </p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setPosition(92)}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              position > 75
                ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#18161B]'
                : 'border-[#F7F6F2]/25 text-[#F7F6F2] hover:border-[#D69FAE]'
            }`}
          >
            Bare Skin Prep
          </button>

          <button
            type="button"
            onClick={() => setPosition(50)}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              position >= 30 && position <= 75
                ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#18161B]'
                : 'border-[#F7F6F2]/25 text-[#F7F6F2] hover:border-[#D69FAE]'
            }`}
          >
            50 / 50 Split
          </button>

          <button
            type="button"
            onClick={() => setPosition(8)}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              position < 30
                ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#18161B]'
                : 'border-[#F7F6F2]/25 text-[#F7F6F2] hover:border-[#D69FAE]'
            }`}
          >
            Finished Editorial
          </button>
        </div>

        <p className="mt-5 text-xs text-[#F7F6F2]/60">
          Drag horizontally or tap any preset pill to compare natural skin prep
          with finished sculptural detail.
        </p>
      </div>
    </div>
  )
}
