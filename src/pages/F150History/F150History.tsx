import React, { useState } from 'react';
import { BookmarkSimple } from '@phosphor-icons/react';
import { BracketVotingV2 } from '../../components/BracketVotingV2/BracketVotingV2';
import './F150History.css';

type GenerationStory = {
  years: string;
  label: string;
  model: string;
  image: string;
  alt: string;
  changes: string[];
};

const generations: GenerationStory[] = [
  { years: '1948–1952', label: '1st-generation F-Series', model: '1948 Ford F-1', image: '/images/brackets/f-series/gen-1.jpg', alt: '1948 Ford F-1 pickup', changes: ['Introduced the F-Series name and Ford’s first postwar truck line.', 'Established the full-size pickup family that would later include the F-150.'] },
  { years: '1953–1956', label: '2nd-generation F-Series', model: '1955 Ford F-100', image: '/images/brackets/f-series/gen-2.jpg', alt: '1955 Ford F-100 pickup', changes: ['A ground-up redesign brought a new chassis and revised model names.', 'A wraparound windshield arrived for 1956.'] },
  { years: '1957–1960', label: '3rd-generation F-Series', model: '1960 Ford F-100', image: '/images/brackets/f-series/gen-3.jpg', alt: '1960 Ford F-100 pickup', changes: ['The front end adopted a clamshell design.', 'Four-wheel drive became available from the factory in 1959.'] },
  { years: '1961–1966', label: '4th-generation F-Series', model: '1963 Ford F-100', image: '/images/brackets/f-series/gen-4.jpg', alt: '1963 Ford F-100 pickup', changes: ['Twin I-Beam front suspension and the Ranger trim joined the lineup in 1965.', 'The generation also brought a new cab-and-bed body style.'] },
  { years: '1967–1972', label: '5th-generation F-Series', model: '1968 Ford F-100', image: '/images/brackets/f-series/gen-5.jpg', alt: '1968 Ford F-100 pickup', changes: ['A roomier cab and pronounced body-side crease defined the Bumpside trucks.', 'The XLT and Camper Special broadened the range.'] },
  { years: '1973–1979', label: '6th-generation F-Series · F-150 debuts', model: '1973 Ford F-150 Ranger', image: '/images/brackets/f-series/gen-6.jpg', alt: '1973 Ford F-150 Ranger pickup', changes: ['The F-150 badge arrived in 1975 between the F-100 and F-250.', 'Front disc brakes and expanded four-wheel-drive availability marked the era.'] },
  { years: '1980–1986', label: '7th-generation F-Series', model: '1981 Ford F-150', image: '/images/brackets/f-series/gen-7.jpg', alt: '1981 Ford F-150 pickup', changes: ['A lighter redesign improved packaging and introduced a more angular look.', 'Fuel injection and a wider range of comfort features followed during the run.'] },
  { years: '1987–1991', label: '8th-generation F-Series', model: '1990 Ford F-150', image: '/images/brackets/f-series/gen-8.jpg', alt: '1990 Ford F-150 pickup', changes: ['Rounded bodywork improved aerodynamics while the cabin received a full update.', 'Fuel injection and an overdrive transmission became part of the range.'] },
  { years: '1992–1996', label: '9th-generation F-Series', model: '1995 Ford F-150 Extended Cab', image: '/images/brackets/f-series/gen-9.jpg', alt: '1995 Ford F-150 Extended Cab', changes: ['A refreshed exterior and interior modernized the truck.', 'The SVT Lightning arrived as a high-performance F-150.'] },
  { years: '1997–2003', label: '10th-generation F-Series', model: '1997 Ford F-150', image: '/images/brackets/f-series/gen-10.jpg', alt: '1997 Ford F-150 pickup', changes: ['A rounded, more aerodynamic body separated the light-duty truck from Super Duty.', 'The SVT Lightning returned with a supercharged V-8.'] },
  { years: '2004–2008', label: '11th-generation F-Series', model: '1998 F-150 50th Anniversary', image: '/images/brackets/f-series/gen-11.jpg', alt: 'Ford F-150 50th Anniversary edition', changes: ['A new frame underpinned a bolder design with four-door cab options.', 'Flex-fuel capability and navigation expanded the available equipment.'] },
  { years: '2009–2014', label: '12th-generation F-Series', model: '2013 Ford F-150 FX4 SuperCab', image: '/images/brackets/f-series/gen-12.jpg', alt: '2013 Ford F-150 FX4 SuperCab', changes: ['The SVT Raptor brought factory off-road performance to the lineup.', 'The twin-turbo EcoBoost V-6 joined the Coyote V-8 and other powertrains.'] },
  { years: '2015–2021', label: '13th-generation F-Series', model: '2021 Ford F-150', image: '/images/brackets/f-series/gen-13.jpg', alt: '2021 Ford F-150 pickup', changes: ['An aluminum-alloy body reduced weight while retaining a high-strength steel frame.', 'Adaptive cruise control, a ten-speed automatic, and a broad engine range defined the update.'] },
];

