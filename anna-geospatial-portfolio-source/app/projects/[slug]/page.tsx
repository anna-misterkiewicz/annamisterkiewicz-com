import { notFound } from "next/navigation";
import InvernessGallery from "./inverness-gallery";

type ProjectSection = {
  number: string;
  title: string;
  body: string;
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
      "A complete GIS workflow integrating terrain, Earth-observation imagery, soils, hydrology and site records to evaluate how topography, water access and visibility influenced spatial distribution.",
    facts: [
      ["Role", "Independent spatial analysis and technical reporting"],
      ["Data", "24 recorded locations, Landsat 8, OS Terrain 5, soils, rivers and shoreline"],
      ["Methods", "Raster mosaicking, terrain derivatives, proximity modelling, viewshed analysis and statistical comparison"],
      ["Outcome", "Evidence-led landscape interpretation and targeted research priorities"],
    ],
    sections: [
      {
        number: "01",
        title: "Analytical objective",
        body: "The study tested whether terrain, access to water and visibility explain the distribution of 24 recorded locations across the Beauly, Moray and Cromarty Firths. Archaeological records functioned as the point dataset; the principal subject was the wider landscape system.",
      },
      {
        number: "02",
        title: "Data architecture",
        body: "A 30 × 30 km geodatabase integrated Landsat 8 imagery, OS Terrain 5 elevation, soil classifications, hydrology, shoreline and recorded-site data. Elevation tiles were mosaicked and clipped, then standardised from 5 m to 20 m resolution to balance processing efficiency with regional analysis. Selected soil classes provided a cautious proxy for potentially cultivable land.",
      },
      {
        number: "03",
        title: "Spatial analysis",
        body: "Terrain derivatives included hillshade, slope and aspect. Each location was evaluated against elevation, terrain form, 3 km access to rivers and coast, and individual or cumulative viewsheds. Twenty random land points provided an exploratory comparison baseline.",
      },
      {
        number: "04",
        title: "Results",
        body: "Most locations fell below 150 m and occupied slopes under 10 degrees. Every recorded location lay within approximately 3 km of either a river or the shore. Visibility models revealed extensive coverage across the firths, establishing water as both an access corridor and a recurrent component of the visible landscape.",
      },
      {
        number: "05",
        title: "Critical evaluation",
        body: "The mapped patterns are robust as exploratory evidence but not predictive proof. Statistical power was constrained by a small, uneven sample; the soil layer was coarse; one source record was duplicated; and the historic shoreline was not reconstructed. All reported t-tests returned p-values above 0.05 and therefore did not establish significant differences from the random-point baseline.",
      },
    ],
    result: {
      eyebrow: "Principal spatial conclusion",
      title: "Water structured access, visibility and site relationships.",
      body: "Every recorded location was within approximately 3 km of a river or the shore, while the viewshed models repeatedly connected locations to the firths. The analysis translates that pattern into clear next steps: reconstruct the former shoreline, expand the sample and target survey between the hillfort groups.",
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
        .project-result-copy {
          max-width: 760px;
          margin: -18px 0 38px;
          font-size: 1rem;
          line-height: 1.75;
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

      {slug === "inverness-firths" && <InvernessGallery />}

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
