import Image from 'next/image';
import { education, experience, profile, projects, technologyGroups } from './portfolio-data.mjs';

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '↓'}</span>;
}

function ProjectVisual({ type }) {
  if (type === 'flow') {
    return (
      <div className="project-visual flow" aria-hidden="true">
        <span className="visual-title">FLUJO DE LA INTEGRACIÓN</span>
        <div className="flow-grid">
          <div><span>01</span> Catálogo del proveedor</div>
          <i />
          <div className="flow-active"><span>02</span> Revisar cambios</div>
          <i />
          <div><span>03</span> Actualizar Tiendanube</div>
        </div>
      </div>
    );
  }
  if (type === 'rules') {
    return (
      <div className="project-visual rules" aria-hidden="true">
        <span className="visual-title">ARQUITECTURA DEL SISTEMA</span>
        <div className="layer"><span>01 / ENTRADA</span><b>Datos por sucursal</b></div>
        <div className="layer"><span>02 / CÁLCULO</span><b>Reglas financieras</b></div>
        <div className="layer"><span>03 / SALIDA</span><b>Comparación mensual</b></div>
      </div>
    );
  }
  return (
    <div className="project-visual layers" aria-hidden="true">
      <span className="visual-title">CAPAS DE LA APLICACIÓN</span>
      <div className="layer"><span>INTERFAZ</span><b>React</b></div>
      <div className="layer"><span>SERVIDOR</span><b>Node.js + Express</b></div>
      <div className="layer"><span>DATOS</span><b>MongoDB</b></div>
    </div>
  );
}

function Project({ project }) {
  return (
    <article className={`project project-${project.visual}`} id={project.id} aria-labelledby={`${project.id}-title`}>
      <ProjectVisual type={project.visual} />
      <div className="project-body">
        <div className="project-meta"><span>{project.number}</span><span>{project.category}</span></div>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p>{project.description}</p>
        <p className="contribution"><strong>Mi aporte.</strong> {project.contribution}</p>
        <ul className="tags" aria-label="Tecnologías y áreas">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <details>
          <summary>Ver decisión técnica</summary>
          <p>{project.decision}</p>
        </details>
        {project.source && <a className="text-link" href={project.source} aria-label={`Ver código en GitHub: ${project.title}`}>Ver código en GitHub <Arrow diagonal /></a>}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="shell topbar">
        <a className="brand" href="#" aria-label="Michael Vasquez, inicio"><span>MV<span className="brand-dot">.</span></span><span>Michael Vasquez</span></a>
        <nav aria-label="Navegación principal">
          <a href="#proyectos">Proyectos</a><a href="#stack">Stack</a><a href="#trayectoria">Trayectoria</a><a href="#formacion">Formación</a><a className="nav-contact" href="#contacto">Contacto <Arrow diagonal /></a>
        </nav>
      </header>
      <main id="contenido">
        <section className="shell hero" id="Sobremi" aria-labelledby="intro-title">
          <div className="intro">
            <p className="eyebrow"><span className="signal" /> {profile.location.toLocaleUpperCase('es-AR')}</p>
            <h1 id="intro-title">Michael<br />Vasquez<span className="period">.</span></h1>
            <p className="hero-role">Desarrollo backend y análisis funcional</p>
            <p className="intro-copy">Construyo integraciones y aplicaciones que resuelven problemas de operación. Mi experiencia con procesos y ERP me ayuda a definir qué construir y cómo comprobar que funciona.</p>
            <div className="actions">
              <a className="button primary" href="#proyectos">Ver proyectos <Arrow /></a>
              <a className="button secondary" href={profile.github}>GitHub <Arrow diagonal /></a>
            </div>
          </div>
          <div className="portrait">
            <div className="portrait-frame"><Image src="/retrato-michael.webp" width={900} height={1390} preload alt="Retrato de Michael Vasquez" sizes="(max-width: 650px) 84vw, (max-width: 900px) 36vw, 345px" /></div>
            <div className="portrait-caption"><span>01 / PERFIL</span><span>UNLP · APU</span></div>
          </div>
        </section>
        <div className="shell disciplines" aria-label="Áreas de trabajo">
          <span>01 · APIs REST</span><span>02 · Reglas de negocio</span><span>03 · Pruebas funcionales</span>
        </div>
        <section className="shell project-section" id="proyectos" aria-labelledby="project-title">
          <span id="Portafolio" aria-hidden="true" />
          <div className="section-head">
            <div><p className="eyebrow">01 / TRABAJO SELECCIONADO</p><h2 id="project-title">Proyectos<span className="period">.</span></h2></div>
            <p>Qué problema resolví, cuál fue mi aporte y qué decisión técnica tomé.</p>
          </div>
          <div className="project-grid">{projects.map((project) => <Project key={project.id} project={project} />)}</div>
        </section>
        <section className="shell stack-section" id="stack" aria-labelledby="stack-title">
          <div className="section-head">
            <div><p className="eyebrow">02 / TECNOLOGÍAS</p><h2 id="stack-title">Stack<span className="period">.</span></h2></div>
            <p>Herramientas que usé en mis proyectos de desarrollo e integración.</p>
          </div>
          <div className="stack-grid">{technologyGroups.map(({ area, tools }) => (
            <article className="stack-card" key={area}>
              <h3>{area}</h3>
              <ul className="tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </article>
          ))}</div>
        </section>
        <section className="shell career" id="trayectoria" aria-labelledby="career-title">
          <div><p className="eyebrow">03 / EXPERIENCIA PROFESIONAL</p><h2 id="career-title">Trayectoria<span className="period">.</span></h2><p className="career-intro">Pasé del soporte técnico a coordinar procesos de operación. Hoy relevo necesidades de los usuarios y coordino mejoras con equipos técnicos.</p></div>
          <div className="timeline">
            {experience.map((item) => <article key={item.organization}><p className="eyebrow">{item.time}</p><h3>{item.organization}</h3><p className="timeline-role">{item.role}</p><p>{item.description}</p>{item.highlights && <ul className="timeline-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}</article>)}
          </div>
        </section>
        <section className="shell career education" id="formacion" aria-labelledby="education-title">
          <div><p className="eyebrow">04 / EDUCACIÓN</p><h2 id="education-title">Formación<span className="period">.</span></h2></div>
          <div className="timeline">
            {education.map((item) => (
              <article key={item.id} id={item.id}>
                <p className="eyebrow">{item.time}</p><h3>{item.organization}</h3>
                {item.programs.map((program) => <p className="timeline-role" key={program}>{program}</p>)}
              </article>
            ))}
          </div>
        </section>
        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="shell contact-inner">
            <div><p className="eyebrow">05 / CONTACTO</p><h2 id="contact-title">Hablemos<span>.</span></h2><p>Me interesan roles junior de backend y análisis funcional, donde pueda construir, probar y mejorar software en equipo.</p></div>
            <div className="actions"><a className="button primary" href={profile.linkedin}>LinkedIn <Arrow diagonal /></a><a className="button secondary" href={profile.github}>GitHub <Arrow diagonal /></a></div>
          </div>
        </section>
      </main>
      <footer className="shell footer"><span>Michael Vasquez</span><span>{profile.location}</span></footer>
    </>
  );
}
