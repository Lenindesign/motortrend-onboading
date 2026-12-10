import React from 'react';
import { Link } from 'react-router-dom';
import './VehicleMatchupCard.css';

export type VehicleMatchupSpec = { label: string; value: string };

export type VehicleMatchupCardProps = {
  title: string;
  photoEyebrow?: string;
  image?: string;
  imageAlt?: string;
  imageTransform?: string;
  imageHref?: string;
  selected?: boolean;
  bannerLabel?: string;
  rating?: string;
  ratingLabel?: string;
  specs: VehicleMatchupSpec[];
  description?: string;
  result?: { percent: number; votes: number };
  onVote?: () => void;
  voteLabel?: string;
  ariaLabel?: string;
  detailsHref?: string;
  detailsLabel?: string;
  className?: string;
};

export const VehicleMatchupCard: React.FC<VehicleMatchupCardProps> = ({
  title,
  photoEyebrow,
  image,
  imageAlt = '',
  imageTransform,
  imageHref,
  selected = false,
  bannerLabel,
  rating,
  ratingLabel = 'MotorTrend rating',
  specs,
  description,
  result,
  onVote,
  voteLabel,
  ariaLabel,
  detailsHref,
  detailsLabel,
  className = '',
}) => {
  const photoContent = (
    <>
      {image ? <img src={image} alt={imageAlt} loading="lazy" style={imageTransform ? { transform: imageTransform } : undefined} /> : <span className="vehicle-matchup-card__photo-empty" aria-hidden="true" />}
      {bannerLabel && <span className="vehicle-matchup-card__pick-banner">{bannerLabel}</span>}
      <span className="vehicle-matchup-card__photo-label">
        {photoEyebrow && <span>{photoEyebrow}</span>}
        <strong>{title}</strong>
      </span>
    </>
  );

  return (
    <article className={`vehicle-matchup-card ${selected ? 'vehicle-matchup-card--selected' : ''} ${className}`.trim()}>
      {imageHref ? (
        <Link className="vehicle-matchup-card__photo" to={imageHref} aria-label={`View ${title}`}>
          {photoContent}
        </Link>
      ) : (
        <div className="vehicle-matchup-card__photo">
          {photoContent}
        </div>
      )}
      <div className="vehicle-matchup-card__body">
        {rating && (
          <div className="vehicle-matchup-card__title-row">
            <span className="vehicle-matchup-card__rating-label">{ratingLabel}</span>
            <div className="vehicle-matchup-card__rating" aria-label={`${ratingLabel} ${rating} out of 10`}>
              <strong>{rating}</strong><span>/10</span>
            </div>
          </div>
        )}
        <dl className="vehicle-matchup-card__specs">
          {specs.map((spec) => (
            <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
          ))}
        </dl>
        {description && <p className="vehicle-matchup-card__description">{description}</p>}
        {result ? (
          <>
            <div
              className={`vehicle-matchup-card__result-bar ${selected ? 'vehicle-matchup-card__result-bar--selected' : ''}`}
              aria-label={`${result.percent} percent of votes, ${result.votes.toLocaleString()} votes`}
            >
              <span className="vehicle-matchup-card__result-fill" style={{ width: `${result.percent}%` }}>
                <strong>{result.percent}%</strong>
              </span>
            </div>
            <div className="vehicle-matchup-card__result-meta"><small>{result.votes.toLocaleString()} votes</small></div>
            {detailsHref && (
              <Link className="vehicle-matchup-card__details-link" to={detailsHref}>
                {detailsLabel || `View ${title}`}
              </Link>
            )}
          </>
        ) : onVote ? (
          <button className="vehicle-matchup-card__vote" type="button" onClick={onVote} aria-label={ariaLabel}>
            {voteLabel || `Vote for ${title}`}
          </button>
        ) : null}
      </div>
    </article>
  );
};

export default VehicleMatchupCard;
