import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Photo from "../shared/Photo";
import { treatments } from "../treatments/TreatmentDirectory";
import "./AppointmentSection.css";

const clinic = {
  address: "28 Vigyan Vihar, Surajmal Vihar, next to Yamuna Sports Complex Gate No. 2, Delhi 110092",
  phone: "+91 88002 22008",
  hours: "Monday to Saturday, 9 am to 9 pm",
  booking: "https://www.practo.com/delhi/doctor/apurv-mehra-orthopedist?practice_id=770626",
};

const mapQuery = encodeURIComponent(`Vidya Jeevan Orthopaedics Centre, ${clinic.address}`);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
const tel = `tel:${clinic.phone.replaceAll(" ", "")}`;

const portrait = { src: "/images/about/max-portrait.jpg", alt: "Portrait of Dr. Apurv Mehra" };

export default function AppointmentSection({ treatment, setTreatment }) {
  const handoff = useRef(null);
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    if (prepared) handoff.current.focus();
  }, [prepared]);

  return (
    <section id="appointments" className="vj-section vj-booking" aria-labelledby="vj-booking-title">
      <div className="portfolio-shell">
        <div className="vj-booking-grid" data-vj-rise>
          <div className="vj-booking-profile">
            <Photo photo={portrait} />
            <h3>Dr. Apurv Mehra</h3>
            <p>Orthopaedic and Joint Replacement Surgeon</p>
            <Link className="vj-link" to="/about">About Dr. Mehra</Link>
          </div>
          <div className="vj-booking-info">
            <h2 className="portfolio-title" id="vj-booking-title">Appointments</h2>
            <p>Speak with Dr. Mehra about how your symptoms affect daily life and what care options are available to you.</p>
            <p><strong>Clinic hours</strong><br />{clinic.hours}. Call to confirm consultation availability.</p>
            <p>{clinic.address} <a className="vj-link" href={directions}>Get directions</a></p>
            <a className="portfolio-button" href={tel}>Call {clinic.phone}</a>
            <a className="vj-link vj-booking-online" href={clinic.booking}>Book online</a>
          </div>
          <form className="vj-form" onSubmit={(event) => {
            event.preventDefault();
            setPrepared(true);
          }}>
            <h3>Prepare your request</h3>
            <p>Keep these details handy when you contact the clinic or book online.</p>
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
            <label>Preferred date<input name="date" type="date" min={new Date().toLocaleDateString("en-CA")} required /></label>
            <label>Consultation type
              <select name="treatment" value={treatment} onChange={(event) => setTreatment(event.target.value)} required>
                <option value="">Select a consultation</option>
                {treatments.map(({ title }) => <option key={title}>{title}</option>)}
              </select>
            </label>
            <button className="portfolio-button vj-primary" type="submit">Request an appointment</button>
            {prepared && (
              <div ref={handoff} className="vj-handoff" tabIndex={-1}>
                <p>Your details stay on this page. Contact the clinic or continue to online booking to request a slot.</p>
                <a className="vj-link" href={clinic.booking}>Continue to booking</a>
                <a className="vj-link" href={tel}>Call the clinic</a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
