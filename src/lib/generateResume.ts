import jsPDF from "jspdf";

export const generateResumePDF = () => {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const w = doc.internal.pageSize.getWidth();
  const margin = 18;
  let y = 18;

  const addLine = () => {
    doc.setDrawColor(40, 180, 140);
    doc.setLineWidth(0.5);
    doc.line(margin, y, w - margin, y);
    y += 6;
  };

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(30, 30, 30);
  doc.text("PRINCE ONUOHA", margin, y);
  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(40, 180, 140);
  doc.text("DevOps Engineer", margin, y);
  y += 6;

  doc.setFontSize(8.5);
  doc.setTextColor(100, 100, 100);
  doc.text(
    "+4915218494353  •  prince200243@gmail.com  •  Berlin, Germany  •  github.com/Princeonuoha  •  linkedin.com/in/princeonuoha",
    margin, y
  );
  y += 8;
  addLine();

  // Professional Summary
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text("PROFESSIONAL SUMMARY", margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 60);
  const summary =
    "I design and automate cloud infrastructure across AWS, Azure, GCP, and OCI, turning complex architectures into reliable, production-ready systems. With strong expertise in infrastructure as code, container orchestration, and CI/CD pipelines, I build resilient platforms that optimize performance, cost, and scalability.";
  const summaryLines = doc.splitTextToSize(summary, w - margin * 2);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4 + 6;
  addLine();

  // Skills
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text("SKILLS", margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 60);
  const skills = [
    "Cloud: AWS, Azure, GCP, Oracle Cloud (OCI)",
    "IaC & Automation: Terraform, GitHub Actions, GitLab CI",
    "Containers: Kubernetes, Docker",
    "Languages: Python, SQL, Linux, Bash",
    "Security: Cloud Security, Network Security",
  ];
  skills.forEach((s) => {
    doc.text(`•  ${s}`, margin, y);
    y += 4.5;
  });
  y += 3;
  addLine();

  // Experience
  const addExperience = (period: string, title: string, company: string, location: string, bullets: string[]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(30, 30, 30);
    doc.text(`${title}  —  ${company}`, margin, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(`${period}  |  ${location}`, w - margin, y, { align: "right" });
    y += 5;
    doc.setFontSize(9);
    doc.setTextColor(60, 60, 60);
    bullets.forEach((b) => {
      const lines = doc.splitTextToSize(`•  ${b}`, w - margin * 2 - 4);
      doc.text(lines, margin + 2, y);
      y += lines.length * 4;
    });
    y += 3;
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text("WORK EXPERIENCE", margin, y);
  y += 6;

  addExperience("Mar 2024 – Jan 2026", "Account Cloud Engineer", "Oracle", "Berlin (Remote)", [
    "Delivered compelling cloud architecture presentations and live demonstrations to enterprise prospects.",
    "Translated customer requirements into production-ready Oracle Cloud solutions.",
    "Built and maintained long-term client relationships as a trusted cloud advisor.",
    "Developed Terraform-based IaC to automate Oracle Cloud Infrastructure (OCI) provisioning.",
  ]);

  addExperience("Sep 2021 – Mar 2024", "Technical Consultant", "Oracle", "Berlin, Düsseldorf & Stuttgart", [
    "Managed and administered the Oracle Analytics Server environment.",
    "Executed analytic workloads on Oracle Analytics Cloud at scale.",
    "Administered Oracle Database 19c and Oracle Cloud Autonomous Database.",
    "Trained end-users on new systems, fostering smooth technology adoption.",
  ]);

  addExperience("Jan 2020 – Apr 2020", "Research Assistant", "BAM", "Berlin", [
    "Contributed to R&D within the Explosion Protection Division.",
    "Analyzed and interpreted data critical for scientific publications.",
    "Compiled and presented weekly performance reports.",
  ]);

  addLine();

  // Education
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text("EDUCATION", margin, y);
  y += 6;

  const addEdu = (year: string, degree: string, school: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(30, 30, 30);
    doc.text(degree, margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.text(`${school}  |  ${year}`, w - margin, y, { align: "right" });
    y += 5;
  };

  addEdu("Expected Mar 2026", "Bootcamp — DevOps & Cloud Computing", "IronHack, Berlin");
  addEdu("Dec 2020", "M.Sc. Process Safety & Environmental Engineering", "Otto-von-Guericke-Universität Magdeburg");
  addEdu("Jan 2016", "B.Sc. Petroleum & Gas Engineering", "University of Lagos");
  y += 2;
  addLine();

  // Certifications
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text("CERTIFICATIONS", margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 60);
  const certs = [
    "OCI 2025 Certified Generative AI Professional (Oct 2025)",
    "LFS458: Kubernetes Administration — The Linux Foundation (Apr 2025)",
    "OCI 2024 Certified Architect Associate (2025)",
    "OCI 2023 AI Certified Foundations Associate (2024)",
    "OCI 2023 Certified Multicloud Architect Associate (2023)",
    "Unix Essential Training — LinkedIn (2023)",
  ];
  certs.forEach((c) => {
    doc.text(`•  ${c}`, margin, y);
    y += 4.5;
  });
  y += 3;

  // Languages
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);
  doc.text("LANGUAGES", margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 60);
  doc.text("English (Native)  •  German (TELC B2 Certificate)", margin, y);

  doc.save("Prince_Onuoha_DevOps_CV.pdf");
};
