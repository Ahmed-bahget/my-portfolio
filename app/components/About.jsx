// "use client"

// import { motion } from 'framer-motion'
// import { Code, GraduationCap, Briefcase } from 'lucide-react'
// import React from 'react'

// const infoList = [
// {
// icon: Code,
// title: "Skills",
// items: [
// {
// heading: "Languages",
// content: "JavaScript, TypeScript, SQL",
// },
// {
// heading: "Backend",
// content: "Node.js, Express.js, NestJS",
// },
// {
// heading: "Frontend",
// content: "React.js, Next.js",
// },
// {
// heading: "Styling",
// content: "HTML, CSS, Tailwind CSS",
// },
// {
// heading: "Databases",
// content: "MongoDB, PostgreSQL, MySQL, SQL Server",
// },
// {
// heading: "Concepts",
// content: "REST APIs, MVC, OOP, SOLID, Design Patterns",
// },
// {
// heading: "DevOps",
// content: "Docker, Git, GitHub, CI/CD",
// },
// ],
// },
// // {
// // icon: GraduationCap,
// // title: 'Education',
// // items: [
// // "Bachelor's Degree in Computer Science",
// // 'Zagazig University – Faculty of Engineering',
// // ]
// // },
// {
// icon: Briefcase,
// title: "Experience",
// items: [
// {
// role: "Backend Developer",
// company: "Pitches Booking Startup (Yalla Play)",
// location: "Remote",
// responsibilities: [
// "Led backend architecture of a sports pitch booking platform built to scale to 500+ concurrent users using NestJS with a layered Controller–Service–Repository architecture.",
// "Designed the PostgreSQL database schema from scratch, covering users, pitches, schedules, bookings, and payments with proper normalization, indexing, Prisma ORM, and Neon.",
// "Built a dynamic slot generation engine that computes available time slots in real time from schedule rules, eliminating the need for a dedicated slots table.",
// "Engineered a secure authentication system using JWT with token blacklisting and implemented global RBAC using APP_GUARD and a custom Public decorator.",
// "Optimized high-traffic booking endpoints to achieve sub-100ms response times under simulated 500-user load through query optimization and indexing.",
// "Documented APIs with Swagger UI and collaborated in an Agile environment through sprint planning, architecture discussions, and peer code reviews.",
// ],
// },
// ],
// }
// ]

// const tools = [
// { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" },
// { name: "React.js", icon: "https://cdn.simpleicons.org/react" },
// { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs" },
// { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
// { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" },
// { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript" },
// { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
// { name: "Redux", icon: "https://cdn.simpleicons.org/redux" },
// ]

// const About = () => {
// return (
// <motion.section
// id="about"
// initial={{ opacity: 0, y: 40 }}
// whileInView={{ opacity: 1, y: 0 }}
// transition={{ duration: 0.8 }}
// viewport={{ once: true }}
// className="w-full px-[12%] py-20 bg-white"
// >
// 
// {/* Header */}
// 
// <motion.p
// initial={{ opacity: 0 }}
// whileInView={{ opacity: 1 }}
// transition={{ delay: 0.2 }}
// className="text-sm sm:text-base font-semibold uppercase tracking-wide mb-2 mt-10 sm:mt-0 text-gray-600"
// >
// Introduction
// </motion.p>
// <motion.h1
// initial={{ opacity: 0, y: 20 }}
// whileInView={{ opacity: 1, y: 0 }}
// transition={{ delay: 0.3 }}
// className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900"
// >
// About Me
// </motion.h1>
// 

// {/* Introduction */}
// <motion.div
// initial={{ opacity: 0, y: 20 }}
// whileInView={{ opacity: 1, y: 0 }}
// transition={{ delay: 0.4 }}
// className="max-w-3xl mx-auto mb-16"
// >
// 
// I'm a Full Stack Developer passionate about building reliable, secure, and scalable web applications. My experience includes designing backend architectures with Node.js and NestJS, developing RESTful APIs, optimizing PostgreSQL, MySQL, and MongoDB databases, and creating responsive frontend experiences with React and Next.js. 
// </motion.div>
// {/* Info Cards */}
// 
// {infoList.map(({ icon: Icon, title, items }, idx) => (
// <motion.div
// key={idx}
// initial={{ opacity: 0, y: 30 }}
// whileInView={{ opacity: 1, y: 0 }}
// transition={{ delay: 0.1 * idx, duration: 0.5 }}
// viewport={{ once: true }}
// className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 
// hover:border-gray-400 hover:shadow-xl hover:-translate-y-2
// transition-all duration-300 flex flex-col h-full"
// >
// {/* Icon & Title */}
// 
// 
// 
// 
// {title} 
// 
// {/* Content */}
// 
// {title === "Experience" ? (
// items.map((exp, i) => (
// 
// 
// {exp.role}
// 

