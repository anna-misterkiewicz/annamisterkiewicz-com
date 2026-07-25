"use client";

import { useCallback, useState } from "react";

const slides = [
  {
    src: "/projects/inverness/01-topography.webp",
    title: "Topographic framework",
    method: "Elevation · Hillshade · Hydrology",
    description:
      "Regional terrain model combining elevation, shaded relief, rivers, shoreline and the four recorded-site categories. This establishes the spatial structure used throughout the analysis.",
  },
  {
    src: "/projects/inverness/02-landsat.webp",
    title: "Landsat 8 study-area composite",
    method: "Remote sensing · RGB composite",
    description:
      "Visible-band Landsat imagery provides geographic context and a consistent reference for settlement, coastline, vegetation and agricultural land across the three firths.",
  },
  {
    src: "/projects/inverness/03-hillshade-farmland.webp",
    title: "Morning hillshade and land-use proxy",
    method: "Terrain illumination · Soil interpretation",
    description:
      "A summer-morning hillshade makes terrain form legible, while selected soil classes identify areas potentially suitable for cultivation. The farmland layer is treated as a cautious proxy rather than a direct reconstruction.",
  },
  {
    src: "/projects/inverness/04-slope.webp",
    title: "Terrain slope",
    method: "DEM derivative · Surface gradient",
    description:
      "Slope classes quantify terrain steepness across the study area and support comparison between recorded locations and the wider land surface.",
  },
  {
    src: "/projects/inverness/05-aspect.webp",
    title: "Slope aspect",
    method: "DEM derivative · Directional exposure",
    description:
      "Aspect modelling records the direction faced by each terrain cell, enabling assessment of site orientation and exposure alongside elevation, slope and morning illumination.",
  },
  {
    src: "/projects/inverness/06-forts-viewshed.webp",
    title: "Cumulative visibility from forts and duns",
    method: "Viewshed analysis · Cumulative coverage",
    description:
      "Overlapping viewsheds show how many fort or dun locations can theoretically observe each part of the landscape. Coverage extends across substantial areas of the firths and their approaches.",
  },
  {
    src: "/projects/inverness/07-burials-viewshed.webp",
    title: "Visibility from barrows and cairns",
    method: "Viewshed analysis · Burial locations",
    description:
      "The burial sample is small, but each location occupies a shoreline position with broad visibility over water. The pattern is presented as a focused research hypothesis, not a general rule.",
  },
  {
    src: "/projects/inverness/08-symbol-stones-viewshed.webp",
    title: "Cumulative visibility from symbol stones",
    method: "Viewshed analysis · Cultural markers",
    description:
      "Visibility is densest around Cromarty Firth, with selected locations also commanding extensive views across land and water. The output distinguishes local concentration from regional reach.",
  },
  {
    src: "/projects/inverness/09-timber-hall-viewshed.webp",
    title: "Balmachree timber-hall viewshed",
    method: "Single-site viewshed · Intervisibility",
    description:
      "The single-site model demonstrates broad theoretical visibility across Moray and Beauly Firths and supports examination of intervisibility with locations on the opposite shore.",
  },
  {
    src: "/projects/inverness/10-site-locations.webp",
    title: "Complete analysed-site inventory",
    method: "Point data · Spatial distribution",
    description:
      "Named locations provide the full analytical inventory and make the clustering of sites around the Beauly, Moray and Cromarty Firths directly comparable.",
  },
] as const;

