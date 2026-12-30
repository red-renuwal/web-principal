const Ondas = () => {
  return (
    <div className="relative -mb-px h-24 w-full overflow-hidden md:h-36">
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Onda trasera: verde luminoso */}
        <path
          d="M0,65 C240,0 480,120 720,65 C960,10 1200,100 1440,45 L1440,160 L0,160 Z"
          fill="#10b981"
          opacity="0.5"
        />

        {/* Onda intermedia: verde oscuro */}
        <path
          d="M0,85 C300,150 480,20 720,85 C960,150 1200,30 1440,90 L1440,160 L0,160 Z"
          fill="#065f46"
        />

        {/* Onda delantera: color del footer */}
        <path
          d="M0,110 C240,60 480,150 720,105 C960,60 1200,145 1440,100 L1440,160 L0,160 Z"
          fill="#022c22"
        />
      </svg>
    </div>
  );
};

export default Ondas;
