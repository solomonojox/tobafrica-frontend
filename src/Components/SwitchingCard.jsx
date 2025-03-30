/* eslint-disable react/prop-types */

import '../Styles/cardStyle.css';

const SwitchingCard = ({ title, image, description }) => {
  return (
    <div className="card-container">
      <div
        className="card-front"
        style={{ backgroundImage: `linear-gradient(to right, rgba(151, 15, 15, 0.3), rgba(14, 52, 219, 0.6)),url(${image})` }}
      >
        <div className="card-title">{title}</div>
      </div>
      <div className="card-back">
        <div className="card-content">
          <div className="card-title">{title}</div>
          <p>{description}</p>
          <button className="card-button">Learn More</button>
        </div>
      </div>
    </div>
  );
};

export default SwitchingCard;