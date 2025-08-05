
const projects = [
  {
    title: 'Full-Stack Blog Website',
    description: 'A complete blog platform built with MERN stack and modern UI/UX.',
    url: 'https://blog-website-24db.onrender.com',
    // Google Images: Blog concept
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'AI-Powered Resume Editor',
    description: 'React + FastAPI based smart resume editor with PDF preview and AI enhancements.',
    url: 'https://resume-editor9mbs.onrender.com',
    // Google Images: Resume/AI
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'My Career Compass',
    description: 'Career guidance platform helping users explore and plan career paths.',
    url: 'https://my-career-compass-website.onrender.com/',
    // Google Images: Career path/compass
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Travel Booking Website',
    description: 'Responsive travel booking UI with beautiful design and functionality.',
    url: 'https://travel-bookingwt.vercel.app/',
    // Google Images: Travel/booking
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Next.js Consultancy Website',
    description: 'Next.js based professional site with clean UI/UX for consultancy.',
    url: 'https://next-js-project-pju3.vercel.app/contact',
    // Google Images: Consultancy/office
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Event Management Backend',
    description:'Event management backend with Node.js, Express, and MongoDB.',
    url:"https://github.com/BhuvaneswariGanagala/Event_Management",
    // Google Images: Event/management
    image: 'https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=600&q=80',
  },
  {
    title:'React Calendar',
    description:'A simple calendar component built with React.',
    url:'https://react-calender-blue.vercel.app/',
    // Google Images: Calendar
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
  },
  {
    title:'React Typescript Spreadsheet',
    description:'A spreadsheet component built with React and Typescript.',
    url:"https://react-typscript-spreedsheet-9gli.vercel.app/",
    // Google Images: Spreadsheet
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-12"
      style={{ backgroundColor: '#FFFBDE' }}
    >
      <h2 className="text-4xl font-bold text-center text-[#096B68] mb-10">Projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:scale-105 transition-transform duration-300 border border-[#90D1CA]"
          >
            {project.image && (
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover rounded-xl mb-4 border border-[#90D1CA] shadow-sm hover:opacity-90 transition"
                  loading="lazy"
                />
              </a>
            )}
            <div>
              <h3 className="text-2xl font-semibold mb-2 text-[#096B68]">{project.title}</h3>
              <p className="text-[#129990] mb-4">{project.description}</p>
            </div>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto text-sm text-white bg-gradient-to-r from-[#129990] to-[#096B68] hover:from-[#096B68] hover:to-[#129990] py-2 px-4 rounded-md transition duration-300 text-center font-semibold shadow"
              >
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
