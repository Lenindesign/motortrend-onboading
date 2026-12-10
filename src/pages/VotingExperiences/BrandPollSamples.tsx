import React from 'react';
import { VehicleMatchupCard } from '../../components/VehicleMatchupCard/VehicleMatchupCard';
import motortrendLogo from '../../assets/images/motortrend-logo.png';
import elleLogo from '../../assets/brands/elle.svg';
import delishLogo from '../../assets/brands/delish.svg';
import { pollBrandTokens } from '../../design-system/tokens/pollBrands';

type SampleOption = {
  id: string;
  title: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  imageTransform?: string;
  specs: { label: string; value: string }[];
  percent: number;
  votes: number;
};

type SampleConfig = {
  id: keyof typeof pollBrandTokens;
  brand: string;
  context: string;
  format: string;
  question: string;
  options: [SampleOption, SampleOption];
  note: string;
  sourceHref?: string;
  sourceLabel?: string;
};

const samples: SampleConfig[] = [
  {
    id: 'motortrend',
    brand: 'MotorTrend',
    context: 'Model page',
    format: 'Two vehicle choices',
    question: 'Which would you take off-road?',
    options: [
      {
        id: 'bronco', title: '2025 Ford Bronco', eyebrow: 'Ford',
        image: 'https://www.motortrend.com/files/674e2b7efe24400008290ba0/003-2025-ford-bronco-free-wheeling.jpg',
        imageAlt: 'Ford Bronco driving on a desert trail',
        specs: [{ label: 'Rating', value: '8.2 / 10' }, { label: 'MSRP', value: '$41,990–$77,630' }, { label: 'MPG', value: '18 / 22' }],
        percent: 54, votes: 692,
      },
      {
        id: 'wrangler', title: '2025 Jeep Wrangler', eyebrow: 'Jeep',
        image: 'https://www.motortrend.com/files/67bcc6dd6cace60008cb8ca2/023-2025-jeep-wrangler-willys-4xe.jpg',
        imageAlt: 'Jeep Wrangler on a rocky trail',
        specs: [{ label: 'Rating', value: '8.2 / 10' }, { label: 'MSRP', value: '$34,090–$101,990' }, { label: 'MPG', value: '18 / 23' }],
        percent: 46, votes: 593,
      },
    ],
    note: 'Use vehicle photography for fast recognition; keep the specs readers need to compare.',
  },
  {
    id: 'elle',
    brand: 'ELLE',
    context: 'Style article',
    format: 'Two looks',
    question: 'Which fall trend would you try first?',
    sourceHref: 'https://www.elle.com/fashion/shopping/a73393083/fall-2026-fashion-trends/',
    sourceLabel: 'See ELLE’s fall 2026 fashion trends',
    options: [
      {
        id: 'coat', title: 'Modern Tailoring', eyebrow: 'Runway trend',
        image: 'https://hips.hearstapps.com/hmg-prod/images/a5d81a94-92b6-4548-877d-1f4352e6e4bd.jpg?crop=1xw%3A1xh%3Bcenter%2Ctop&resize=980%3A%2A',
        imageAlt: 'Modern tailored runway look featured in ELLE’s fall 2026 fashion trends',
        specs: [{ label: 'Look', value: 'Modern tailoring' }, { label: 'Season', value: 'Fall 2026' }, { label: 'Source', value: 'Runway report' }], percent: 31, votes: 310,
      },
      {
        id: 'romantic', title: 'The New Romantic', eyebrow: 'Runway trend',
        image: 'https://hips.hearstapps.com/hmg-prod/images/927f17e4-2a60-44dc-ac72-8c821eda0c4b.jpg?crop=1xw%3A1xh%3Bcenter%2Ctop&resize=980%3A%2A',
        imageAlt: 'Romantic flowing runway look featured in ELLE’s fall 2026 fashion trends',
        specs: [{ label: 'Look', value: 'Soft, flowing layers' }, { label: 'Season', value: 'Fall 2026' }, { label: 'Source', value: 'Runway report' }], percent: 69, votes: 690,
      },
    ],
    note: 'A quick editorial choice lets readers weigh in while browsing the story.',
  },
  {
    id: 'delish',
    brand: 'Delish',
    context: 'Recipe article',
    format: 'Two weeknight dishes',
    question: 'Which dinner should we make weeknight-friendly?',
    sourceHref: 'https://www.delish.com/cooking/recipe-ideas/a74569069/december-dinner-recipes/',
    sourceLabel: 'See Delish’s weeknight dinner roundup',
    options: [
      {
        id: 'poulet', title: 'Poulet Basquaise', eyebrow: 'One-pan dinner',
        image: 'https://hips.hearstapps.com/hmg-prod/images/61f9bdc7-f31c-4479-a33d-91502ba6561f.jpg?crop=0.999691453255xw%3A1xh%3Bcenter%2Ctop',
        imageAlt: 'Poulet Basquaise, a chicken and pepper dish from Delish’s December dinner roundup',
        specs: [{ label: 'Prep', value: '20 min' }, { label: 'Total', value: '1 hr 30 min' }, { label: 'Serves', value: '4' }], percent: 28, votes: 280,
      },
      {
        id: 'lasagna', title: 'Lasagna Alla Vodka Skillet', eyebrow: 'Weeknight favorite',
        image: 'https://hips.hearstapps.com/hmg-prod/images/cdbb025d-4e6b-4f47-8f30-9eeccc48c320.jpg?crop=0.999483604441xw%3A1xh%3Bcenter%2Ctop',
        imageAlt: 'Lasagna alla vodka skillet from Delish’s December dinner roundup',
        specs: [{ label: 'Prep', value: '10 min' }, { label: 'Total', value: '45 min' }, { label: 'Serves', value: '6' }], percent: 72, votes: 720,
      },
    ],
    note: 'A simple vote gives the editors a signal about which recipe readers want next.',
  },
];

