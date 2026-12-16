type Review = {
  quote: string;
  name: string;
};

// Quotes from the Google Business Profile, word for word. “…” marks a sentence that was left out.
// The section is hidden while this list is empty.
export const reviews: Review[] = [
  {
    quote:
      'I will be recommending Al over and over again.\u00a0… It was very clear he does it to help teach our kids safe and responsible driving habits. Our child that Al taught passed his drivers test with only two points off. Al also went above and beyond to help us during the process of preparing.',
    name: 'Arielle G.'
  },
  {
    quote:
      'Julie is incredibly patient and supportive and made learning to drive feel comfortable and stress-free. Thanks to Julie, our daughter passed her test and is fully prepared to be on the road. I’d highly recommend this school to anyone looking for a positive and professional learning experience!',
    name: 'Lisa F.'
  },
  {
    quote:
      'Al has been the driver instructor for both our children. He is easy and flexible to schedule with and makes pick ups and drop offs easy for our kids busy schedules. He made both our children feel very comfortable behind the wheel and they both went into their drivers’ tests prepared.',
    name: 'Katie B.'
  }
];
