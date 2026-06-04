export function RootLayout({ children }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#fafafa]">
      {/* TOP DECORATIVE ELEMENT */}
      <svg
        className="decor decor-top-left"
        viewBox="0 0 760 260"
        preserveAspectRatio="xMinYMin slice"
        aria-hidden="true"
      >
        {/* The bottom dark green layer*/}
        <path
          fill="#075a61"
          d="M0 0H760C690 90 550 160 380 180C210 200 120 260 0 260V0Z"
        />
        {/* Top mint layer */}
        <path
          fill="#c2ded6"
          d="M0 0H520C470 60 380 90 280 120C180 150 100 130 0 190V0Z"
        />
      </svg>

      {/* BOTTOM DECORATIVE ELEMENT */}
      <svg
        className="decor decor-bottom-right"
        viewBox="0 0 220 300"
        aria-hidden="true"
      >
        <path
          fill="#197963"
          d="M220 300H50C20 270 0 220 20 170C45 110 110 130 140 80C170 30 190 10 220 0V300Z"
        />
        <path
          fill="#c2ded6"
          d="M220 300H120C100 250 80 210 110 170C140 130 190 120 220 70V300Z"
        />
      </svg>

      {/* CONTENT */}
      <div className="relative z-10 max-w-[836px] mx-auto px-4">
        {children}
      </div>
    </main>
  );
}

export default RootLayout;