// 
// {exp.company} | {exp.location}
// 

// 
// {exp.responsibilities.map((item, idx) => (
// 
// {item}
// 
// ))}
// 
// 
// ))
// ) : (
// 
// {items.map((item, i) => (
// 
// {typeof item === "string" ? (
// {item} 
// ) : (
// <>
// 
// {item.heading}
// 
// {item.content} 
// </>
// )}
// 
// ))}
//)}
// 
// </motion.div>
// ))}
// 
// {/* Tools Section */}
// <motion.div
// initial={{ opacity: 0, y: 20 }}
// whileInView={{ opacity: 1, y: 0 }}
// transition={{ delay: 0.5 }}
// viewport={{ once: true }}
// className="max-w-4xl mx-auto"
// >
// 
// Tools I Use
// 
// 
// {tools.map(({ icon, name }, idx) => (
// <motion.div
// key={idx}
// initial={{ opacity: 0, scale: 0.8 }}
// whileInView={{ opacity: 1, scale: 1 }}
// transition={{ delay: 0.05 * idx }}
// viewport={{ once: true }}
// whileHover={{ scale: 1.05, y: -2 }}
// className="group relative"
// >
// 
// 
// 

// {/* Tooltip */}
// 
// 
// {name}
// 
// 
// </motion.div>
// ))}
// 
// </motion.div>
// 
// </motion.section>
// )
// }

// export default About
"use client"

import { motion } from 'motion/react'
import { Code, Briefcase, ChevronDown, ChevronUp } from 'lucide-react'
import React, { useState } from 'react'

const skillsData = {
 "Software Engineering": ["SOLID", "OOP", "Data Structures & Algorithms", "Design Patterns", "Clean Code", "Refactoring", "Problem Solving"],
 "System Design & Architecture": ["Layered Architecture", "MVC", "Modular Monolith", "Controller-Service-Repository Pattern", "RESTful API Design", "Scalability", "Performance Optimization", "Caching Fundamentals", "Asynchronous Processing"],
 "Frameworks & Libraries": ["NestJS", "Express.js", "ASP.NET Core", "React.js", "Next.js", "Redux"],
 "Programming Languages": ["TypeScript", "JavaScript (ES6+)", "C#", "C++", "SQL"],
 "Databases & Data Access": ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "Mongoose", "Database Schema Design", "Relationships", "Indexing", "Query Optimization", "Transactions"],
 "API Development & Integration": ["REST APIs", "API Versioning", "Pagination", "Filtering & Sorting", "DTOs", "Request Validation", "Error Handling", "Swagger", "WebSockets", "Third-Party API"],
 "Security & Authentication": ["JWT", "OAuth 2.0", "Role-Based Access Control", "Authentication & Authorization", "Password Hashing (Bcrypt, argon2)", "Input Validation", "Rate Limiting", "CORS", "Secure Configuration"],
 "DevOps & Tools": ["Git", "GitHub", "Docker", "Docker Compose", "CI/CD Fundamentals", "Environment Configuration", "Linux Fundamentals", "Postman", "npm", "Database Migrations", "Application Logging"],
 "Software Development Practices": ["Agile / Scrum", "Git Branching Strategies", "Code Documentation", "Requirements Analysis", "Feature Implementation", "Maintainable Code", "Technical Documentation"]
}

const experienceData = [
 {
 role: "Software Engineer (Backend)",
 company: "Reqoda",
 location: "Remote",
 period: "Feb 2026 - Nov 2026",
 responsibilities: [
 "Re-architected a single-merchant modular monolith POS backend for multi-tenant operation, rebuilding the data layer and authorization guards around strict tenant-level isolation.",
 "Modeled PostgreSQL schemas with Prisma for products, barcode indexing, ledger-based stock adjustments, multi-cart sessions, and transactional invoicing.",
 "Implemented JWT authentication with tenant-scoped RBAC guards and documented all REST endpoints with Swagger.",
 "Load-tested high-concurrency cart and checkout flows with Grafana k6, cutting endpoint latency from 1,179ms to under 15ms.",
 ],
 },
 {
 role: "Software Engineer (Backend Developer)",
 company: "Pitches Booking Startup (Yalla Play)",
 location: "Remote",
 period: "Jun 2025 - Jan 2026",
 responsibilities: [
 "Architected the backend of a booking platform built to scale to 500+ concurrent users, using NestJS with a layered Controller-Service-Repository structure to isolate transport, business logic, and data access.",
 "Designed the PostgreSQL schema from scratch (users, pitches, schedules, bookings, payments) with normalization and indexing aligned to access patterns, using Prisma ORM on Neon cloud.",
 "Optimized high-traffic booking endpoints to sub-100ms response times under a simulated 500-user load via query analysis and targeted indexing.",
 "Documented all APIs with Swagger UI as the contract for consumers, and contributed to sprint planning, architecture reviews, and peer code reviews.",
 ],
 },
]

