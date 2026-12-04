"""Build Gerry Ajie Pratama CV PDF (October 2026) with AI, Education, Languages."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

OUT = "public/CV_Gerry_Ajie_Pratama_October2026.pdf"

styles = getSampleStyleSheet()
body = ParagraphStyle("Body", fontName="Helvetica", fontSize=10, leading=13.5, spaceAfter=1)
role = ParagraphStyle("Role", fontName="Helvetica-Bold", fontSize=10, leading=13.5, spaceBefore=6, spaceAfter=1)
header = ParagraphStyle("Header", fontName="Helvetica-Bold", fontSize=11, leading=14, spaceBefore=10, spaceAfter=4)
title = ParagraphStyle("Title", fontName="Helvetica-Bold", fontSize=16, leading=20)

story = [
    Paragraph("GERRY AJIE PRATAMA", title),
    Spacer(1, 4),
    Paragraph("Software Developer | Fullstack Engineer", body),
    Paragraph(
        "Tangerang, Banten, Indonesia | +62 85117751686 | gerryajie@gmail.com | "
        "gerryajie.id | linkedin.com/in/gerryajie | gitlab.com/gerryajie",
        body,
    ),
]

story += [Paragraph("PROFESSIONAL SUMMARY", header), Paragraph(
    "Results-driven Software Developer and Fullstack Engineer with 5+ years of experience delivering scalable "
    "enterprise applications. Currently Tech Lead of the SCMT (Supply Chain Management Tool) application at "
    "Telkomsigma for Telkom Group, responsible for architecture decisions, team coordination, and full-stack "
    "delivery with React, Node.js, Python, Apache Airflow, Oracle, and PostgreSQL. Also built enterprise "
    "platforms for Telkom Group: PRM MyTensPartner, MyTens Partnership, Supplier Management, and DigiReview.",
    body,
)]

story += [Paragraph("AI &amp; ADAPTABILITY", header), Paragraph(
    "Artificial intelligence has fundamentally changed how software is written, tested, and deployed. "
    "Actively uses AI-assisted tooling to accelerate coding, debugging, code review, and architecture "
    "planning, while keeping strong fundamentals in clean design, reliable testing, and production "
    "discipline. Believes the most effective engineers are those who adapt quickly to new tools and "
    "paradigms, using AI as a force multiplier to ship faster, cut errors, and focus on higher-value system "
    "design and team enablement.",
    body,
)]

story.append(Paragraph("TECHNICAL SKILLS", header))
for line in [
    "Programming Languages: JavaScript, TypeScript, Python, Java, SQL",
    "Frontend: React.js, Vue.js, HTML5, CSS3",
    "Backend: Node.js, Express.js, RESTful API, Microservices",
    "Databases: PostgreSQL, Oracle Database, MongoDB, Redis, Elasticsearch",
    "Data Engineering / ETL: Apache Airflow, Oracle-to-PostgreSQL Data Migration and Synchronization",
    "DevOps and Deployment: Git, GitLab CI/CD, Docker, Harbor Registry, OKD (OpenShift Kubernetes Distribution)",
    "Methodologies: Agile, Scrum, Sprint Planning, Code Review",
]:
    story.append(Paragraph("&bull; " + line, body))

story.append(Paragraph("WORK EXPERIENCE", header))
experience = [
    (
        "Fullstack Developer, SCMT Application | Telkomsigma (Project Based)",
        "Jan 2025 - Present",
        [
            "Lead end-to-end technical development of the SCMT application used across Telkom Group operations.",
            "Define system architecture and technology standards across React.js, Node.js, Python, Apache Airflow, Oracle, and PostgreSQL.",
            "Coordinate with product owners, UI/UX designers, and QA engineers to deliver sprint goals on schedule.",
            "Build and optimize Apache Airflow ETL pipelines for Oracle-to-PostgreSQL data migration and synchronization.",
            "Conduct code reviews, enforce coding standards, and mentor junior developers.",
            "Tune SQL query performance on Oracle and PostgreSQL for large-scale transactional workloads.",
            "Deploy on OKD with container images managed in Harbor Registry.",
        ],
    ),
    (
        "Fullstack Developer, PRM and Digital Platforms | Telkomsigma (Project Based)",
        "Oct 2022 - Dec 2024",
        [
            "Developed and maintained RESTful APIs for Dashboard PRM B2B and P2P, integrated with surrounding BUMN information systems.",
            "Led backend development of PRM MyTensPartner and built the MyTens Partnership module (partner onboarding, contract lifecycle, performance tracking) with Node.js, Express.js, React.js, MongoDB, Redis, and Elasticsearch.",
            "Developed the Supplier Management system (Java, Oracle Database) to centralize vendor data, procurement requests, and approval workflows.",
            "Built the DigiReview platform for digital document review and approval across Telkom's internal business units.",
            "Implemented microservice integrations with Telkom services; integrated MongoDB and Elasticsearch for document storage and full-text search.",
            "Delivered 5+ new features on the User Management Service and 10+ enhancements on the PRM vendor portal.",
            "Automated scheduled tasks with cron jobs for data synchronization and reporting pipelines.",
        ],
    ),
    (
        "Backend Developer | Lyrid",
        "Mar 2022 - Sep 2022",
        [
            "Developed backend RESTful APIs using TypeScript, Express.js, and Sequelize ORM; refactored legacy code applying clean code principles.",
            "Collaborated with the UI/UX team to implement new web designs in Vue.js for the user management service.",
        ],
    ),
    (
        "Backend Developer Trainee | Glints Academy (Batch 15)",
        "Oct 2021 - Feb 2022",
        [
            "Completed an intensive backend bootcamp; built ChefBox, a recipe discovery web app, using Node.js, Express.js, and Sequelize.",
            "Served as Scrum Master for a team of 9 developers, managing the sprint backlog, priorities, and delivery timeline.",
        ],
    ),
]
for name, period, bullets in experience:
    story.append(Paragraph(f"{name} &mdash; {period}", role))
    for b in bullets:
        story.append(Paragraph("&bull; " + b, body))

story.append(Paragraph("PREVIOUS EXPERIENCE (NON-TECHNICAL)", header))
for line in [
    "Operational Manager, PT. Sulung Jaya Mandiri (Jun 2016 - Jun 2021): reported to the CEO and Board; oversaw sales, collection, and administrative operations.",
    "Credit Officer, PT. Bank Danamon Indonesia (Jun 2014 - May 2016): micro lending surveys up to IDR 2 billion.",
    "Credit Management Officer, Citibank (Jun 2009 - May 2014): best-in-team credit flow rate of 6% (32.5% improvement).",
]:
    story.append(Paragraph("&bull; " + line, body))

story.append(Paragraph("EDUCATION", header))
story.append(Paragraph("S1 Information Technology, STMIK Tulus Cendikia &mdash; 2003 - 2008", body))

story.append(Paragraph("CERTIFICATIONS", header))
story.append(Paragraph(
    "Back-End Developer Bootcamp, Glints Academy (Aug 2021) | JavaScript Course, Progate (Aug 2021) | "
    "CCNA, Course Net (Aug 2020)",
    body,
))
story.append(Paragraph("Certification links: https://bit.ly/3JIf6oP | HackerRank: https://bit.ly/3sRxk1n", body))

story.append(Paragraph("LANGUAGES", header))
story.append(Paragraph(
    "Bahasa Indonesia (Native) | English (Professional Working Proficiency)", body
))

doc = SimpleDocTemplate(
    OUT,
    pagesize=A4,
    rightMargin=2 * cm,
    leftMargin=2 * cm,
    topMargin=1.8 * cm,
    bottomMargin=1.8 * cm,
    title="CV ATS - Gerry Ajie Pratama (Software Developer)",
    author="Gerry Ajie Pratama",
)
doc.build(story)
print("wrote", OUT)
