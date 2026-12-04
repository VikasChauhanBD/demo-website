import { conceptualOrthopedicsWebsite, projects } from "../../../data/projects";

const profile = "https://www.maxhealthcare.in/doctor/dr-apurv-mehra";
const studentTalk =
  "https://www.cerebellumacademy.com/life-is-bigger-than-your-exam-result-a-message-by-dr-apurv-mehra/";
const image = (src, caption) => ({ src: `/images/${src}`, caption });

function projectChapter(id, chapter) {
  const project = projects.find((item) => item.id === id);
  return {
    id,
    text: project.description,
    photo: image(`portfolio/${project.image}`, project.imageAlt),
    link: [`Explore ${project.shortName ?? project.name}`, project.website],
    ...chapter,
  };
}

export const journeyChapters = [
  {
    id: "journey-origins",
    label: "Origins",
    title: "Where it all began",
    layout: "album",
    text: "In a talk to medical students, Dr. Mehra recalls watching others get selected while he was still waiting for his own chance. He uses that memory to speak about staying with the work when a result falls short.",
    link: ["Hear his account", studentTalk],
    // Add an approved childhood photograph and a verified account of Mr. Arun Mehra’s influence.
    photo: null,
  },
  {
    id: "journey-medical-school",
    label: "Student years",
    title: "The student years",
    period: "1998–2002",
    layout: "collage",
    text: "Dr. Mehra studied medicine at Maulana Azad Medical College, University of Delhi. He returned to postgraduate study at University College of Medical Sciences and GTB Hospital, completing his MS in Orthopedics in 2008 and DNB in 2009.",
    photo: image(
      "about/mamc-campus.webp",
      "Maulana Azad Medical College, New Delhi",
    ),
    gallery: [
      image(
        "about/max-portrait.jpg",
        "Later clinical portrait, Max Healthcare",
      ),
    ],
    link: ["View his academic record", profile],
  },
  {
    id: "journey-surgical-practice",
    label: "Surgery",
    title: "Becoming a surgeon",
    period: "2005–2009",
    layout: "sticky",
    text: "His training in orthopedics led to fellowship work in computer-navigated joint replacement. His practice includes robotic knee replacement and complex and revision joint surgery.",
    photo: image(
      "about/robotic-surgery.jpg",
      "Robotic equipment in an orthopedic operating theatre",
    ),
    milestones: [
      [
        "2006",
        "Computer-navigated joint replacement fellowship at Asklepios Orthopedic Hospital, Germany.",
      ],
      ["2006", "P.T. Rao Gold Medal for best postgraduate paper at IOACON."],
      [
        "2009",
        "DNB in Orthopedics and the start of his tenure at Max Super Speciality Hospital, Patparganj.",
      ],
    ],
    link: ["Explore his clinical profile", profile],
  },
  {
    id: "journey-medical-education",
    label: "Teaching",
    title: "From student to teacher",
    layout: "cinema",
    text: "Dr. Mehra took his approach to orthopedics from the classroom into print. His books include Orthopedics Quick Review and Mehra’s Orthopedics for MCI. In his talks to medical students, he also draws on his own experience of setbacks and exam pressure.",
    photo: image(
      "portfolio/odd.jpg",
      "Dr. Mehra teaching orthopedics in a lecture hall",
    ),
    gallery: [
      image(
        "about/mehra-books.png",
        "A selection of his published medical books",
      ),
    ],
    quote: "Life is much bigger. Life shapes you into something greater.",
    link: ["Read his message to students", studentTalk],
  },
  projectChapter("odd", {
    label: "ODD",
    title: "Ortho Dhoom Dhadaka",
    period: "2014",
    layout: "documentary",
    text: "Ortho Dhoom Dhadaka began at Delhi’s FICCI Auditorium on 14 August 2014. The independently organised programme went on to bring orthopedics lectures to medical aspirants in cities across India.",
    note: "The organisers’ 2017 retrospective records students who went on to place in medical entrance exams. It captures how a lecture in Delhi became a forum for learners from across the country.",
    resources: [
      [
        "See the 2017 student retrospective",
        "https://asset.ejaypee.com/TOC-new/9789352703463.pdf#page=8",
      ],
    ],
    gallery: [
      image(
        "portfolio/odd-organizer.png",
        "Believers Destination, organiser of Ortho Dhoom Dhadaka",
      ),
    ],
  }),
  projectChapter("econceptual", {
    label: "eConceptual",
    title: "The birth of eConceptual",
    period: "2017–2020",
    layout: "ecosystem",
    text: "In 2017, Dr. Mehra envisioned a place where postgraduate residents could learn from experienced teachers alongside clinical duties. Conceptual Orthopedics launched in 2020 as the first app in what became the eConceptual network. Speciality programmes now bring together clinical teaching, case discussions and exam preparation.",
    resources: [
      ["Read how eConceptual began", "https://econceptual.com/about-us/"],
    ],
  }),
  projectChapter("clinic", {
    label: "Clinic",
    title: "Vidya Jeevan Orthopaedics Clinic",
    layout: "overlap",
    text: "The Delhi practice brings consultations, orthopedic treatment and physiotherapy together. Dr. Mehra’s work there includes assessment for joint replacement and planning care around each patient’s condition.",
    gallery: [
      image("portfolio/mehra-office.webp", "Dr. Mehra in his consulting room"),
      image(
        "portfolio/mehra-surgery.png",
        "Dr. Mehra in the operating theatre",
      ),
    ],
  }),
  projectChapter("experience", {
    photo: image(
      "portfolio/experience-campus.jpg",
      "Vidya Jeevan Bootcamp magazine cover",
    ),
    label: "Experience Centre",
    title: "A place to learn together",
    layout: "architecture",
    text: "The Vidya Jeevan Experience Centre in Greater Noida grew from a need students had expressed for a place to study and learn together. The centre brings mentorship, focused study and in-person bootcamps into one campus.",
    link: ["Visit Vidya Jeevan", "https://vidyajeevan.com/"],
    resources: [
      [
        "Read published student experiences",
        "https://vidyajeevan.com/student-reviews/",
      ],
    ],
    // Add approved photographs and a sourced account of Mr. Arun Mehra’s connection.
  }),
  projectChapter("corebtr", {
    label: "CoreBTR",
    title: "Building CoreBTR",
    layout: "platform",
    text: "CoreBTR focuses on concept-based rapid revision for medical entrance exams. Dr. Zainab Vora’s teaching sits alongside contributions from Dr. Ravi Sharma and Dr. Apurv Mehra in the wider Vidya Jeevan learning community.",
    milestones: [
      [
        "2026",
        "CoreBTR documented the transition of BTR teaching to Dr. Vora’s independent app.",
      ],
    ],
    resources: [["Read about the app transition", "https://corebtr.com/faq"]],
  }),
  projectChapter("pharma", {
    label: "Pharmacology",
    title: "Pharmacology by Dr. GRG",
    layout: "profile",
    text: "Led by Dr. Gobind Rai Garg, the platform brings pharmacology teaching and examination preparation to medical students. The publisher’s credits for an exam review co-authored by Dr. Mehra also list Dr. Garg as a content verifier.",
    resources: [
      [
        "View the publisher’s credits",
        "https://asset.ejaypee.com/TOC-new/9789352703463.pdf",
      ],
    ],
  }),
  {
    id: "journey-contributions",
    label: "Contributions",
    title: "Beyond the known journey",
    layout: "index",
    text: "His work also spans publications, exam preparation, surgical training and talks for medical students.",
    details: [
      [
        "Books and publications",
        "Orthopedics Quick Review, Mehra’s Orthopedics for MCI and Review of Pediatrics are among the titles listed on his clinical profile.",
      ],
      [
        "Cerebellum Academy",
        "Dr. Mehra is listed as a co-founder of the medical teaching institute.",
      ],
      [
        "Professional teaching",
        "His clinical profile lists courses in robotic knee replacement, trauma and postgraduate orthopedic teaching.",
      ],
    ],
    link: ["View his professional contributions", profile],
  },
];

