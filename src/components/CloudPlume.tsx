import type { CSSProperties } from "react";

// ==========================================================================
// CLOUD PLUME COLORS & IMAGE SETTING (CHANGE HERE)
// Set USE_IMAGE_ASSET = true to render /pictures/cloud.png.png instead of
// the animated billowing cloud cluster.
// ==========================================================================
const USE_IMAGE_ASSET = false;
const CLOUD_IMAGE_SRC = "/pictures/cloud.png.png";

const CLOUD_COLOR_LIGHT = "#93e1ff";
const CLOUD_COLOR_BRIGHT = "#0ea5e9";
const CLOUD_COLOR_MID = "#0284c7";
const CLOUD_COLOR_DEEP = "#041638";

export default function CloudPlume() {
  if (USE_IMAGE_ASSET) {
    return (
      <div className="cloud-plume cloud-plume--image" aria-hidden="true">
        <img
          src={CLOUD_IMAGE_SRC}
          alt=""
          className="cloud-plume-img"
        />
      </div>
    );
  }

  return (
    <div className="cloud-plume" aria-hidden="true">
      <svg
        className="cloud-svg-defs"
        width="0"
        height="0"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="billow-cloud-filter"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.024 0.030"
              numOctaves="6"
              seed="24"
              result="turbulence"
            />

            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale="88"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div
        className="cloud-billow-wrap"
        style={
          {
            "--cloud-highlight": CLOUD_COLOR_LIGHT,
            "--cloud-bright": CLOUD_COLOR_BRIGHT,
            "--cloud-mid": CLOUD_COLOR_MID,
            "--cloud-shadow": CLOUD_COLOR_DEEP,
          } as CSSProperties
        }
      >
        <div className="cloud-shadow-base" />

        <div className="cloud-puff puff-center" />
        <div className="cloud-puff puff-upper-left" />
        <div className="cloud-puff puff-upper-right" />

        <div className="cloud-puff puff-mid-left" />
        <div className="cloud-puff puff-mid-right" />

        <div className="cloud-puff puff-lower-left" />
        <div className="cloud-puff puff-lower-right" />
        <div className="cloud-puff puff-bottom-tip" />

        <div className="cloud-rim-light" />
      </div>
    </div>
  );
}