export default function InvernessGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const move = useCallback((direction: number) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  }, []);

  const slide = slides[activeIndex];
  const slideNumber = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      className="map-gallery"
      aria-labelledby="map-gallery-title"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <style>{`
        .map-gallery {
          padding: 96px var(--gutter) 108px;
          background: #ebe7dc;
          outline-offset: -6px;
        }
        .map-gallery-heading {
          display: grid;
          grid-template-columns: 25% 1fr;
          gap: 28px;
          margin-bottom: 44px;
        }
        .map-gallery-heading > span,
        .map-gallery-method,
        .map-gallery-count {
          font: .68rem var(--font-geist-mono);
          text-transform: uppercase;
          letter-spacing: .1em;
        }
        .map-gallery-heading > span {
          padding-top: 9px;
          color: var(--muted);
        }
        .map-gallery-heading h2 {
          max-width: 850px;
          margin: 0 0 18px;
          font-size: clamp(2.6rem, 5vw, 5rem);
          line-height: .98;
          letter-spacing: -.05em;
          font-weight: 480;
        }
        .map-gallery-heading p {
          max-width: 650px;
          margin: 0;
          color: var(--muted);
          line-height: 1.7;
        }
        .map-gallery-stage {
          margin: 0;
          border: 1px solid var(--line);
          background: var(--paper);
          box-shadow: 0 26px 60px rgba(20, 44, 36, .09);
        }
        .map-gallery-image-wrap {
          position: relative;
          display: flex;
          min-height: 430px;
          align-items: center;
          justify-content: center;
          padding: 30px;
          overflow: hidden;
          background: #d9ded4;
        }
        .map-gallery-image-wrap img {
          display: block;
          width: 100%;
          max-height: 760px;
          object-fit: contain;
          animation: map-gallery-enter .28s ease-out;
        }
        .map-gallery-count {
          position: absolute;
          top: 18px;
          right: 18px;
          padding: 8px 10px;
          color: var(--ink);
          background: rgba(244, 241, 232, .9);
          border: 1px solid rgba(20, 44, 36, .14);
        }
        .map-gallery-caption {
          display: grid;
          grid-template-columns: 25% 1fr auto;
          gap: 28px;
          align-items: start;
          padding: 30px;
          border-top: 1px solid var(--line);
        }
        .map-gallery-method {
          color: var(--muted);
          line-height: 1.6;
        }
        .map-gallery-copy h3 {
          margin: 0 0 12px;
          font-size: clamp(1.5rem, 2.7vw, 2.6rem);
          line-height: 1.05;
          letter-spacing: -.035em;
          font-weight: 520;
        }
        .map-gallery-copy p {
          max-width: 690px;
          margin: 0;
          color: var(--muted);
          line-height: 1.7;
        }
        .map-gallery-arrows {
          display: flex;
          gap: 10px;
        }
        .map-gallery-arrows button {
          width: 48px;
          height: 48px;
          border: 1px solid var(--line);
          border-radius: 50%;
          background: transparent;
          color: var(--ink);
          cursor: pointer;
          font-size: 1.1rem;
          transition: background .2s, color .2s, border-color .2s;
        }
        .map-gallery-arrows button:hover,
        .map-gallery-arrows button:focus-visible {
          border-color: var(--forest);
          background: var(--forest);
          color: #fff;
        }
        .map-gallery-index {
          display: grid;
          grid-template-columns: repeat(10, 1fr);
          gap: 8px;
          margin-top: 16px;
        }
        .map-gallery-index button {
          min-height: 42px;
          border: 1px solid var(--line);
          background: rgba(255,255,255,.42);
          color: var(--muted);
          cursor: pointer;
          font: .65rem var(--font-geist-mono);
          transition: background .2s, color .2s, border-color .2s;
        }
        .map-gallery-index button[aria-current="true"] {
          border-color: var(--forest);
          background: var(--forest);
          color: #fff;
        }
        .map-gallery-index button:hover,
        .map-gallery-index button:focus-visible {
          border-color: var(--forest);
          color: var(--ink);
        }
        .map-gallery-index button[aria-current="true"]:hover,
        .map-gallery-index button[aria-current="true"]:focus-visible {
          color: #fff;
        }
        @keyframes map-gallery-enter {
          from { opacity: .35; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @media (max-width: 800px) {
          .map-gallery {
            padding: 70px 20px 78px;
          }
          .map-gallery-heading,
          .map-gallery-caption {
            grid-template-columns: 1fr;
          }
          .map-gallery-image-wrap {
            min-height: 300px;
            padding: 12px;
          }
          .map-gallery-caption {
            gap: 16px;
            padding: 24px;
          }
          .map-gallery-arrows {
            justify-content: flex-end;
          }
          .map-gallery-index {
            grid-template-columns: repeat(5, 1fr);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .map-gallery-image-wrap img { animation: none; }
        }
      `}</style>

      <div className="map-gallery-heading">
        <span>Project maps / 10 outputs</span>
        <div>
          <h2 id="map-gallery-title">The analytical sequence.</h2>
          <p>
            Source imagery, terrain derivatives and visibility models are presented
            as a single workflow. Use the controls or arrow keys to move through the outputs.
          </p>
        </div>
      </div>

      <figure className="map-gallery-stage" aria-live="polite">
        <div className="map-gallery-image-wrap">
          <img key={slide.src} src={slide.src} alt={slide.title} />
          <span className="map-gallery-count">{slideNumber} / {slides.length}</span>
        </div>
        <figcaption className="map-gallery-caption">
          <span className="map-gallery-method">{slide.method}</span>
          <div className="map-gallery-copy">
            <h3>{slide.title}</h3>
            <p>{slide.description}</p>
          </div>
          <div className="map-gallery-arrows" aria-label="Gallery controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous map">&#8592;</button>
            <button type="button" onClick={() => move(1)} aria-label="Next map">&#8594;</button>
          </div>
        </figcaption>
      </figure>

      <div className="map-gallery-index" aria-label="Choose a map">
        {slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Show map ${index + 1}: ${item.title}`}
            aria-current={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            {String(index + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </section>
  );
}