type TextOption = { id: string; label: string; percent: number };
type TextPollConfig = {
  id: keyof typeof pollBrandTokens;
  brand: string;
  context: string;
  format: string;
  question: string;
  options: TextOption[];
  totalVotes: number;
};

const textPolls: TextPollConfig[] = [
  {
    id: 'motortrend', brand: 'MotorTrend', context: 'Model page', format: 'Four feature choices',
    question: 'Which Bronco feature matters most to you?', totalVotes: 1840,
    options: [
      { id: 'doors', label: 'Removable doors and roof', percent: 34 },
      { id: 'suspension', label: 'HOSS off-road suspension', percent: 27 },
      { id: 'modes', label: 'G.O.A.T. Modes', percent: 23 },
      { id: 'sasquatch', label: 'Available Sasquatch package', percent: 16 },
    ],
  },
  {
    id: 'elle', brand: 'ELLE', context: 'Style article', format: 'Four text choices',
    question: 'Which fall trend would you try first?', totalVotes: 1000,
    options: [
      { id: 'coats', label: 'Tailored coats', percent: 31 },
      { id: 'knits', label: 'Chunky knits', percent: 39 },
      { id: 'denim', label: 'Dark denim', percent: 19 },
      { id: 'boots', label: 'Statement boots', percent: 11 },
    ],
  },
  {
    id: 'delish', brand: 'Delish', context: 'Recipe article', format: 'Three dish choices',
    question: 'Which comfort food should we make next?', totalVotes: 1000,
    options: [
      { id: 'lasagna', label: 'Lasagna', percent: 28 },
      { id: 'pot-pie', label: 'Pot pie', percent: 23 },
      { id: 'enchiladas', label: 'Enchiladas', percent: 49 },
    ],
  },
];

const logos = { motortrend: motortrendLogo, elle: elleLogo, delish: delishLogo };

