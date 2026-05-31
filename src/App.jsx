import React, { useMemo, useRef, useState } from "react";
import {
  Download,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Languages,
  CheckCircle2,
} from "lucide-react";

export default function App() {
  const [lang, setLang] = useState("en");
  const cvRef = useRef(null);

  const t = useMemo(
    () => ({
      en: {
        switchLabel: "VI",
        download: "Download PDF",
        role: "Web Developer | Backend-focused Fullstack Developer",
        location: "Hanoi, Vietnam",
        summaryTitle: "Professional Summary",
        summary:
          "Professional Web Developer with 2+ years of hands-on experience building backend-heavy and fullstack systems for Japanese-market products. Strong background in API design, database design, performance optimization, RBAC authentication, file handling, cloud storage integration, and modern frontend frameworks. Experienced across healthcare, mobility, parking, payment, blockchain, community forum, and legacy system modernization domains.",
        highlightsTitle: "Career Highlights",
        experienceTitle: "Professional Experience",
        projectsTitle: "Selected Project Experience",
        skillsTitle: "Technical Skills",
        softSkillsTitle: "Professional Skills",
        educationTitle: "Education",
        languagesTitle: "Languages",
        certificationsTitle: "Certifications & Additional Information",
        company: "Newwave Solutions",
        companyMeta: "Web Developer | Apr 2024 – Present · Japanese Market",
        education: "FPT Polytechnic Hanoi",
        educationMeta:
          "Web Development · Excellent Academic Performance · GPA: 8.8/10",
        fill: "To be filled",
        contactNote:
          "Replace placeholder contact information with your real details before sending.",
      },
      vi: {
        switchLabel: "EN",
        download: "Tải PDF",
        role: "Web Developer | Backend-focused Fullstack Developer",
        location: "Hà Nội, Việt Nam",
        summaryTitle: "Tóm tắt chuyên môn",
        summary:
          "Web Developer chuyên nghiệp với hơn 2 năm kinh nghiệm thực tế trong xây dựng hệ thống backend-heavy và fullstack cho các sản phẩm thị trường Nhật Bản. Có thế mạnh về thiết kế API, thiết kế database, tối ưu hiệu năng, RBAC authentication, xử lý file, tích hợp cloud storage và các frontend framework hiện đại. Đã tham gia nhiều domain như y tế, mobility, parking, payment, blockchain, forum cộng đồng và migration hệ thống legacy.",
        highlightsTitle: "Điểm nổi bật",
        experienceTitle: "Kinh nghiệm làm việc",
        projectsTitle: "Dự án tiêu biểu",
        skillsTitle: "Kỹ năng chuyên môn",
        softSkillsTitle: "Kỹ năng làm việc",
        educationTitle: "Học vấn",
        languagesTitle: "Ngôn ngữ",
        certificationsTitle: "Chứng chỉ & thông tin thêm",
        company: "Newwave Solutions",
        companyMeta: "Web Developer | 04/2024 – Hiện tại · Thị trường Nhật Bản",
        education: "FPT Polytechnic Hà Nội",
        educationMeta:
          "Chuyên ngành Web Development · Tốt nghiệp loại xuất sắc · GPA: 8.8/10",
        fill: "Tự bổ sung",
        contactNote:
          "Thay các thông tin liên hệ placeholder bằng thông tin thật trước khi gửi CV.",
      },
    }),
    [],
  );

  const data = t[lang];

  const highlights =
    lang === "en"
      ? [
          "Built and maintained 100+ backend endpoints with RBAC, high-performance API patterns, and production-ready database design.",
          "Successfully migrated a 10-year-old C# gas sales system to Laravel 11 with stable integration into the customer’s legacy ecosystem.",
          "Built 100% API layer for mobile applications involving parking tickets, train/mobility tickets, iBeacon tracking, coupons, PayJP, and 3D Secure.",
          "Handled large-scale file workflows up to 10GB with S3, CloudFront, blockchain transaction storage, and medical DICOM file processing.",
        ]
      : [
          "Xây dựng và bảo trì 100+ backend endpoints với RBAC, API hiệu năng cao và database design sẵn sàng cho production.",
          "Migration thành công hệ thống bán gas C# 10 năm tuổi sang Laravel 11, tích hợp ổn định với hệ thống legacy của khách hàng.",
          "Build 100% API cho mobile app liên quan đến vé đỗ xe, vé tàu/mobility, iBeacon tracking, coupon, PayJP và 3D Secure.",
          "Xử lý workflow file dung lượng lớn tới 10GB với S3, CloudFront, blockchain transaction storage và file y tế DICOM.",
        ];

  const projects =
    lang === "en"
      ? [
          {
            title: "Mobility, Parking & Payment Mobile Platform",
            stack: "Laravel, Redis, PayJP, 3D Secure, iBeacon",
            bullets: [
              "Built the complete API layer for mobile applications covering parking tickets, mobility/train tickets, automated parking in-out tracking, coupon flows, and payment integration.",
              "Integrated PayJP and 3D Secure payment workflows with attention to transaction reliability, validation, and production stability.",
              "Optimized backend processes and data flows to improve system performance and maintainability.",
            ],
          },
          {
            title: "Legacy Gas Sales System Migration",
            stack:
              "Laravel 11, Docker, S3-compatible storage, Node.js, PHP TCP Server",
            bullets: [
              "Migrated a 10-year-old C# business system to Laravel 11 while maintaining compatibility with the customer’s existing environment.",
              "Developed new modules and maintenance features with a low bug-to-feature ratio.",
              "Migrated TCP server functionality from the legacy app to PHP TCP server and Node.js web UI with zero known critical bugs after delivery.",
            ],
          },
          {
            title: "Blockchain Wallet & Community Ecosystem",
            stack:
              "Angular, Flarum, MithrilJS, S3, CloudFront, Blockchain Transactions",
            bullets: [
              "Contributed to a cryptocurrency wallet and surrounding blockchain ecosystem, including community forum development and crypto-based payment/transaction flows.",
              "Handled large file upload workflows up to 10GB and integrated storage with blockchain transaction references.",
              "Worked across frontend and backend-facing features using Angular, Flarum, and MithrilJS.",
            ],
          },
          {
            title: "Medical Tourism Healthcare System",
            stack:
              "NestJS, Next.js, AWS DocumentDB/MongoDB, AWS S3/MinIO, Redis, DICOM",
            bullets: [
              "Built high-performance APIs for a healthcare and medical tourism system using NestJS, MongoDB-compatible DocumentDB, Redis, and S3-compatible storage.",
              "Designed and implemented RBAC authentication with roles and permissions, source base structure, database design, API detail design, and 100+ endpoints.",
              "Handled medical file workflows including S3 upload/download and DICOM file processing for healthcare data management.",
            ],
          },
        ]
      : [
          {
            title: "Nền tảng Mobile Mobility, Parking & Payment",
            stack: "Laravel, Redis, PayJP, 3D Secure, iBeacon",
            bullets: [
              "Build toàn bộ API layer cho mobile app gồm vé đỗ xe, vé tàu/mobility, tracking tự động in-out bằng iBeacon, coupon và payment.",
              "Tích hợp PayJP và 3D Secure với trọng tâm về độ ổn định giao dịch, validation và khả năng chạy production.",
              "Tối ưu backend process và data flow để cải thiện hiệu năng và khả năng maintain hệ thống.",
            ],
          },
          {
            title: "Migration hệ thống bán gas legacy",
            stack:
              "Laravel 11, Docker, S3-compatible storage, Node.js, PHP TCP Server",
            bullets: [
              "Migration hệ thống nghiệp vụ C# 10 năm tuổi sang Laravel 11, đồng thời giữ khả năng tương thích với hệ thống cũ của khách hàng.",
              "Phát triển module mới và maintenance feature với tỉ lệ bug/feature thấp.",
              "Migration TCP server từ app legacy sang PHP TCP server và Node.js web UI, delivery thành công với bug nghiêm trọng bằng 0.",
            ],
          },
          {
            title: "Ví tiền điện tử & hệ sinh thái cộng đồng blockchain",
            stack:
              "Angular, Flarum, MithrilJS, S3, CloudFront, Blockchain Transactions",
            bullets: [
              "Tham gia xây dựng ví tiền điện tử và hệ sinh thái blockchain liên quan, gồm forum cộng đồng và luồng thanh toán/giao dịch bằng crypto.",
              "Xử lý workflow upload file lớn tới 10GB và tích hợp lưu trữ với blockchain transaction reference.",
              "Làm việc với các feature frontend và backend-facing bằng Angular, Flarum và MithrilJS.",
            ],
          },
          {
            title: "Hệ thống y tế du lịch chữa bệnh",
            stack:
              "NestJS, Next.js, AWS DocumentDB/MongoDB, AWS S3/MinIO, Redis, DICOM",
            bullets: [
              "Build API hiệu năng cao cho hệ thống healthcare/medical tourism bằng NestJS, DocumentDB tương thích MongoDB, Redis và S3-compatible storage.",
              "Thiết kế và triển khai RBAC authentication với role/permission, source base, database design, API detail design và hơn 100 endpoints.",
              "Xử lý workflow file y tế gồm upload/download qua S3 và xử lý DICOM file cho quản lý dữ liệu medical.",
            ],
          },
        ];

  const skillGroups = [
    {
      title: "Backend",
      items: [
        "Laravel",
        "NestJS",
        "Node.js",
        "PHP",
        "REST API",
        "RBAC",
        "Payment Integration",
        "TCP Server",
      ],
    },
    {
      title: "Frontend",
      items: [
        "JavaScript",
        "TypeScript",
        "Angular",
        "React",
        "Next.js",
        "MithrilJS",
        "Responsive UI",
      ],
    },
    {
      title: "CMS / Community",
      items: [
        "WordPress",
        "Flarum",
        "Forum Customization",
        "Plugin/Extension Customization",
      ],
    },
    {
      title: "Database / Cache",
      items: [
        "MongoDB",
        "AWS DocumentDB",
        "MySQL",
        "Redis",
        "Database Design",
        "Query Optimization",
      ],
    },
    {
      title: "Cloud / DevOps",
      items: [
        "AWS S3",
        "MinIO",
        "CloudFront",
        "Docker",
        "S3-compatible Storage",
        "Environment Setup",
      ],
    },
    {
      title: "Domain Experience",
      items: [
        "Japanese Market",
        "Healthcare",
        "Payment",
        "Mobility",
        "Blockchain",
        "Legacy Migration",
      ],
    },
  ];

  const softSkills =
    lang === "en"
      ? [
          "Clear technical communication with team members and stakeholders",
          "Strong ownership mindset and responsibility for production quality",
          "Ability to work with legacy codebases and modernize systems safely",
          "Fast learner across different frameworks, domains, and business flows",
          "Careful API documentation, detail design, and requirement clarification",
          "Problem-solving mindset focused on stability, maintainability, and performance",
        ]
      : [
          "Giao tiếp kỹ thuật rõ ràng với team và stakeholder",
          "Tinh thần ownership cao, có trách nhiệm với chất lượng production",
          "Có khả năng làm việc với legacy codebase và hiện đại hóa hệ thống an toàn",
          "Học nhanh khi chuyển đổi framework, domain và business flow khác nhau",
          "Cẩn thận trong API documentation, detail design và làm rõ requirement",
          "Tư duy xử lý vấn đề tập trung vào ổn định, maintainability và hiệu năng",
        ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 print:bg-white">
      <style>{`
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .cv-page { box-shadow: none !important; margin: 0 !important; max-width: none !important; border-radius: 0 !important; }
          .page-break { break-inside: avoid; }
        }
      `}</style>

      <div className="no-print sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm font-semibold">Harvard-style Web CV</p>
            <p className="text-xs text-slate-500">
              Bilingual · Recruiter-focused · PDF-ready
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "vi" : "en")}
              className="inline-flex items-center rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              <Globe2 className="mr-2 h-4 w-4" /> {data.switchLabel}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center rounded-2xl bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              <Download className="mr-2 h-4 w-4" /> {data.download}
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 print:p-0">
        <article
          ref={cvRef}
          className="cv-page overflow-hidden rounded-3xl bg-white shadow-xl print:rounded-none print:shadow-none"
        >
          <section className="bg-slate-950 px-8 py-8 text-white md:px-12 print:px-10">
            <div className="grid gap-6 md:grid-cols-[1.7fr_1fr] md:items-end">
              <div>
                <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-slate-200">
                  Open to Backend / Fullstack Web Developer roles
                </p>
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                  YOUR FULL NAME
                </h1>
                <p className="mt-3 text-lg font-medium text-slate-200">
                  {data.role}
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
                  {data.summary}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                <div className="space-y-2">
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4" /> your.email@example.com
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4" /> +84 xxx xxx xxx
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> {data.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Code2 className="h-4 w-4" /> github.com/your-name
                  </p>
                  <p className="flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" />{" "}
                    linkedin.com/in/your-name
                  </p>
                  <p className="flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" /> portfolio.example.com
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-8 px-8 py-8 md:grid-cols-[1.55fr_0.95fr] md:px-12 print:px-10">
            <div className="space-y-8">
              <Section
                title={data.highlightsTitle}
                icon={<Award className="h-5 w-5" />}
              >
                <div className="grid gap-3">
                  {highlights.map((item) => (
                    <ImpactItem key={item}>{item}</ImpactItem>
                  ))}
                </div>
              </Section>

              <Section
                title={data.experienceTitle}
                icon={<Briefcase className="h-5 w-5" />}
              >
                <div className="rounded-2xl border border-slate-200 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold">{data.company}</h3>
                      <p className="text-sm font-medium text-slate-600">
                        {data.companyMeta}
                      </p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      2+ years
                    </span>
                  </div>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                    <li>
                      {lang === "en"
                        ? "Delivered backend and fullstack features for Japanese-market clients across multiple business domains."
                        : "Phát triển backend và fullstack feature cho khách hàng thị trường Nhật Bản trên nhiều domain khác nhau."}
                    </li>
                    <li>
                      {lang === "en"
                        ? "Worked closely with team members to clarify requirements, design APIs, implement business logic, test features, and support maintenance."
                        : "Phối hợp với team để làm rõ requirement, thiết kế API, implement business logic, test feature và support maintenance."}
                    </li>
                    <li>
                      {lang === "en"
                        ? "Contributed to system optimization, legacy migration, file handling, authentication, and cloud storage integration."
                        : "Tham gia tối ưu hệ thống, migration legacy, xử lý file, authentication và tích hợp cloud storage."}
                    </li>
                  </ul>
                </div>
              </Section>

              <Section
                title={data.projectsTitle}
                icon={<Code2 className="h-5 w-5" />}
              >
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div
                      key={project.title}
                      className="page-break rounded-2xl border border-slate-200 p-5"
                    >
                      <h3 className="text-base font-bold">{project.title}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {project.stack}
                      </p>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700">
                        {project.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            <aside className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="p-5">
                  <SectionTitle
                    icon={<Code2 className="h-5 w-5" />}
                    title={data.skillsTitle}
                  />
                  <div className="mt-4 space-y-4">
                    {skillGroups.map((group) => (
                      <div key={group.title}>
                        <h4 className="text-sm font-bold text-slate-800">
                          {group.title}
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="p-5">
                  <SectionTitle
                    icon={<CheckCircle2 className="h-5 w-5" />}
                    title={data.softSkillsTitle}
                  />
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
                    {softSkills.map((skill) => (
                      <li key={skill} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="p-5">
                  <SectionTitle
                    icon={<GraduationCap className="h-5 w-5" />}
                    title={data.educationTitle}
                  />
                  <div className="mt-4">
                    <h3 className="font-bold">{data.education}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      {data.educationMeta}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      Graduation year: {data.fill}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="p-5">
                  <SectionTitle
                    icon={<Languages className="h-5 w-5" />}
                    title={data.languagesTitle}
                  />
                  <div className="mt-4 space-y-3 text-sm">
                    <SkillBar
                      label={lang === "en" ? "Vietnamese" : "Tiếng Việt"}
                      value="Native"
                    />
                    <SkillBar
                      label={lang === "en" ? "English" : "Tiếng Anh"}
                      value={data.fill}
                    />
                    <SkillBar
                      label={lang === "en" ? "Japanese" : "Tiếng Nhật"}
                      value={data.fill}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="p-5">
                  <SectionTitle
                    icon={<Award className="h-5 w-5" />}
                    title={data.certificationsTitle}
                  />
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                    <li>
                      {lang === "en"
                        ? "Certifications: To be filled"
                        : "Chứng chỉ: Tự bổ sung"}
                    </li>
                    <li>
                      {lang === "en"
                        ? "Portfolio / GitHub: To be filled"
                        : "Portfolio / GitHub: Tự bổ sung"}
                    </li>
                    <li>
                      {lang === "en"
                        ? "Availability / Expected role: To be filled"
                        : "Thời gian có thể nhận việc / Vị trí mong muốn: Tự bổ sung"}
                    </li>
                  </ul>
                </div>
              </div>

              <p className="rounded-2xl bg-amber-50 p-4 text-xs leading-5 text-amber-800 no-print">
                {data.contactNote}
              </p>
            </aside>
          </section>
        </article>
      </main>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <section className="page-break">
      <SectionTitle title={title} icon={icon} />
      <div className="mt-4">{children}</div>
    </section>
  );
}

function SectionTitle({ title, icon }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-950 text-white">
        {icon}
      </span>
      <h2 className="text-lg font-bold tracking-tight text-slate-950">
        {title}
      </h2>
    </div>
  );
}

function ImpactItem({ children }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" />
      <p>{children}</p>
    </div>
  );
}

function SkillBar({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
      <span className="font-medium text-slate-700">{label}</span>
      <span className="text-xs font-semibold text-slate-500">{value}</span>
    </div>
  );
}
