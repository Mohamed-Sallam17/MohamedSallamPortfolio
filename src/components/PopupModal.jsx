import ReactDOM from "react-dom"; 
import { Swiper, SwiperSlide } from 'swiper/react';
// import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { IoDesktopSharp } from "react-icons/io5";


function ProjectModal({ project, onClose }) {

  if (!project) return null;


  return ReactDOM.createPortal(
    <div
      className="popup-modal fixed inset-0 z-[9999] backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className=" pop-overlay bg-(--background) border border-(--border) rounded-3xl max-w-[80%] w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-(--surface) text-(--text) border border-(--border) w-8 h-8 rounded-full flex items-center justify-center text-lg cursor-pointer transition-colors"
        >
          ✕
        </button>
        <div className="flex gap-4">
          <div className="bg-emerald-400/10 p-2 rounded-xl w-[60px] flex justify-center items-center">
            <IoDesktopSharp className="w-[30px] h-[30px] text-(--primary)"/>
          </div>
          <div>
          <h3 className="text-2xl font-bold pr-8">
            {project.title}
          </h3>
          <p>
            <span className="text-(--primary)">{project.category}</span>
            Website Development
          </p>
          </div>
        </div>

        <div className="main-content flex">
          <div className="grow shrink-0 basis-1/2">
            <div className="about-project">
              <p>{project.description}</p>
            </div>
            <div className="features-project">
              {project.details?.features && (
                <div className="space-y-2 project-features">
                  <h5 className="text-lg font-semibold">Features:</h5>
                  <ul className="list-disc list-inside space-y-1 text-(--text-muted) text-sm">
                    {project.details.features.map((feature, idx) => (
                      <li key={idx}>
                        {feature}
                        </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="project-technologies">
              
            </div>
          </div>
          <div className="grow shrink-0 basis-1/2">
            <div className="project-banner">
              <img src={project.profileImage} alt={project.title}  className="rounded-2xl"/>
            </div>
            <div className="project-statics"></div>
          </div>
        </div>


        {project.details?.videoUrl && (
          <div className="space-y-2 project-video">
            <h5 className="text-lg font-semibold">Video: </h5>
            <div className="aspect-video w-full rounded-2xl overflow-hidden">
              <video
                src={project.details.videoUrl}
                title="Project Video"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        )}


        <div className="space-y-3 project-media">
            <h5 className="text-lg font-semibold">Images: </h5>
            <Swiper
                spaceBetween={"30px"}
                className="mySwiper border-2 border-(--border) rounded-2xl p-5!"
            >
            {project.details?.screenshots && (
                <>
                {project.details.screenshots.map((img, idx) => (
                  <SwiperSlide >
                    <img
                    key={idx}
                    src={img}
                    alt={`Screenshot ${idx + 1}`}
                    loading="lazy" 
                    decoding="async"
                    className="w-full rounded-xl border border-(--border) object-cover h-full"
                    />
                  </SwiperSlide>
                ))}
                </>
            )}
            </Swiper>
        </div>
 
      </div>
    </div>,
    document.body 
  );
}

export default ProjectModal;