type Review = {
  quote: string;
  name: string;
};

// Quotes from the Google Business Profile, added once Al has approved them.
// In production the section stays hidden while this list is empty.
export const reviews: Review[] = [];

// Stand-ins so the section can be seen while developing. Never shown in production.
export const sampleReviews: Review[] = [
  {
    quote:
      'Sample review text, about the length of a typical review on the Google profile. It stands in for a real quote so the design of this section can be judged before the real ones are added.',
    name: 'Reviewer A.'
  },
  {
    quote:
      'A second sample review, a little shorter than the first, so that uneven lengths can be seen side by side.',
    name: 'Reviewer B.'
  },
  {
    quote:
      'A third sample review that runs longer than the other two. Real reviews vary quite a bit in length, so this one carries on for another sentence or two to show how the section copes when one quote is noticeably longer than its neighbors.',
    name: 'Reviewer C.'
  }
];