const programmeIcons = "/images/about/programmes/";

export const specialtyPrograms = [
  [
    "Orthopedics",
    "Dr. Apurv Mehra",
    conceptualOrthopedicsWebsite,
    programmeIcons + "orthopedics-mark.webp",
  ],
  [
    "Surgery",
    "Dr. Amrit Nasta",
    "https://theconceptualsurgery.com/",
    programmeIcons + "surgery-mark.png",
  ],
  [
    "Anesthesia",
    "Dr. Jhanvi Bajaj",
    "https://conceptualanesthesia.com/",
    programmeIcons + "anesthesia.png",
  ],
  [
    "Radiology",
    "Dr. Zainab Vora",
    "https://conceptualradiology.com/",
    programmeIcons + "radiology.webp",
  ],
  [
    "OBG",
    "Dr. Raina Chawla",
    "https://conceptualobg.com/",
    programmeIcons + "obg-mark.webp",
  ],
  [
    "Medicine",
    "Dr. Dilip Kumar",
    "https://conceptualmedicine.com/",
    programmeIcons + "medicine-favicon.webp",
  ],
  [
    "Pediatrics",
    "Dr. Anand Bhatia",
    "https://conceptualpediatrics.com/",
    programmeIcons + "pediatrics.png",
  ],
  [
    "Fetal Medicine",
    "Programme information",
    "https://conceptualfetalmedicine.com/",
    programmeIcons + "fetal-medicine-mark.webp",
  ],
  [
    "Physiotherapy",
    "Educational post on LinkedIn",
    "https://www.conceptualphysiotherapy.com/",
  ],
];
// Add programme-specific launch dates, artwork and faculty photographs when verified.
