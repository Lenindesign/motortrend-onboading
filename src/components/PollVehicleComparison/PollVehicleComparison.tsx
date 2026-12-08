import React from 'react';
import { Link } from 'react-router-dom';
import './PollVehicleComparison.css';

const comparisonVehicles = [
  {
    id: 'bronco',
    year: '2025',
    make: 'Ford',
    model: 'Bronco',
    image: 'https://www.motortrend.com/files/674e2b7efe24400008290ba0/003-2025-ford-bronco-free-wheeling.jpg',
    imageAlt: '2025 Ford Bronco on a trail',
    rating: '8.2',
    msrp: '$41,990–$77,630',
    powertrain: 'Gasoline',
    drivetrain: '4×4',
  },
  {
    id: 'wrangler',
    year: '2025',
    make: 'Jeep',
    model: 'Wrangler',
    image: 'https://www.motortrend.com/files/67bcc6dd6cace60008cb8ca2/023-2025-jeep-wrangler-willys-4xe.jpg',
    imageAlt: '2025 Jeep Wrangler on a trail',
    rating: '8.2',
    msrp: '$34,090–$101,990',
    powertrain: 'Gasoline / plug-in hybrid',
    drivetrain: '4×4',
  },
];

export const PollVehicleComparison: React.FC = () => (
  <section className="poll-vehicle-comparison" aria-labelledby="poll-vehicle-comparison-title">
    <header className="poll-vehicle-comparison__heading">
      <p>Vehicle comparison</p>
      <h2 id="poll-vehicle-comparison-title">Compare the contenders</h2>
      <span>See how the Bronco and Wrangler stack up beyond the vote.</span>
    </header>

    <div className="poll-vehicle-comparison__grid">
      {comparisonVehicles.map((vehicle) => {
        const vehicleUrl = `/vehicles/${vehicle.year}/${vehicle.make}/${vehicle.model}`;

        return (
          <article className="poll-vehicle-card" key={vehicle.id}>
            <Link className="poll-vehicle-card__photo" to={vehicleUrl} aria-label={`View ${vehicle.year} ${vehicle.make} ${vehicle.model}`}>
              <img src={vehicle.image} alt={vehicle.imageAlt} loading="lazy" />
              <span>{vehicle.make}</span>
            </Link>
            <div className="poll-vehicle-card__body">
              <div className="poll-vehicle-card__title-row">
                <h3>{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                <div className="poll-vehicle-card__rating" aria-label={`MotorTrend rating ${vehicle.rating} out of 10`}>
                  <strong>{vehicle.rating}</strong><span>/10</span>
                </div>
              </div>
              <dl className="poll-vehicle-card__specs">
                <div><dt>MSRP</dt><dd>{vehicle.msrp}</dd></div>
                <div><dt>Powertrain</dt><dd>{vehicle.powertrain}</dd></div>
                <div><dt>Drivetrain</dt><dd>{vehicle.drivetrain}</dd></div>
              </dl>
              <Link className="poll-vehicle-card__link" to={vehicleUrl}>See full vehicle details</Link>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
