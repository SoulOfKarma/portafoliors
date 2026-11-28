import React from "react";
import { Container, Row, Col, Nav, Tab } from "react-bootstrap";
import ProjectCard from "./ProjectCard";
import colorSharp2 from "../assets/icons/color-sharp2.png";
import vhgtrrff1 from "../assets/icons/vista1hgttrrff.png";
import vhgtrrff2 from "../assets/icons/vista2hgtrrff.png";
import vhgtrrff3 from "../assets/icons/vista3sgtrrff.png";
import vhslb1 from "../assets/icons/vista1hslb.png";
import vhslb2 from "../assets/icons/vista2hslb.png";
import vhslb3 from "../assets/icons/vista3hslb.png";
import gtm1 from "../assets/icons/grupotusmaquinas1.png";
import gtm2 from "../assets/icons/grupotusmaquinas2.png";
import gtm3 from "../assets/icons/grupotusmaquinas3.png";

function Projects() {
  const projects1 = [
    {
      title: "Desarrollo Plataforma Mantención HSJD",
      description:
        "Plataforma Panakeia para la gestión de tickets del área de Recursos Físicos y sistema de bodega integrado para la administración de materiales y solicitudes de reparación, digitalizando procesos previamente gestionados mediante planillas Excel.",
      imgUrls: [vhgtrrff1, vhgtrrff2, vhgtrrff3],
      technologies: [
        "Vue.js 2",
        "Vuesax",
        "Laravel 7",
        "MySQL 8",
        "APIs REST",
        "JWT",
        "Eloquent ORM",
        "Linux CentOS 7",
      ],
    },
  ];
  const projects3 = [
    {
      title: "Desarrollo Plataforma Abastecimiento HSLB",
      description:
        "Modernización de los sistemas SIAB y Plan Anual de Compras, migrando aplicaciones desarrolladas en Visual Basic hacia una arquitectura web moderna e implementando firmas digitales para reducir el uso de documentación física.",
      imgUrls: [vhslb1, vhslb2, vhslb3],
      technologies: [
        "Vue.js 2",
        "Vuesax 3",
        "Laravel 7",
        "MySQL 8",
        "JWT",
        "Axios",
        "Linux CentOS 7",
        "Eloquent ORM",
      ],
    },
  ];
  const projects4 = [
    {
      title: "Grupo Tus Máquinas - Portal",
      description:
        "Desarrollo, mantenimiento y evolución continua del portal principal de Grupo Tus Máquinas: arriendo y venta de maquinaria, vitrina de autoatención para publicación de equipos y bitácora de gestión documental en tiempo real.",
      imgUrls: [gtm1, gtm2, gtm3],
      technologies: [
        "Vue.js 3",
        "Vite",
        "NestJS",
        "CakePHP 3",
        "PostgreSQL",
        "Bootstrap",
        "JWT",
        "Puppeteer",
        "Cheerio",
      ],
    },
  ];
  const projectsBackoffice = [
    {
      title: "BackOffice IA - Videovigilancia",
      description:
        "Plataforma para la recepción, visualización y gestión de eventos generados por sistemas de videovigilancia con análisis de Inteligencia Artificial, permitiendo administrar incidentes, visualizar evidencias y clasificar eventos.",
      technologies: [
        "Vue.js 3",
        "Vite",
        "NestJS",
        "TypeScript",
        "MySQL",
        "PostgreSQL",
        "JWT",
        "API Keys",
      ],
    },
  ];
  const projectsMDSystem = [
    {
      title: "MDSystem - Control de Acceso",
      description:
        "Plataforma web y aplicación móvil nativa para Android orientadas a la gestión de control de acceso, administración de visitas y rondas de personal de seguridad, con automatización de reportes mediante Cron Jobs.",
      technologies: [
        "Vue.js 3",
        "Vite",
        "NestJS",
        "TypeScript",
        "MySQL",
        "Android (Kotlin)",
        "JWT",
        "Cron Jobs",
      ],
    },
  ];
  const projectsPublicaExpress = [
    {
      title: "Publica Express",
      description:
        "Aplicación desarrollada dentro de Grupo Tus Máquinas para la automatización e integración de datos, complementando el portal principal mediante APIs REST reutilizables bajo una arquitectura de microservicios.",
      technologies: ["Vue.js 3", "NestJS", "CakePHP 3", "PostgreSQL", "Puppeteer", "Cheerio"],
    },
  ];
  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col>
            <h2>Proyectos</h2>
            <p></p>
            <Tab.Container id="projects-tabs" defaultActiveKey="first">
              <Nav
                variant="pills"
                className="nav-pills mb-5 align-items-center"
                id="pills-tab"
              >
                <Nav.Item>
                  <Nav.Link eventKey="first">Proyecto Mantención HSJD</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="fourth">
                    Proyecto Abastecimiento HSLB
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="third">Grupo Tus Máquinas</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="fifth">Publica Express</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="sixth">BackOffice IA</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="seventh">MDSystem</Nav.Link>
                </Nav.Item>
              </Nav>
              <Tab.Content>
                <Tab.Pane eventKey="first">
                  <Row>
                    {projects1.map((project, index) => {
                      return <ProjectCard key={index} {...project} />;
                    })}
                  </Row>
                </Tab.Pane>
                <Tab.Pane eventKey="fourth">
                  <Row>
                    {projects3.map((project, index) => {
                      return <ProjectCard key={index} {...project} />;
                    })}
                  </Row>
                </Tab.Pane>
                <Tab.Pane eventKey="third">
                  <Row>
                    {projects4.map((project, index) => {
                      return <ProjectCard key={index} {...project} />;
                    })}
                  </Row>
                </Tab.Pane>
                <Tab.Pane eventKey="fifth">
                  <Row>
                    {projectsPublicaExpress.map((project, index) => {
                      return <ProjectCard key={index} {...project} />;
                    })}
                  </Row>
                </Tab.Pane>
                <Tab.Pane eventKey="sixth">
                  <Row>
                    {projectsBackoffice.map((project, index) => {
                      return <ProjectCard key={index} {...project} />;
                    })}
                  </Row>
                </Tab.Pane>
                <Tab.Pane eventKey="seventh">
                  <Row>
                    {projectsMDSystem.map((project, index) => {
                      return <ProjectCard key={index} {...project} />;
                    })}
                  </Row>
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </Col>
        </Row>
      </Container>
      <img src={colorSharp2} alt="" className="background-image-right" />
    </section>
  );
}

export default Projects;
