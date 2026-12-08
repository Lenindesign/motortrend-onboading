import React from 'react';
import { Link } from 'react-router-dom';
import './PollVehicleComparison.css';

type PollOptionId = 'bronco' | 'wrangler';
type PollState = {
  storageKey: string;
  votes: Record<PollOptionId, number>;
  selectedOption: PollOptionId | null;
};

const seedVotes: Record<PollOptionId, number> = { bronco: 692, wrangler: 592 };
const pollDate = new Date().toISOString().slice(0, 10);
const pollStorageKey = `motortrend-poll-${pollDate}`;

const readPollState = (): PollState => {
  try {
    const votes = localStorage.getItem(pollStorageKey);
    const selectedOption = localStorage.getItem(`${pollStorageKey}-vote`);
    return {
      storageKey: pollStorageKey,
      votes: votes ? { ...seedVotes, ...JSON.parse(votes) } : seedVotes,
      selectedOption: selectedOption === 'bronco' || selectedOption === 'wrangler' ? selectedOption : null,
    };
  } catch {
    return { storageKey: pollStorageKey, votes: seedVotes, selectedOption: null };
  }
};

const comparisonVehicles = [
  {
    id: 'bronco' as PollOptionId,
    year: '2025',
    make: 'Ford',
    model: 'Bronco',
    image: 'https://www.motortrend.com/files/674e2b7efe24400008290ba0/003-2025-ford-bronco-free-wheeling.jpg',
    imageAlt: '2025 Ford Bronco on a trail',
    rating: '8.2',
    msrp: '$41,990–$77,630',
    powertrain: 'Gasoline',
    mpg: '18 / 22',
  },
  {
    id: 'wrangler' as PollOptionId,
    year: '2025',
    make: 'Jeep',
    model: 'Wrangler',
    image: 'https://www.motortrend.com/files/67bcc6dd6cace60008cb8ca2/023-2025-jeep-wrangler-willys-4xe.jpg',
    imageAlt: '2025 Jeep Wrangler on a trail',
    rating: '8.2',
    msrp: '$34,090–$101,990',
    powertrain: 'Gasoline / plug-in hybrid',
    mpg: '18 / 23',
  },
];

export const PollVehicleComparison: React.FC = () => {
  const [pollState, setPollState] = React.useState<PollState>(readPollState);

  React.useEffect(() => {
    const syncPoll = (event: Event) => {
      const update = (event as CustomEvent<PollState>).detail;
      if (update?.storageKey !== pollStorageKey) return;
      setPollState(update);
    };

    window.addEventListener('motortrend-poll-update', syncPoll);
    return () => window.removeEventListener('motortrend-poll-update', syncPoll);
  }, []);

  const totalVotes = Object.values(pollState.votes).reduce((sum, votes) => sum + votes, 0);
  const percentageFor = (optionId: PollOptionId) => Math.round((pollState.votes[optionId] / totalVotes) * 100);
  const leader: PollOptionId = percentageFor('bronco') >= percentageFor('wrangler') ? 'bronco' : 'wrangler';
  const leaderVehicle = comparisonVehicles.find((vehicle) => vehicle.id === leader)!;
  const selectedVehicle = comparisonVehicles.find((vehicle) => vehicle.id === pollState.selectedOption);

  return (
  <section className="poll-vehicle-comparison" aria-labelledby="poll-vehicle-comparison-title">
    <header className="poll-vehicle-comparison__heading">
      <div className="poll-vehicle-comparison__heading-copy">
        <p>Vehicle comparison</p>
        <h2 id="poll-vehicle-comparison-title">Compare the contenders</h2>
        <span>See how the Bronco and Wrangler stack up beyond the vote.</span>
      </div>
      <div className="poll-vehicle-comparison__sponsor" aria-label="Presented by AutoZone">
        <span>Presented by</span>
        <img src="/images/autozone-sponsor.png" alt="AutoZone" />
      </div>
    </header>

    <div className="poll-vehicle-comparison__grid">
      <span className="poll-vehicle-comparison__versus" aria-hidden="true"><span>VS</span></span>
      {comparisonVehicles.map((vehicle) => {
        const vehicleUrl = `/vehicles/${vehicle.year}/${vehicle.make}/${vehicle.model}`;

        return (
          <article className={`poll-vehicle-card ${pollState.selectedOption === vehicle.id ? 'poll-vehicle-card--selected' : ''}`} key={vehicle.id}>
            <Link className="poll-vehicle-card__photo" to={vehicleUrl} aria-label={`View ${vehicle.year} ${vehicle.make} ${vehicle.model}`}>
              <img src={vehicle.image} alt={vehicle.imageAlt} loading="lazy" />
              {pollState.selectedOption === vehicle.id && <span className="poll-vehicle-card__pick-banner">Your Pick</span>}
              <span className="poll-vehicle-card__photo-label">{vehicle.year} {vehicle.make} {vehicle.model}</span>
            </Link>
            <div className="poll-vehicle-card__body">
              <div className="poll-vehicle-card__title-row">
                <span className="poll-vehicle-card__rating-label">MotorTrend rating</span>
                <div className="poll-vehicle-card__rating" aria-label={`MotorTrend rating ${vehicle.rating} out of 10`}>
                  <strong>{vehicle.rating}</strong><span>/10</span>
                </div>
              </div>
              <dl className="poll-vehicle-card__specs">
                <div><dt>MSRP</dt><dd>{vehicle.msrp}</dd></div>
                <div><dt>Powertrain</dt><dd>{vehicle.powertrain}</dd></div>
                <div><dt>MPG (City/Hwy)</dt><dd>{vehicle.mpg}</dd></div>
              </dl>
              {pollState.selectedOption ? (
                <>
                <div
                  className={`poll-vehicle-card__result-bar ${pollState.selectedOption === vehicle.id ? 'poll-vehicle-card__result-bar--selected' : ''}`}
                  aria-label={`${percentageFor(vehicle.id)} percent of votes, ${(pollState.votes[vehicle.id] || 0).toLocaleString()} votes`}
                >
                  <span className="poll-vehicle-card__result-fill" style={{ width: `${percentageFor(vehicle.id)}%` }}>
                    <strong>{percentageFor(vehicle.id)}%</strong>
                  </span>
                </div>
                <Link className="poll-vehicle-card__details-link" to={vehicleUrl}>
                  View {vehicle.year} {vehicle.make} {vehicle.model}
                </Link>
                </>
              ) : (
                <button
                  className="poll-vehicle-card__vote"
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('motortrend-poll-vote-request', { detail: vehicle.id }))}
                >
                  Vote for the {vehicle.make} {vehicle.model}
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
    {pollState.selectedOption && selectedVehicle && (
      <footer className="poll-vehicle-comparison__footer">
        <p role="status" aria-live="polite">
          You voted for the {selectedVehicle.model}. {leaderVehicle.model} leads {percentageFor(leader)} to {percentageFor(leader === 'bronco' ? 'wrangler' : 'bronco')} percent.
        </p>
        <div className="poll-vehicle-comparison__footer-meta">
          <span>{totalVotes.toLocaleString()} votes</span>
          <button
            className="poll-vehicle-comparison__reset"
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('motortrend-poll-reset-request'))}
          >
            Reset demo poll
          </button>
        </div>
      </footer>
    )}
  </section>
  );
};