const tools = [
 { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" },
 { name: "React.js", icon: "https://cdn.simpleicons.org/react" },
 { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs" },
 { name: "NestJS", icon: "https://cdn.simpleicons.org/nestjs" },
 { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript" },
 { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql" },
 { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
 { name: "Docker", icon: "https://cdn.simpleicons.org/docker" },
]

const SkillsCard = () => {
 const [isExpanded, setIsExpanded] = useState(false);
 const categories = Object.keys(skillsData);
 const previewCategories = categories.slice(0, 3);

 return (
 <motion.div
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.1, duration: 0.5 }}
 viewport={{ once: true }}
 className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 
 hover:border-gray-400 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
 >
 
 
 
 
 Skills 
 
 
 {(isExpanded ? categories : previewCategories).map((category) => (
 
 {category} 
 
 {skillsData[category].map((skill) => (
 
 {skill}
 
 ))}
 
 
 ))}
 
  setIsExpanded(!isExpanded)}
 className="mt-6 flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors duration-200 border border-gray-200"
 >
 {isExpanded ? (
 <>
 Show Less 
 </>
 ) : (
 <>
 Show All Skills 
 </>
 )}
 
 </motion.div>
 );
};

const ExperienceCard = () => {
 const [isExpanded, setIsExpanded] = useState(false);

 return (
 <motion.div
 initial={{ opacity: 0, y: 30 }}
 whileInView={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.2, duration: 0.5 }}
 viewport={{ once: true }}
 className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 
 hover:border-gray-400 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
 >
 
 
 
 
 Experience 
 
 
 {experienceData.map((exp, i) => (
 
 
 {exp.role}
 
 
 {exp.company} | {exp.location} | {exp.period}
 
 <ul className={"list-disc pl-5 space-y-2 transition-all duration-300 " + (isExpanded ? "max-h-full" : "max-h-48 overflow-hidden")}>
 {exp.responsibilities.map((item, idx) => (
 
 {item}
 
 ))}
 
 {!isExpanded && exp.responsibilities.length > 2 && (
 
 )}
 
 ))}
 
  setIsExpanded(!isExpanded)}
 className="mt-6 flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors duration-200 border border-gray-200"
 >
 {isExpanded ? (
 <>
 Show Less 
 </>
 ) : (
 <>
 Read More 
 </>
 )}
 
 </motion.div>
 );
};

const About = () => {
 return (
 <motion.section
 id="about"
 initial={{ opacity: 0, y: 40 }}
 whileInView={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.8 }}
 viewport={{ once: true }}
 className="w-full px-[12%] py-20 bg-white"
 >
 
 {/* Header */}
 
 <motion.p
 initial={{ opacity: 0 }}
 whileInView={{ opacity: 1 }}
 transition={{ delay: 0.2 }}
 viewport={{ once: true }}
 className="text-sm sm:text-base font-semibold uppercase tracking-wide mb-2 mt-10 sm:mt-0 text-gray-600"
 >
 Introduction
 </motion.p>
 <motion.h1
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.3 }}
 viewport={{ once: true }}
 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900"
 >
 About Me
 </motion.h1>
 

 {/* Introduction */}
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.4 }}
 viewport={{ once: true }}
 className="max-w-3xl mx-auto mb-16"
 >
 
 I'm a Software Developer passionate about building reliable, secure, and scalable web applications. With a Bachelor's Degree in Computer Science from Zagazig University – Faculty of Engineering, I combine strong academic foundations with hands-on experience to deliver high-quality software solutions.
 
 </motion.div>

 {/* Info Cards */}
 
 
 
 

 {/* Tools Section */}
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 transition={{ delay: 0.5 }}
 viewport={{ once: true }}
 className="max-w-4xl mx-auto"
 >
 
 Tech Stack
 
 
 {tools.map(({ icon, name }, idx) => (
 <motion.div
 key={idx}
 initial={{ opacity: 0, scale: 0.8 }}
 whileInView={{ opacity: 1, scale: 1 }}
 transition={{ delay: 0.05 * idx }}
 viewport={{ once: true }}
 whileHover={{ scale: 1.1, y: -4 }}
 whileTap={{ scale: 0.95 }}
 className="group relative"
 >
 
 
 

 {/* Tooltip */}
 
 
 {name}
 
 
 </motion.div>
 ))}
 
 </motion.div>
 
 </motion.section>
 )
}

export default About
