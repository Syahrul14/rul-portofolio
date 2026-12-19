import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';

const ProjectCard = ({ title, description, image, url }) => {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg transition-transform duration-300 hover:-translate-y-1">
      <div className="group relative flex h-52 w-full items-center justify-center overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={`${title} mockup`}
          loading="lazy"
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />

        {url ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition-transform hover:scale-110"
            >
              <FontAwesomeIcon icon={faEye} />
            </a>
          </div>
        ) : (
          <span className="absolute right-3 top-3 rounded-full bg-indigo-950/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Internal
          </span>
        )}
      </div>

      <div className="flex flex-grow flex-col p-4">
        <h3 className="mb-2 text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-sm leading-relaxed text-gray-600">{description}</p>
      </div>
    </article>
  );
};

export default ProjectCard;
