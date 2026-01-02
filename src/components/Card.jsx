import React from "react";
import { Bookmark } from "lucide-react";

const Card = ({
  company,
  logo,
  role,
  type,
  level,
  pay,
  location,
  posted,
}) => {
  return (
    <div className="card">
      {/* TOP */}
      <div className="top">
        <img src={logo} alt={company} />
        <button>
          Save <Bookmark size={16} strokeWidth={1.5} />
        </button>
      </div>

      {/* CENTER */}
      <div className="center">
        <h3>
          {company} <span>· {posted}</span>
        </h3>

        <h2>{role}</h2>

        <div className="meta">
          <h4>{type}</h4>
          <h4>{level}</h4>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bottom">
        <p>
          {pay} <br />
          {location}
        </p>
        <button>Apply Now</button>
      </div>
    </div>
  );
};

export default Card;
