export function Logo() {
  return (
    <div className="logo-lockup" aria-label="Sag's besser Logo">
      <svg
        className="logo-mark"
        viewBox="0 0 96 96"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M16 19C16 12.9 20.9 8 27 8h42c6.1 0 11 4.9 11 11v31c0 6.1-4.9 11-11 11H48.8L30.4 78.5c-2.8 2.7-7.4.7-7.4-3.2V61.2C18.9 59.6 16 55.6 16 51V19Z"
          fill="#ff6b3d"
        />
        <path
          d="M29 26h38M29 38h26"
          stroke="#160b07"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M63.5 44.5c2.2 0 4 1.8 4 4v1.8c0 2.2-1.8 4-4 4h-1.8c-2.2 0-4-1.8-4-4v-1.8c0-2.2 1.8-4 4-4h1.8Z"
          fill="#160b07"
        />
        <path
          d="M74 19 84 9M78 29l12-2M63 13l3-12"
          stroke="#7de5d0"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <div className="logo-type">
        <span>Sag's</span>
        <strong>besser</strong>
      </div>
    </div>
  );
}
