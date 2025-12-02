import React from 'react';

// Data structure for the experience items
const experienceData = [
  {
    id: 1,
    title: '.NET Full Stack Development Course',
    duration: 'June 9, 2025 – Present',
    company: 'Naresh IT',
    bullets: [
      'Pursuing full stack development focusing on C#, ASP.NET Core, MVC, Web API, and SQL Server.',
      'Building hands-on projects and strengthening backend + frontend skills.',
      'Improving database design, LINQ, stored procedures, and Git/GitHub version control.',
    ],
  },
  {
    id: 2,
    title: 'Web Development Intern',
    duration: 'June 2023 – July 2023',
    company: 'Imagin Script Solutions Pvt Ltd, Amravati',
    bullets: [
      'Developed an Online Food Ordering System with a responsive interface.',
      'Improved UX by optimizing user flow and mobile-friendly design.',
      'Collaborated on code reviews and maintained Git repositories.',
    ],
  },
];

// Single Experience Card (Short + Centered)
const ExperienceCard = ({ item }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 text-center border-t-4 border-blue-600 transition duration-300 hover:shadow-2xl hover:scale-95">
      <h4 className="text-xl font-semibold text-gray-800">{item.title}</h4>
      <p className="text-blue-600 font-medium text-sm mt-1">{item.duration}</p>

      <p className="text-gray-600 italic mt-2 font-bold">{item.company}</p>

      <ul className="list-disc mx-auto text-left text-gray-600 space-y-1 text-sm mt-3 w-[90%]">
        {item.bullets.map((bullet, i) => (
          <li key={i}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-16 bg-gray-300">
      <div className="max-w-5xl mx-auto px-4">

        {/* Centered Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Experience</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>

        {/* Simple 2-column centered grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
          {experienceData.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
