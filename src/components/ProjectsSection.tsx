import { useState } from 'react';
import './ProjectsSection.css';

const portfolioData = [
  {
    id: '01',
    title: 'GREEN VALLEY VILLA',
    category: 'Luxury Villa Construction',
    location: 'Erode, Tamil Nadu',
    client: 'Private Residential Group',
    duration: '18 Months',
    description: 'A premium independent villa project built with modern elevation design, spacious interiors, RCC structural strength, and high-end finishing.',
    fullDescription: 'Green Valley Villa is a flagship residential project that exemplifies modern architectural elegance. Spanning over 4,500 sq.ft., this independent villa features an advanced RCC structural framework designed for maximum seismic resistance. The project includes premium Italian marble flooring, a custom modular kitchen with high-end appliances, and a sustainable rainwater harvesting system integrated into the landscaping.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'SRI BUSINESS CENTER',
    category: 'Commercial Building',
    location: 'Perundurai, Erode',
    client: 'Sri Commercial Holdings',
    duration: '24 Months',
    description: 'A multi-floor commercial complex designed for offices and retail spaces with modern architecture and durable structural engineering.',
    fullDescription: 'The Sri Business Center is a landmark commercial development in the industrial hub of Perundurai. This four-story structure utilizes a high-strength concrete core and wide-span beam execution to provide flexible, open-plan office spaces. The exterior features a contemporary glass and ACP facade, while the interior is equipped with high-speed elevator systems and advanced fire safety infrastructure.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'ROYAL FAMILY RESIDENCE',
    category: 'Modern Residential',
    location: 'Bhavani, Erode',
    client: 'Private Client',
    duration: '14 Months',
    description: 'A contemporary residential home featuring elegant interiors, premium flooring, modular kitchen solutions, and optimized natural lighting.',
    fullDescription: 'Royal Family Residence is a masterclass in space optimization and natural lighting. Designed to meet the specific needs of a modern family, the home features a double-height living room that facilitates natural air circulation. Premium vitrified tiling, custom-designed woodwork, and a smart home automation system for lighting and security were key highlights of this 14-month construction project.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '04',
    title: 'ELITE OFFICE INTERIORS',
    category: 'Interior Construction',
    location: 'Chithode, Erode',
    client: 'Elite Business Solutions',
    duration: '08 Months',
    description: 'A complete corporate interior transformation with false ceilings, glass partitions, custom lighting, and premium workspace finishing.',
    fullDescription: 'Transforming a 10,000 sq.ft. raw shell into a high-performance workspace, the Elite Office Interiors project focused on acoustic integrity and ergonomic design. We utilized frameless structural glass partitions to maintain visual transparency while providing sound isolation. The project also featured energy-efficient LED lighting systems and custom-fabricated workstation furniture.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '05',
    title: 'CITY TRADE COMPLEX',
    category: 'Retail & Commercial',
    location: 'Gobichettipalayam',
    client: 'Gobi Trade Association',
    duration: '30 Months',
    description: 'A large-scale retail development designed for high footfall, featuring durable structural execution, modern elevation, and spacious layouts.',
    fullDescription: 'The City Trade Complex is designed as a premier retail destination. The structural engineering focused on heavy-load bearing capacity to accommodate retail warehousing on the upper floors. The ground floor features a massive clear-span atrium for maximum visibility. Advanced utility systems, including centralized HVAC and specialized drainage for retail outlets, were integrated from the foundation phase.',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '06',
    title: 'SKYLINE HEIGHTS',
    category: 'Premium Apartment Project',
    location: 'Salem, Tamil Nadu',
    client: 'Skyline Developers',
    duration: '42 Months',
    description: 'A premium apartment development with modern architecture, reinforced concrete framing, and stylish living spaces for urban families.',
    fullDescription: 'Skyline Heights brings a new standard of high-density luxury to Salem. This 12-story residential tower utilizes a high-strength reinforced concrete core for maximum structural safety. Each apartment unit is designed with expansive balconies and floor-to-ceiling windows to provide panoramic city views. The project also included the construction of a rooftop community center and an underground two-level parking facility.',
    image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop'
  }
];

type Project = typeof portfolioData[0];

const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const displayedProjects = showAll ? portfolioData : portfolioData.slice(0, 3);

  const closeModal = () => setSelectedProject(null);

  return (
    <>
      <section className="projects-section-page">
        <div className="container">

          <div className="section-header">
            <h4 className="subtitle">OUR PORTFOLIO</h4>
            <h2 className="title">OUR <span className="text-accent">PROJECTS</span></h2>
            <div className="title-underline"></div>
          </div>

          <div className="projects-wrapper">
            {displayedProjects.map((project) => (
              <div className="project-row" key={project.id}>

                <div className="project-visual">
                  <div className="image-reveal-wrapper">
                    <img src={project.image} alt={project.title} className="project-image" />
                    <div className="image-overlay-tint"></div>
                  </div>
                </div>

                <div className="project-info">
                  <span className="project-number">{project.id}</span>
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="meta-divider">/</span>
                    <span className="project-location">{project.location}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <button
                    className="explore-link"
                    onClick={() => setSelectedProject(project)}
                  >
                    EXPLORE PROJECT
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="view-all-container">
            <button
              className="outline-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'SHOW LESS PROJECTS' : 'VIEW ALL PROJECTS'}
            </button>
          </div>

        </div>
      </section>

      {/* --- THE ELITE MODAL WINDOW --- */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={closeModal}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>

            <button className="close-modal-btn" onClick={closeModal}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div className="modal-split">
              <div className="modal-image-container">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <div className="modal-text-container">
                <span className="modal-number">{selectedProject.id}</span>
                <h2 className="modal-title">{selectedProject.title}</h2>

                <div className="modal-specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">LOCATION</span>
                    <span className="spec-value">{selectedProject.location}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">CATEGORY</span>
                    <span className="spec-value">{selectedProject.category}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">CLIENT</span>
                    <span className="spec-value">{selectedProject.client}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">DURATION</span>
                    <span className="spec-value">{selectedProject.duration}</span>
                  </div>
                </div>

                <div className="modal-divider"></div>

                <h4 className="modal-subheading">PROJECT OVERVIEW</h4>
                <p className="modal-description">{selectedProject.fullDescription}</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsSection;