const BrandPollCard: React.FC<{ sample: SampleConfig }> = ({ sample }) => {
  const [choice, setChoice] = React.useState<string | null>(null);
  const [hasVoted, setHasVoted] = React.useState(false);
  const theme = pollBrandTokens[sample.id];
  const selectedOption = sample.options.find((option) => option.id === choice);
  const leader = sample.options.reduce((current, option) => option.percent > current.percent ? option : current);
  const totalVotes = sample.options.reduce((total, option) => total + option.votes, 0);

  const themeStyle = {
    '--brand-poll-primary': theme.primary,
    '--brand-poll-selected': theme.selectedSurface,
    '--brand-poll-headline-font': theme.headlineFont,
    '--brand-poll-body-font': theme.bodyFont,
    '--brand-poll-button-radius': 'buttonRadius' in theme ? theme.buttonRadius : 'var(--border-radius-sm)',
    '--brand-poll-button-tracking': 'buttonTracking' in theme ? theme.buttonTracking : 'normal',
    '--brand-poll-button-weight': 'buttonWeight' in theme ? theme.buttonWeight : 'var(--font-weight-bold)',
  } as React.CSSProperties;

  return (
    <article className={`brand-poll brand-poll--${sample.id}`} style={themeStyle}>
      <header className="brand-poll__brand-header">
        <img className={`brand-poll__logo brand-poll__logo--${sample.id}`} src={logos[sample.id]} alt={`${sample.brand} logo`} />
        <p>{sample.context} <span aria-hidden="true">/</span> {sample.format}</p>
      </header>

      <h3 className="brand-poll__question">{sample.question}</h3>
      <p className="brand-poll__prompt">Pick one · Results after voting</p>

      <div className="poll-vehicle-comparison__grid brand-poll__matchup">
        <span className="poll-vehicle-comparison__versus" aria-hidden="true"><span>VS</span></span>
        {sample.options.map((option) => {
          const selected = hasVoted && choice === option.id;
          return (
            <VehicleMatchupCard
              key={option.id}
              className="brand-poll__contender"
              title={option.title}
              photoEyebrow={option.eyebrow}
              image={option.image}
              imageAlt={option.imageAlt}
              imageTransform={option.imageTransform}
              selected={selected}
              bannerLabel={selected ? 'Your Pick' : undefined}
              specs={option.specs}
              result={hasVoted ? { percent: option.percent, votes: option.votes } : undefined}
              onVote={!hasVoted ? () => { setChoice(option.id); setHasVoted(true); } : undefined}
              voteLabel={`Vote ${option.title}`}
            />
          );
        })}
      </div>

      {hasVoted && selectedOption ? (
        <footer className="brand-poll__footer" role="status" aria-live="polite">
          <p>You voted for <strong>{selectedOption.title}</strong>. {leader.title} leads {leader.percent}% to {100 - leader.percent}%.</p>
          <span>{totalVotes.toLocaleString()} votes</span>
        </footer>
      ) : (
        <p className="brand-poll__note">{sample.note}</p>
      )}
      {sample.sourceHref && sample.sourceLabel && <a className="brand-poll__source" href={sample.sourceHref} target="_blank" rel="noreferrer">{sample.sourceLabel}</a>}
    </article>
  );
};

