import Photo from "../shared/Photo";
import RoboticJointReplacement from "./RoboticJointReplacement";
import "./TreatmentDirectory.css";

const officePhoto = { src: "/images/portfolio/mehra-office.webp", alt: "Dr. Apurv Mehra in his consulting room" };
export const surgeryPhoto = { src: "/images/about/robotic-surgery.jpg", alt: "Dr. Apurv Mehra and the team in the operating theatre" };
const theatrePhoto = { src: "/images/portfolio/mehra-surgery.png", alt: "Dr. Apurv Mehra in the operating theatre" };

export const treatments = [
  { title: "Robotic Joint Replacement", description: "Discuss how robotic assistance can support planning and implant positioning in knee replacement, and whether it is appropriate for your case.", photo: surgeryPhoto },
  { title: "Total Knee Replacement", description: "Review surgical and non-surgical options for knee pain and stiffness, including when total or revision knee replacement may be considered.", photo: theatrePhoto },
  { title: "Total Hip Replacement", description: "Discuss hip pain, reduced mobility and whether a primary or revision hip replacement should be considered." },
  { title: "Arthritis Management", description: "Explore ways to manage joint stiffness and discomfort based on your symptoms, daily activities and assessment." },
  { title: "Joint Pain Management", description: "Start with an assessment of where it hurts, when symptoms occur and how they affect movement, then discuss your options." },
  { title: "Sports Injuries", description: "Consult on activity-related injuries, including ligament, meniscus and shoulder problems, and discuss rehabilitation or surgical options." },
  { title: "Fracture and Trauma Care", description: "Arrange an orthopaedic consultation for fracture follow-up or guidance on the next stage of care." },
  { title: "General Orthopaedic Consultation", description: "Bring your questions about bone, joint or muscle symptoms, previous investigations or a proposed treatment plan.", photo: officePhoto },
];

const directory = [0, 1, 2, 3, 5, 7].map((index) => treatments[index]);

export default function TreatmentDirectory({ onConsult }) {
  return (
    <section id="treatments" className="vj-section vj-treatments" aria-labelledby="vj-treatments-title">
      <div className="portfolio-shell vj-directory">
        <header className="vj-directory-intro">
          <h2 className="portfolio-title" id="vj-treatments-title">Treatments</h2>
          <p className="portfolio-intro">Explore the concerns you can discuss with Dr. Mehra and the options a consultation can help you consider.</p>
          <a href="#appointments" className="portfolio-button">Book an appointment</a>
        </header>
        <ol className="vj-directory-list">
          {directory.map((entry, index) => (
            <li key={entry.title} data-vj-rise>
              <a
                href={index === 0 ? "#robotic-joint-replacement" : "#appointments"}
                onClick={index === 0 ? undefined : () => onConsult(entry.title)}
                aria-label={index === 0 ? `Learn about ${entry.title}` : `Discuss ${entry.title} at a consultation`}
              >
                <span className="vj-row-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="vj-row-copy">
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
                <Photo photo={entry.photo ?? officePhoto} />
                <span className="vj-row-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <RoboticJointReplacement />
    </section>
  );
}
