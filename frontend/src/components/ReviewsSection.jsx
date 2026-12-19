import React, { useState } from 'react';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';
import { REVIEW_COLUMNS } from './reviewsContent';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import './ReviewsSection.css';

const QuoteMark = () => <svg className="al-rev-quote-mark" aria-hidden="true"><use href="#al-i-quo" /></svg>;
const Stars = () => (
  <span className="al-rev-stars" role="img" aria-label="5 out of 5 stars">
    {[1, 2, 3, 4, 5].map((n) => <svg key={n} aria-hidden="true"><use href="#al-i-star" /></svg>)}
  </span>
);
const Quote = ({ review }) => <blockquote>{review.quote[0]}<mark>{review.quote[1]}</mark>{review.quote[2]}</blockquote>;
const Name = ({ review }) => <figcaption><b>{review.name}</b>{review.exam}</figcaption>;
const Photo = ({ review, className }) => <img className={className} src={assetUrl(review.photo.src)} width={review.photo.width} height={review.photo.height} alt="" />;

const PhotoReview = ({ review }) => (
  <figure className={`al-rev-card al-rev-photo-card al-tone-${review.tone}`}>
    <div className="al-rev-photo-top"><QuoteMark /><Stars /><Photo review={review} /></div>
    <div className="al-rev-say"><Quote review={review} /><Name review={review} /></div>
  </figure>
);
const BigReview = ({ review }) => (
  <figure className={`al-rev-card al-rev-big al-tone-${review.tone}`}>
    <QuoteMark />
    <Quote review={review} />
    <div className="al-rev-card-foot"><div className="al-rev-person"><Photo review={review} className="al-avatar" /><Name review={review} /></div><Stars /></div>
  </figure>
);
const ProfileReview = ({ review }) => (
  <figure className={`al-rev-card al-rev-profile al-tone-${review.tone}`}>
    <div className="al-rev-person"><Photo review={review} className="al-avatar" /><div><Name review={review} /><Stars /></div></div>
    <Quote review={review} />
    <QuoteMark />
  </figure>
);
const LOOKS = { photo: PhotoReview, big: BigReview, profile: ProfileReview };

const Cards = ({ reviews }) => reviews.map((review) => {
  const Card = LOOKS[review.look];
  return <Card key={review.photo.src} review={review} />;
});

// Two columns of reviews that roll in opposite directions (al-rev-*). Each list is there twice, to roll without a gap.
export default function ReviewsSection() {
  const [still, setStill] = useState(false);
  return (
    <section id="al-reviews" className={still ? 'al-is-still' : undefined}>
      <div className="al-rev-intro">
        <h2>What students say</h2>
        <p>These are sample reviews. Real student reviews will come here.</p>
        <div className="al-rev-actions">
          <a className="al-btn" href={examLink(SAMPLE_EXAM_ID)}>Take a sample exam</a>
          <button type="button" id="al-rev-hold" aria-label={still ? 'Play reviews' : 'Pause reviews'} onClick={() => setStill(!still)}><Icon name={still ? 'play' : 'pause'} /></button>
        </div>
      </div>
      <div className="al-rev-wall">
        {REVIEW_COLUMNS.map((reviews, i) => (
          <div key={reviews[0].photo.src} className={`al-rev-col${i ? ' al-rev-down' : ''}`}>
            <div><Cards reviews={reviews} /><div className="al-twin" aria-hidden="true"><Cards reviews={reviews} /></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}