const BrandTextPollCard: React.FC<{ sample: TextPollConfig }> = ({ sample }) => {
  const [choice, setChoice] = React.useState<string | null>(null);
  const [hasVoted, setHasVoted] = React.useState(false);
  const theme = pollBrandTokens[sample.id];
  const selectedOption = sample.options.find((option) => option.id === choice);
  const themeStyle = {
    '--brand-poll-primary': theme.primary,
    '--brand-poll-selected': theme.selectedSurface,
    '--brand-poll-headline-font': theme.headlineFont,
    '--brand-poll-body-font': theme.bodyFont,
    '--brand-poll-button-radius': 'buttonRadius' in theme ? theme.buttonRadius : 'var(--border-radius-sm)',
    '--brand-poll-button-tracking': 'buttonTracking' in theme ? theme.buttonTracking : 'normal',
    '--brand-poll-button-weight': 'buttonWeight' in theme ? theme.buttonWeight : 'var(--font-weight-bold)',
  } as React.CSSProperties;

  return (
    <article className={`brand-poll brand-poll--${sample.id} brand-poll--text`} style={themeStyle}>
      <header className="brand-poll__brand-header">
        <img className={`brand-poll__logo brand-poll__logo--${sample.id}`} src={logos[sample.id]} alt={`${sample.brand} logo`} />
        <p>{sample.context} <span aria-hidden="true">/</span> {sample.format}</p>
      </header>
      <h3 className="brand-poll__question">{sample.question}</h3>
      <p className="brand-poll__prompt">Before voting <span aria-hidden="true">/</span> Pick one</p>

      <fieldset className="brand-poll__text-options" disabled={hasVoted}>
        <legend className="brand-poll__visually-hidden">Choose one answer</legend>
        {sample.options.map((option) => {
          const isSelected = choice === option.id;
          return (
            <label className={`brand-poll__text-option${isSelected ? ' is-selected' : ''}${hasVoted ? ' has-results' : ''}${hasVoted && isSelected ? ' is-vote' : ''}`} key={option.id}>
              <input type="radio" name={`text-poll-${sample.id}`} value={option.id} checked={isSelected} onChange={() => setChoice(option.id)} />
              <span className="brand-poll__text-option-copy">
                <span className="brand-poll__radio" aria-hidden="true" />
                <span className="brand-poll__text-option-label">{option.label}{hasVoted && isSelected && <strong> <span aria-hidden="true">|</span> Your vote</strong>}</span>
                {hasVoted && <strong className="brand-poll__text-option-percent">{option.percent}%</strong>}
              </span>
              {hasVoted && <span className="brand-poll__text-option-track" aria-hidden="true"><span style={{ width: `${option.percent}%` }} /></span>}
            </label>
          );
        })}
      </fieldset>

      {!hasVoted ? (
        <button className="brand-poll__submit" type="button" disabled={!choice} onClick={() => setHasVoted(true)}>Vote</button>
      ) : (
        <p className="brand-poll__text-status" role="status" aria-live="polite">
          {selectedOption ? <>You voted for <strong>{selectedOption.label}.</strong> </> : null}
          {sample.totalVotes.toLocaleString()} votes · Sample results
        </p>
      )}
    </article>
  );
};

export const BrandPollSamples: React.FC = () => (
  <section className="brand-poll-showcase" aria-labelledby="brand-poll-showcase-title">
    <header className="brand-poll-showcase__heading">
      <div>
        <p className="brand-poll-showcase__eyebrow">One poll pattern · three brand expressions</p>
        <h2 id="brand-poll-showcase-title">One poll pattern, three ways to use it</h2>
        <p>Embedded in the story. Pick one answer, then see how other readers voted.</p>
      </div>
      <span className="brand-poll-showcase__label">Concept sketches</span>
    </header>

    <div className="brand-poll-showcase__grid">
      {samples.map((sample) => <BrandPollCard key={sample.id} sample={sample} />)}
    </div>

    <section className="brand-poll-showcase__text-set" aria-labelledby="brand-poll-text-title">
      <header>
        <p className="brand-poll-showcase__eyebrow">Second pattern · no photography</p>
        <h3 id="brand-poll-text-title">When the answer is the story, use a simple text choice</h3>
        <p>More options fit naturally in a stacked list, while each publication keeps its own accent and type.</p>
      </header>
      <div className="brand-poll-showcase__grid brand-poll-showcase__grid--text">
        {textPolls.map((sample) => <BrandTextPollCard key={sample.id} sample={sample} />)}
      </div>
    </section>

    <footer className="brand-poll-showcase__discussion">
      <p className="brand-poll-showcase__eyebrow">MVP discussion</p>
      <h3>One shared matchup card, adapted to each publication’s content and brand tokens.</h3>
      <p>Vehicle specs suit MotorTrend; editorial attributes suit ELLE and Delish. The vote controls and result treatment stay consistent. Vote totals are sample data.</p>
      <small>MotorTrend source: existing Poll of the Day</small>
    </footer>
  </section>
);