const F150History: React.FC = () => {
  const [saved, setSaved] = useState(false);

  return (
    <article className="f150-history">
      <div className="f150-history__column">
        <header className="f150-history__header">
          <p className="f150-history__eyebrow">Truck history</p>
          <h1>The History of Ford’s F-150</h1>
          <p className="f150-history__dek">A chronological look at the Blue Oval’s best-selling full-size pickup, from its beginning to today.</p>
          <div className="f150-history__byline">
            <p><a href="https://www.motortrend.com/staff/kj-jones" target="_blank" rel="noreferrer">KJ Jones</a><span>Writer</span><time dateTime="2020-07-22">Jul 22, 2020</time></p>
            <button type="button" className="f150-history__save" aria-pressed={saved} onClick={() => setSaved((value) => !value)}>
              <BookmarkSimple size={18} weight={saved ? 'fill' : 'regular'} aria-hidden="true" />
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </header>

        <figure className="f150-history__hero">
          <img src="/images/brackets/f-series/gen-6.jpg" alt="1973 Ford F-150 Ranger in a field" />
        </figure>

        <p className="f150-history__related-link"><strong>More on Ford Trucks:</strong> <a href="#generations">Explore the F-Series generations</a></p>

        <div className="f150-history__copy">
          <p>Ford’s 2021 F-150 update joined a truck lineage that began with the F-1 in 1948. The F-150 name arrived in 1975, filling the space between the F-100 and F-250.</p>
          <p>Across the decades, the series changed its proportions, chassis, engines, and technology. Some milestones reshaped the everyday pickup; others created the performance models and trims enthusiasts still seek out.</p>
          <p>This timeline follows the major F-Series generations through the 2021 model year.</p>
        </div>

        <section className="f150-history__generations" id="generations" aria-labelledby="f150-generations-title">
          <h2 id="f150-generations-title">F-Series Generations</h2>
          <p className="f150-history__section-dek">From the first F-1 to the modern F-150, each generation brought a new chapter to Ford’s full-size truck.</p>

          <div className="f150-history__bracket-context">
            <p>Now pick your favorite</p>
            <h2>Which F-Series generation is the greatest?</h2>
            <p>Cast a vote in the bracket and follow the community’s choices through to the champion.</p>
          </div>
          <BracketVotingV2 />

          {generations.map((generation) => (
            <section className="f150-history__generation" key={generation.years}>
              <h3>{generation.years} <span>({generation.label})</span></h3>
              <figure>
                <img src={generation.image} alt={generation.alt} loading="lazy" />
                <figcaption>{generation.model}</figcaption>
              </figure>
              <h4>Notable changes</h4>
              <ul>
                {generation.changes.map((change) => <li key={change}>{change}</li>)}
              </ul>
            </section>
          ))}
        </section>

        <footer className="f150-history__article-footer">
          <h2>Keep exploring Ford trucks</h2>
          <div>
            <a href="https://www.motortrend.com/news/all-new-2021-ford-f-150-pickup-first-look" target="_blank" rel="noreferrer">2021 Ford F-150: First Look</a>
            <a href="https://www.motortrend.com/features/ford-ranger-vs-f-150-pros-cons-comparison-review" target="_blank" rel="noreferrer">Ford Ranger vs. Ford F-150</a>
            <a href="https://www.motortrend.com/news/ford-f150-raptor-towing-capacity-by-generation" target="_blank" rel="noreferrer">Ford Raptor Towing Capacity by Generation</a>
          </div>
        </footer>
      </div>
    </article>
  );
};

export default F150History;
