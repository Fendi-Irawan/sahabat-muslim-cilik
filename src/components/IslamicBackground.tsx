export function IslamicBackground() {
  return (
    <div className="islamic-bg no-print" aria-hidden="true">
      {/* Soft drifting clouds */}
      <svg
        className="bg-cloud cloud-1"
        viewBox="0 0 180 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M36 58h106c14 0 25-10 25-23 0-12-9-22-21-23C141 4 130 0 118 0c-13 0-24 7-29 17-3-1-7-2-10-2-12 0-22 8-25 19-10 1-18 9-18 19 0 3 0 4 0 5z"
          fill="rgba(255,255,255,0.72)"
        />
      </svg>
      <svg
        className="bg-cloud cloud-2"
        viewBox="0 0 180 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M36 58h106c14 0 25-10 25-23 0-12-9-22-21-23C141 4 130 0 118 0c-13 0-24 7-29 17-3-1-7-2-10-2-12 0-22 8-25 19-10 1-18 9-18 19 0 3 0 4 0 5z"
          fill="rgba(255,255,255,0.58)"
        />
      </svg>

      {/* Cute swaying Islamic lanterns (fanoos) */}
      <div className="bg-lantern lantern-left">
        <div className="lantern-string" />
        <svg viewBox="0 0 48 72" width="42" height="62" fill="none">
          <path d="M24 2v8" stroke="#D4951A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 14h16l-2-5H18l-2 5z" fill="#087F78" />
          <path
            d="M14 14h20l5 16-5 24H14L9 30l5-16z"
            fill="#FFC93C"
            stroke="#D4951A"
            strokeWidth="2"
          />
          <path
            d="M18 22h12l3 9-3 15H18l-3-15 3-9z"
            fill="#FFF7D6"
            opacity="0.88"
          />
          <circle cx="24" cy="34" r="5" fill="#F2B33D" opacity="0.65" />
          <path d="M16 54h16l-2 6H18l-2-6z" fill="#045A54" />
          <circle cx="24" cy="63" r="3" fill="#D4951A" />
        </svg>
      </div>

      <div className="bg-lantern lantern-right">
        <div className="lantern-string short" />
        <svg viewBox="0 0 48 72" width="34" height="50" fill="none">
          <path d="M24 2v8" stroke="#D4951A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M16 14h16l-2-5H18l-2 5z" fill="#087F78" />
          <path
            d="M14 14h20l5 16-5 24H14L9 30l5-16z"
            fill="#FFD866"
            stroke="#D4951A"
            strokeWidth="2"
          />
          <path
            d="M18 22h12l3 9-3 15H18l-3-15 3-9z"
            fill="#FFFDF0"
            opacity="0.9"
          />
          <circle cx="24" cy="34" r="5" fill="#F59E0B" opacity="0.55" />
          <path d="M16 54h16l-2 6H18l-2-6z" fill="#045A54" />
          <circle cx="24" cy="63" r="3" fill="#D4951A" />
        </svg>
      </div>

      {/* Cute floating crescent moons & twinkling stars */}
      <svg className="bg-moon moon-1" viewBox="0 0 64 64" fill="none">
        <path
          d="M42 10A22 22 0 1 0 54 46a18 18 0 1 1-12-36z"
          fill="#FFC93C"
          stroke="#F2B33D"
          strokeWidth="1.5"
        />
      </svg>

      <span className="bg-twinkle tw-1">✦</span>
      <span className="bg-twinkle tw-2">★</span>
      <span className="bg-twinkle tw-3">✧</span>
      <span className="bg-twinkle tw-4">✦</span>
      <span className="bg-twinkle tw-5">★</span>
      <span className="bg-twinkle tw-6">✧</span>
      <span className="bg-bubble b-1" />
      <span className="bg-bubble b-2" />
      <span className="bg-bubble b-3" />
      <span className="bg-bubble b-4" />

      {/* Subtle rotating 8-point Islamic star pattern */}
      <svg className="bg-geo geo-1" viewBox="0 0 100 100" fill="none">
        <rect
          x="22"
          y="22"
          width="56"
          height="56"
          rx="6"
          stroke="#087F78"
          strokeWidth="3"
        />
        <rect
          x="22"
          y="22"
          width="56"
          height="56"
          rx="6"
          transform="rotate(45 50 50)"
          stroke="#087F78"
          strokeWidth="3"
        />
        <circle cx="50" cy="50" r="10" stroke="#F2B33D" strokeWidth="3" />
      </svg>
      <svg className="bg-geo geo-2" viewBox="0 0 100 100" fill="none">
        <rect
          x="22"
          y="22"
          width="56"
          height="56"
          rx="6"
          stroke="#087F78"
          strokeWidth="3"
        />
        <rect
          x="22"
          y="22"
          width="56"
          height="56"
          rx="6"
          transform="rotate(45 50 50)"
          stroke="#087F78"
          strokeWidth="3"
        />
      </svg>

      {/* Cute mosque dome silhouette along the bottom */}
      <svg
        className="bg-mosque"
        viewBox="0 0 600 90"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <path
          d="M0 90V66h38v-8c0-10 8-18 18-18s18 8 18 18v8h28V44h6l4-26 4 26h6v22h32c6-20 26-34 50-34s44 14 50 34h26V48c0-14 11-26 26-26s26 12 26 26v18h28c8-22 28-38 54-38s46 16 54 38h28V42h5l4-24 4 24h5v24h42v24H0z"
          fill="#087F78"
          opacity="0.1"
        />
        <circle cx="204" cy="24" r="3.5" fill="#F2B33D" opacity="0.55" />
        <circle cx="414" cy="20" r="3.5" fill="#F2B33D" opacity="0.55" />
      </svg>
    </div>
  );
}
