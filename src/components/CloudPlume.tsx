export default function CloudPlume() {
  return (
    <div className="cloud-plume" aria-hidden="true">
      <svg className="cloud-svg-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="billow-cloud-filter" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="5"
              seed="14"
              result="turbulence"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale="68"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="cloud-billow-wrap">
        <div className="cloud-shadow-base" />
        <div className="cloud-puff puff-center" />
        <div className="cloud-puff puff-upper-left" />
        <div className="cloud-puff puff-upper-right" />
        <div className="cloud-puff puff-mid-left" />
        <div className="cloud-puff puff-mid-right" />
        <div className="cloud-puff puff-lower-left" />
        <div className="cloud-puff puff-lower-right" />
        <div className="cloud-rim-light" />
      </div>
    </div>
  );
}