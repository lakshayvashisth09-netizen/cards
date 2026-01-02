import React from 'react';
import Card from "./components/Card";
import "./index.css";


const App = () => {
  const jobopening = [
  {
    id: 1,
    company: "Amazon",
    logo: "https://images.seeklogo.com/logo-png/40/1/amazon-icon-logo-png_seeklogo-405254.png",
    posted: "5 days ago",
    role: "Senior UI/UX Designer",
    type: "Part Time",
    level: "Senior Level",
    pay: "$120/hr",
    location: "Haryana, India",
  },
  {
    id: 2,
    company: "Google",
    logo: "https://img.freepik.com/premium-vector/google-logo_1273375-1572.jpg?w=1480",
    posted: "2 days ago",
    role: "Frontend Engineer",
    type: "Full Time",
    level: "Mid Level",
    pay: "$140/hr",
    location: "Bangalore, India",
  },
  {
    id: 3,
    company: "Meta",
    logo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?w=1480",
    posted: "1 week ago",
    role: "Product Designer",
    type: "Full Time",
    level: "Senior Level",
    pay: "$150/hr",
    location: "Remote",
  },
  {
    id: 4,
    company: "Apple",
    logo: "https://images.seeklogo.com/logo-png/27/1/apple-logo-png_seeklogo-272825.png",
    posted: "3 days ago",
    role: "iOS UI Engineer",
    type: "Contract",
    level: "Senior Level",
    pay: "$160/hr",
    location: "Hyderabad, India",
  },
  {
    id: 5,
    company: "Netflix",
    logo: "https://images.seeklogo.com/logo-png/25/1/netflix-logo-png_seeklogo-256429.png",
    posted: "6 days ago",
    role: "UX Researcher",
    type: "Full Time",
    level: "Mid Level",
    pay: "$145/hr",
    location: "Remote",
  },
  {
    id: 6,
    company: "Microsoft",
    logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAclBMVEXz8/PzUyWBvAYFpvD/ugjz9fb19Pbz+fr39fr69vPy9frzRQB5uAAAofD/tgDz2tTh6tHzTBfzmYWw0Xx8xfH70H3R5vP16dHz4+Dn7d3zPQDzk36sz3Td6/N0wvH7znX07d4AnvDzvLHK3qur1vL43qu/SIryAAABeUlEQVR4nO3cSW7CUBBFUdKY3pi+NTaQZP9bzCQ2kfhSRmUyOHcDpaOav15PkiT9KguvPdUPLyksots3xP5hHl3qg8VxEtvxNPi5NSyn0c0fv5gVk5fYFstWuHoNjpCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkLBb4XER2+QuLKfPEO5Py+BuzQbt8KNcxVYeEju72SC6+47wMLz0kLAkSX82Cq89NQ4vSwDP1Tq26rMhjr/qTWz1JUHcXvPgqlZYz6LbpYT5W2z5uhVuZu+xERISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEnYrjN4vvT57vzTbRnduT1120Y0egZ2WhfdkoCRJ/6xv7S5GMPm5T6AAAAAASUVORK5CYII=",
    posted: "4 days ago",
    role: "UI Engineer",
    type: "Full Time",
    level: "Senior Level",
    pay: "$135/hr",
    location: "Noida, India",
  },
  {
    id: 7,
    company: "Tesla",
    logo: "https://fabrikbrands.com/wp-content/uploads/Tesla-Logo-1-1155x770.png",
    posted: "1 day ago",
    role: "Product UI Designer",
    type: "Contract",
    level: "Senior Level",
    pay: "$170/hr",
    location: "Remote",
  },
  {
    id: 8,
    company: "Adobe",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/42/Adobe_Acrobat_DC_logo_2020.svg",
    posted: "3 days ago",
    role: "UX Designer",
    type: "Full Time",
    level: "Mid Level",
    pay: "$130/hr",
    location: "Bangalore, India",
  },
  {
    id: 9,
    company: "Spotify",
    logo: "https://s3-figma-hubfile-images-production.figma.com/hub/file/carousel/img/f335ac0034f2786263380b40d44d4614ccfb2c30",
    posted: "2 weeks ago",
    role: "Design Systems Engineer",
    type: "Full Time",
    level: "Senior Level",
    pay: "$155/hr",
    location: "Remote",
  },
  {
    id: 10,
    company: "Uber",
    logo: "https://images.seeklogo.com/logo-png/33/1/uber-logo-png_seeklogo-338872.png",
    posted: "5 days ago",
    role: "UI/UX Engineer",
    type: "Full Time",
    level: "Mid Level",
    pay: "$125/hr",
    location: "Gurgaon, India",
  },
];

  return (
    <div className="parent">
      {jobopening.map((job) => (
  <Card
    key={job.id}
    company={job.company}
    logo={job.logo}
    role={job.role}
    type={job.type}
    level={job.level}
    pay={job.pay}
    location={job.location}
    posted={job.posted}
  />
))}

    </div>
  );
};

export default App;