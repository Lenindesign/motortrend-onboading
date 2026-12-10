import React from 'react';
import { PollVehicleComparison } from '../../components/PollVehicleComparison/PollVehicleComparison';
import { BracketVotingV2 } from '../../components/BracketVotingV2/BracketVotingV2';
import './VotingExperiences.css';

const VotingExperiences: React.FC = () => (
  <div className="voting-overview">
    <header className="voting-overview__hero">
      <p className="voting-overview__eyebrow">Product proposal · interactive walkthrough</p>
      <h1>Turn vehicle debates into community participation</h1>
      <p className="voting-overview__lede">
        Polls invite a quick opinion. Brackets turn that same choice into a story readers can follow round by round.
        Both use the same vehicle cards and MotorTrend visual language.
      </p>
      <a className="voting-overview__jump" href="#live-examples">Explore the live examples</a>
    </header>

    <section className="voting-overview__rationale" aria-labelledby="voting-rationale-title">
      <div className="voting-overview__section-heading">
        <p className="voting-overview__eyebrow">Why voting</p>
        <h2 id="voting-rationale-title">A natural next step in vehicle coverage</h2>
        <p>Place a simple, editorially relevant action beside the vehicles readers are already researching.</p>
      </div>
      <div className="voting-overview__value-grid">
        <article>
          <span>01</span>
          <h3>Invite participation</h3>
          <p>Give readers a clear choice in the middle of a vehicle story, comparison, or research page.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Reward the vote</h3>
          <p>Reveal community results after a reader votes, making the action feel consequential and transparent.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Create a return loop</h3>
          <p>Use multi-round brackets to give readers a reason to come back and follow a shared outcome.</p>
        </article>
      </div>
    </section>

    <section className="voting-overview__logic" aria-labelledby="voting-logic-title">
      <div className="voting-overview__section-heading">
        <p className="voting-overview__eyebrow">One system · two experiences</p>
        <h2 id="voting-logic-title">Keep the interaction simple and the components consistent</h2>
      </div>
      <div className="voting-overview__logic-grid">
        <article>
          <h3>Quick poll</h3>
          <p className="voting-overview__logic-flow">Choose <b>→</b> Vote <b>→</b> See results</p>
          <p>A single matchup captures an immediate preference. Results stay hidden until the reader casts a vote.</p>
        </article>
        <article>
          <h3>Bracket</h3>
          <p className="voting-overview__logic-flow">Vote <b>→</b> Advance <b>→</b> Return <b>→</b> Champion</p>
          <p>Head-to-head winners progress through scheduled rounds. The community’s final vote crowns a champion.</p>
        </article>
      </div>
      <p className="voting-overview__atomic-note">
        Both experiences share the same vehicle matchup card, specs, voting controls, result bars, and design tokens.
        The bracket adds round progression around that shared building block.
      </p>
    </section>

    <div className="voting-overview__examples" id="live-examples">
      <div className="voting-overview__section-heading">
        <p className="voting-overview__eyebrow">Try the prototype</p>
        <h2>Live examples</h2>
        <p>Cast a vote in either experience to see how the interaction responds.</p>
      </div>

      <section className="voting-overview__example" aria-labelledby="poll-example-title">
        <div className="voting-overview__example-intro">
          <span>01 · Immediate feedback</span>
          <h3 id="poll-example-title">Quick poll</h3>
          <p>Choose a side to reveal the community vote. The poll keeps the result hidden until you participate.</p>
          <p className="voting-overview__context-note">
            On the 2025 Bronco vehicle page, the poll sits in the research flow just before trim pricing. Readers can
            compare the Bronco with the Wrangler while they’re already evaluating the Bronco.
          </p>
          <a className="voting-overview__context-link" href="/vehicles/2025/Ford/Bronco#vehicle-comparison-poll">
            See the Bronco vs. Wrangler poll in its vehicle page context
          </a>
        </div>
        <PollVehicleComparison />
      </section>

      <section className="voting-overview__example" aria-labelledby="bracket-example-title">
        <div className="voting-overview__example-intro">
          <span>02 · Multi-round participation</span>
          <h3 id="bracket-example-title">Bracket experience</h3>
          <p>Pick a contender, follow the round progress, and see how the bracket builds toward one winner.</p>
          <p className="voting-overview__context-note">
            <strong>Why place it in an article?</strong> After reading the F-Series history, readers can put that context
            to use by choosing a generation, comparing their pick with the community, and following the bracket as it
            advances. The vote adds a relevant way to participate without taking readers away from the story.
          </p>
          <a className="voting-overview__context-link" href="/reviews/ford-f-150-from-1948-to-2021#bracket">
            See the F-Series bracket in its article context
          </a>
        </div>
        <BracketVotingV2 />
      </section>
    </div>

    <aside className="voting-overview__prototype-note">
      <strong>Prototype note</strong>
      <p>These interactive examples are for product review. Vote totals, dates, and bracket states are sample/demo behavior.</p>
    </aside>
  </div>
);

export default VotingExperiences;
