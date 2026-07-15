import type {
  Certification,
  EducationItem,
  Testimonial,
} from "@/lib/types";

export const education: EducationItem[] = [
  { qualification: "Master's in Social Science (MSS)", year: "2012" },
  { qualification: "Bachelor in Social Science (BSS)", year: "2010" },
  { qualification: "Higher Secondary School Certificate (HSC)", year: "2006", mock: true },
  { qualification: "Secondary School Certificate (SSC)", year: "2004" },
];

export const certifications: Certification[] = [
  {
    name: "ITEE (Information Technology Engineers Examination)",
    issuer: "IP Exam / ITEE",
    verifyUrl: "https://itpec.org/",
    status: "earned",
  },
];

export const futureCertifications: Certification[] = [
  { name: "AWS Certified", issuer: "Amazon Web Services", status: "in-progress" },
  { name: "Azure Fundamentals", issuer: "Microsoft", status: "planned" },
  { name: "Google Cloud", issuer: "GCP", status: "planned" },
  { name: "Meta Front-End", issuer: "Meta", status: "planned" },
  { name: "MongoDB Developer", issuer: "MongoDB", status: "in-progress" },
  { name: "Docker Certified", issuer: "Docker", status: "planned" },
  { name: "Kubernetes (CKA)", issuer: "CNCF", status: "planned" },
];

// (mock — verify before launch: replace each quote with the client's actual words)
export const testimonials: Testimonial[] = [
  {
    client: "Mr. Kamil",
    project: "Dr. Irshad Ali Hospital Management System",
    quote:
      "The system replaced our paper records completely — appointments, patient files and doctor schedules are now in one place, and the team picked it up within a week.",
    mock: true,
  },
  {
    client: "Mr. Asak",
    project: "Dr. Irshad Ali Hospital website",
    quote:
      "Clean, fast, and exactly what we asked for. Patients can find department and doctor information without calling the front desk anymore.",
    mock: true,
  },
  {
    client: "Mr. Azad",
    project: "RTM Ma O Shishu HMS",
    quote:
      "Communication was clear from day one, and the delivered system has held up well under daily use at the hospital.",
    mock: true,
  },
  {
    client: "Mr. Huyen",
    project: "MCQ Engine",
    quote:
      "We needed a reliable way to run timed assessments for a large group — it worked smoothly on the first real exam and every one since.",
    mock: true,
  },
];
