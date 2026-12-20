import { useEffect, useRef, useState } from 'react'
import { Briefcase } from 'lucide-react'

const timeline = [
  {
    title: 'Software Developer',
    company: 'Cognizant Technology Solutions',
    period: 'Dec 2026 – Present',
    location: 'Bangalore, India',
    badge: 'Promoted 1 Dec 2026',
    work: [
      {
        heading: 'Role',
        points: [
          'Promoted to Software Developer on 1 December 2026, recognising ownership and consistent delivery on enterprise Java projects.',
        ],
      },
      {
        heading: 'Project MHS — Java Backend Developer',
        points: [
          'Build and maintain backend services and RESTful APIs with Java and Spring Boot for an enterprise application.',
          'Design and enhance microservices following enterprise standards for security, code quality and reliability.',
          'Own features end to end — requirement analysis, implementation, unit testing, code review and release support.',
          'Investigate and fix defects, and take part in release activities across Agile sprints with cross-functional teams.',
        ],
      },
    ],
    skills: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'Unit Testing', 'Code Reviews', 'Agile / Scrum'],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Programmer Analyst',
    company: 'Cognizant Technology Solutions',
    period: 'Jul 2026 – Dec 2026',
    location: 'Bangalore, India',
    work: [
      {
        heading: 'Role',
        points: ['Promoted from Programmer Analyst Trainee in July 2026, within one year of joining.'],
      },
      {
        heading: 'Project MHS — Java Developer',
        points: [
          'Joined the MHS project and ramped up quickly on the codebase, architecture and delivery process.',
          'Developed and enhanced Spring Boot services and RESTful APIs.',
          'Delivered defect fixes, code reviews and release activities in Agile sprints.',
        ],
      },
    ],
    skills: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Agile / Scrum'],
    color: 'from-violet-500 to-indigo-500',
  },
  {
    title: 'Programmer Analyst Trainee (PAT)',
    company: 'Cognizant Technology Solutions',
    period: 'Jul 2025 – Jul 2026',
    location: 'Bangalore, India',
    badge: 'Bright Spark Award · H1-2026',
    work: [
      {
        heading: 'Project OnBoardIQ (CIB) — Full Stack Developer · Live in production',
        points: [
          'Built an end-to-end automated onboarding workflow portal for the CIB line of business, replacing manual email and Excel-based onboarding with one centralised platform.',
          'Implemented a 15-stage onboarding lifecycle with multi-role workflow automation across PMO, SL Lead, SL PM, MDU Lead and IDRF teams.',
          'Secured the application with role-based access control using Spring Security, and role-based PII masking that hides sensitive data by user role and lifecycle stage.',
          'Built an Excel upload engine with reconciliation, duplicate-conflict resolution and data validation.',
          'Automated generation of IDRF, ESA and resource forms.',
          'Built a custom Query Builder with a bar/pie analytics dashboard using React.js and Java REST APIs.',
          'Coordinated trainee developers across modules and supported user adoption and the production deployment — earned the Bright Spark Award (H1-2026), appreciated by senior business leadership.',
        ],
      },
      {
        heading: 'Training Project — Vehicle Service Booking System',
        points: [
          'Built a full-stack booking platform with a React front end and Spring Boot REST API back end.',
          'Implemented secure login, booking management and role-based admin operations, with MySQL persistence through Hibernate/JPA.',
          'Tested all endpoints with Postman.',
        ],
      },
    ],
    skills: ['Java', 'Spring Boot', 'Spring Security', 'React.js', 'MySQL', 'Hibernate / JPA', 'REST APIs', 'AWS CloudFront', 'GitHub Copilot', 'Postman'],
    color: 'from-fuchsia-500 to-violet-500',
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'Capgemini',
    period: 'Feb 2025 – Jul 2025',
    location: 'Bangalore, India',
    work: [
      {
        heading: 'Hospital Management System (Microservices)',
        points: [
          'Built a full-stack hospital management application with React.js and Java Spring Boot microservices, covering patient appointment booking, doctor scheduling and hospital administration.',
          'Split the back end into microservices for scalability and separation of concerns.',
          'Implemented role-based access for patients, doctors and admins using Spring Security, with real-time availability tracking and appointment status updates.',
          'Developed RESTful APIs with MySQL persistence, integrated them with React through Axios, and tested endpoints with Postman.',
        ],
      },
    ],
    skills: ['React.js', 'Spring Boot', 'Microservices', 'Spring Security', 'REST APIs', 'MySQL', 'Axios', 'Postman'],
    color: 'from-sky-500 to-blue-500',
  },
  {
    title: 'Web Development Intern',
    company: 'Octanet Pvt Ltd',
    period: 'Jul 2024 – Aug 2024',
    location: 'Bangalore, India',
    work: [
      {
        heading: 'Front-end projects',
        points: [
          'Built a responsive landing page using HTML and CSS.',
          'Built a React.js To-Do List application with reusable components.',
        ],
      },
    ],
    skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    color: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'Software Development Intern',
    company: 'Codsoft',
    period: 'Sep 2023 – Oct 2023',
    location: 'Bangalore, India',
    work: [
      {
        heading: 'Java development',
        points: [
          'Developed Java applications using object-oriented design principles.',
          'Took part in code reviews.',
        ],
      },
    ],
    skills: ['Java', 'OOP'],
    color: 'from-cyan-500 to-sky-500',
  },
]

export default function Experience({ darkMode }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref} className={`py-24 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className={`text-center mb-16 section-hidden ${visible ? 'section-visible' : ''}`}>
          <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
            darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
          }`}>My Journey</span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className={`max-w-2xl mx-auto mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            2 years building Java and Spring Boot backends, microservices and React front ends.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
        </div>

        <div className="relative">
          <div className={`absolute left-5 top-0 bottom-0 w-0.5 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
          <div className="space-y-8">
            {timeline.map(({ title, company, period, location, badge, work, skills, color }, idx) => (
              <div
                key={title + period}
                className={`relative pl-12 sm:pl-14 section-hidden ${visible ? 'section-visible' : ''}`}
                style={{ transitionDelay: `${idx * 0.12}s` }}
              >
                <div className={`absolute left-0 w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg z-10`}>
                  <Briefcase size={16} className="text-white" />
                </div>
                <div className={`p-4 sm:p-6 rounded-2xl border glow-card ${
                  darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
                }`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
                      <p className="text-indigo-500 font-semibold text-sm">{company}</p>
                      {badge && (
                        <span className={`inline-block mt-2 text-xs font-semibold px-2.5 py-1 rounded-full ${
                          darkMode ? 'bg-amber-500/10 text-amber-300' : 'bg-amber-50 text-amber-700'
                        }`}>🏅 {badge}</span>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                      }`}>{period}</span>
                      <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{location}</p>
                    </div>
                  </div>

                  <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>What I worked on</p>
                  <div className="space-y-4 mb-4">
                    {work.map(({ heading, points }) => (
                      <div key={heading}>
                        <p className={`text-sm font-semibold mb-1.5 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{heading}</p>
                        <ul className="space-y-1.5">
                          {points.map((item, i) => (
                            <li key={i} className={`flex gap-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              <span className="text-indigo-500 mt-0.5 flex-shrink-0">▸</span>{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Skills used</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map(s => (
                      <span key={s} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                        darkMode ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                      }`}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
