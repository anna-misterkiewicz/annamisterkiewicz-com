import { notFound } from "next/navigation";
import { invernessTopographyImage } from "../../project-media/inverness-image";

type ProjectSection = {
  number: string;
  title: string;
  body: string;
};

type ProjectImage = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

type ProjectResult = {
  eyebrow: string;
  title: string;
  body?: string;
  link?: {
    href: string;
    label: string;
  };
};

type Project = {
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  facts: [string, string][];
  sections: ProjectSection[];
  leadImage?: ProjectImage;
  result?: ProjectResult;
};

const projects: Record<string, Project> = {
  mongolia: {
    index: "01",
    eyebrow: "GIS · Satellite imagery · Spatial analysis · Research",
    title: "Landscape analysis in Mongolia",
    summary:
      "Geospatial research using artefact distributions, satellite imagery and photogrammetric survey data to interpret Zuun Baruun Kherem and its changing landscape.",
    facts: [
      ["Role", "Spatial analysis, interpretation and research documentation"],
      ["Data", "Artefact distributions, satellite imagery and photogrammetric surface models"],
      ["Methods", "QGIS, spatial proxy analysis and hillshade visualisation"],
      ["Outcome", "Peer-reviewed publication"],
    ],
    sections: [
      {
        number: "01",
        title: "The question",
        body: "The research investigated how Zuun Baruun Kherem was organised, how different city spaces may have functioned and how its surrounding environment changed. Artefact distributions, satellite imagery and features captured by photogrammetric survey provided complementary forms of spatial evidence.",
      },
      {
        number: "02",
        title: "My contribution",
        body: "Using QGIS, I interpreted the function of spaces within the city by treating the spatial distribution of artefacts as a proxy for activity. I examined satellite imagery to identify environmental change, including the movement of former riverbeds, and created hillshade views from photogrammetric surface models to make the landscape form legible.",
      },
      {
        number: "03",
        title: "What it demonstrates",
        body: "The project demonstrates confident GIS practice, spatial reasoning, satellite-image interpretation and photogrammetric documentation. I also produced pottery drawings used in the publication, showing how careful visual documentation supported the wider research argument.",
      },
    ],
    result: {
      eyebrow: "Published research",
      title: "Zuun Baruun Kherem",
      link: {
        href: "https://doi.org/10.1007/s41826-025-00113-2",
        label: "Read the peer-reviewed paper",
      },
    },
  },
  "inverness-firths": {
    index: "02",
    eyebrow: "ArcGIS · Terrain modelling · Viewshed analysis · Remote sensing",
    title: "Terrain and visibility across the Inverness Firths",
    summary:
      "An independent GIS study combining terrain, Earth-observation imagery, soils, hydrology and site records to examine how elevation, access to water and visibility shaped spatial patterns.",
    facts: [
      ["Role", "Independent GIS analysis, interpretation and technical report"],
      ["Data", "24 recorded locations, Landsat 8, OS Terrain 5, soils, rivers and shoreline"],
      ["Methods", "Raster mosaicking, hillshade, slope, aspect, 3 km buffers, viewsheds and exploratory statistics"],
      ["Outcome", "Landscape interpretation and recommendations for further field research"],
    ],
    leadImage: {
      src: invernessTopographyImage,
      alt: "Topographic map of the Beauly, Moray and Cromarty Firths showing terrain, water and analysed locations",
      title: "Terrain and site distribution",
      caption:
        "A terrain-led overview combining elevation, hillshade, hydrology, shoreline and the 24 recorded locations used in the analysis.",
    },
    sections: [
      {
        number: "01",
        title: "The question",
        body: "How did terrain, access to water and visibility relate to the distribution of 24 recorded sites across the Beauly, Moray and Cromarty Firths? Archaeological records supplied the point dataset; the analytical focus was the wider landscape system.",
      },
      {
        number: "02",
        title: "Data and preparation",
        body: "I built a 30 × 30 km study area from Landsat 8 imagery, OS Terrain 5 elevation tiles, soil classifications, hydrology and shoreline data. I mosaicked and clipped the elevation surface, reduced its working resolution from 5 m to 20 m, and used soil classes as a cautious proxy for land potentially suitable for farming.",
      },
      {
        number: "03",
        title: "Analysis workflow",
        body: "The workflow derived hillshade, slope and aspect, measured terrain values at each location, tested 3 km access to rivers and the coast, and generated individual and cumulative viewsheds. Twenty random land points supplied an exploratory comparison dataset.",
      },
      {
        number: "04",
        title: "Findings",
        body: "Most locations were below 150 m and on slopes below 10 degrees. Every recorded location was within approximately 3 km of either a river or the shore. Cumulative viewsheds showed extensive visual coverage across the firths, making water both an access factor and a repeated element in the visible landscape.",
      },
      {
        number: "05",
        title: "Limitations and reflection",
        body: "The sample was small and uneven, the soil layer was coarse, one source record was duplicated, and the historic shoreline was not reconstructed. The reported t-tests all returned p-values above 0.05, so they did not establish significant differences from the random points. I therefore treat the mapped patterns as hypotheses for further investigation rather than predictive proof.",
      },
    ],
    result: {
      eyebrow: "Key spatial finding",
      title: "Water was the consistent landscape factor.",
      body: "All recorded locations were within approximately 3 km of a river or the shore, while the visibility models repeatedly connected locations to the firths. The project converted that pattern into testable next steps: reconstruct the former shoreline, expand the sample and target field survey between the hillfort groups.",
    },
  },
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();

  return (
    <main className="project-page">
      <style>{`
        .project-lead-visual {
          padding: 80px var(--gutter) 0;
        }
        .project-lead-visual figure {
          margin: 0;
        }
        .project-lead-visual img {
          display: block;
          width: 100%;
          max-height: 760px;
          object-fit: contain;
          padding: 24px;
          border: 1px solid var(--line);
          background: #d9ded4;
          box-shadow: 0 24px 54px rgba(20, 44, 36, .1);
        }
        .project-lead-visual figcaption {
          display: grid;
          grid-template-columns: 30% 1fr;
          gap: 28px;
          padding: 22px 0 0;
        }
        .project-lead-visual figcaption strong {
          font: .7rem var(--font-geist-mono);
          text-transform: uppercase;
          letter-spacing: .09em;
        }
        .project-lead-visual figcaption span {
          max-width: 650px;
          color: var(--muted);
          font-size: .86rem;
          line-height: 1.65;
        }
        .project-result-copy {
          max-width: 760px;
          margin: -18px 0 38px;
          font-size: 1rem;
          line-height: 1.75;
        }
        @media (max-width: 800px) {
          .project-lead-visual {
            padding: 50px 20px 0;
          }
          .project-lead-visual img {
            padding: 10px;
          }
          .project-lead-visual figcaption {
            grid-template-columns: 1fr;
            gap: 8px;
          }
        }
      `}</style>

      <header className="project-header">
        <a className="wordmark" href="/" aria-label="Anna Misterkiewicz, home">
          ANNA MISTERKIEWICZ<span className="wordmark-dot">.</span>
        </a>
        <a className="back-link" href="/#work">&#8592; All work</a>
      </header>

      <section className="project-hero">
        <p className="project-kicker" data-depth="0.035">{project.eyebrow}</p>
        <h1 data-depth="0.07">{project.title}</h1>
        <p className="project-summary" data-depth="0.1">{project.summary}</p>
        <span className="project-hero-number" aria-hidden="true">{project.index}</span>
        <div className="project-topography" aria-hidden="true">
          <i /><i /><i /><i />
        </div>
      </section>

      <section className="project-facts" aria-label="Project overview">
        {project.facts.map(([label, value]) => (
          <div key={label} data-depth="0.02">
            <span>{label}</span>
            <p>{value}</p>
          </div>
        ))}
      </section>

      {project.leadImage && (
        <section className="project-lead-visual" aria-label="Project map">
          <figure data-depth="0.025">
            <img src={project.leadImage.src} alt={project.leadImage.alt} />
            <figcaption>
              <strong>{project.leadImage.title}</strong>
              <span>{project.leadImage.caption}</span>
            </figcaption>
          </figure>
        </section>
      )}

      <section className="project-story">
        {project.sections.map((section) => (
          <article key={section.number} data-depth="0.03">
            <span>{section.number}</span>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>

      {project.result && (
        <section className="project-result">
          <p>{project.result.eyebrow}</p>
          <h2 data-depth="0.04">{project.result.title}</h2>
          {project.result.body && <div className="project-result-copy">{project.result.body}</div>}
          {project.result.link && (
            <a data-depth="0.025" href={project.result.link.href} target="_blank" rel="noreferrer">
              {project.result.link.label} <span aria-hidden="true">&#8599;</span>
            </a>
          )}
        </section>
      )}

      <footer className="project-footer">
        <a href="/">Anna Misterkiewicz</a>
        <a href="/#work">Return to selected work &#8593;</a>
      </footer>
    </main>
  );
}
