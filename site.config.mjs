// site.config.mjs — THE ONLY FILE YOU CUSTOMIZE.
// Thomson Plumbing · Moncton, NB. Real logo, real photos, real Google reviews (captured Dec 2026).
// Scene: a homeowner at 11pm, standing in an inch of water in a dark basement, scrolling for
// someone who will actually pick up. Light, warm-paper palette with soft blush/apricot/water hues for depth, one brand red.
// Copy rule: no em dashes. Review text is the customer's own words. ==text== marks a highlight.

export default {
  template: 'thomson',            // custom long-form sales template (templates/thomson.mjs)
  slug: 'thomson',
  wm: 'Thomson Plumbing',
  concept: 'Red Seal Plumber in Moncton, Dieppe, Riverview & Shediac',
  style: 'D',                     // horizontal pan-lock for the real-work strip + pinned image reveal

  // ---- design (OKLCH; never #000/#fff; one committed accent = the brand red #ED1C24) ----
  font: 'Archivo:wdth,wght@62..125,300..800&family=Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@300;400;500;600',
  disp: "'Archivo',sans-serif", serif: "'Instrument Serif',serif", sans: "'Hanken Grotesk',sans-serif",
  bg: 'oklch(0.972 0.007 75)', bg2: 'oklch(0.945 0.011 65)',
  ink: 'oklch(0.215 0.012 35)', muted: 'oklch(0.49 0.014 45)',
  paper: 'oklch(0.995 0.002 90)', paperInk: 'oklch(0.24 0.01 260)',
  accent: 'oklch(0.603 0.235 27)', accentHi: 'oklch(0.54 0.215 27)',

  biz: {
    name: 'Thomson Plumbing',
    owner: 'Russell Thomson',
    phone: '(506) 227-9262', tel: '+15062279262',
    email: 'russell@thomsonplumbing.ca',
    street: '70 Silver Shale Way', city: 'Moncton', region: 'NB', postal: 'E1E 0H6',
    lat: 46.1020728, lng: -64.8546253,
    hours: 'Monday to Friday, 8 a.m. to 4:30 p.m.',
    emergency: '24/7 emergency line, weekends and holidays included',
    areas: ['Moncton', 'Dieppe', 'Riverview', 'Shediac'],
    rating: '5.0', reviewCount: 28,
    reviewsUrl: 'https://www.google.com/maps?cid=11450437863285076126',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Thomson+Plumbing,+70+Silver+Shale+Way,+Moncton,+NB+E1E+0H6',
    mapEmbed: 'https://maps.google.com/maps?q=Thomson%20Plumbing%2C%2070%20Silver%20Shale%20Way%2C%20Moncton%2C%20NB%20E1E%200H6&z=13&hl=en&output=embed',
    facebook: 'https://www.facebook.com/thomsonplumbing',
    instagram: 'https://www.instagram.com/thomson.plumbing/',
  },

  // ---- hero ----
  hero: {
    eye: 'Red Seal Licensed Plumber · Greater Moncton',
    lines: ['Finally, a plumber', 'who <em>actually</em>', 'picks up.'],
    lede: 'He answers the phone. He shows up when he says. You get the price before the work starts, the job done right the first time, and your home left spotless. Too good to be true? <b>28 Google reviews. All five stars.</b> Read them below.',
    cta: 'Call or text (506) 227-9262', cta2: 'Read the reviews',
    proof: ['Red Seal licensed', '10+ years local', '24/7 emergency line', 'Upfront pricing'],
    // rotating trust bar under the hero (every item is true and sourced from their site / Google listing)
    ticker: ['Red Seal licensed', '10+ years local', '24/7 emergency line', 'Upfront pricing', '5.0 stars on Google', '28 five-star reviews', 'Residential & commercial', 'Answers his own phone', 'Leaves it spotless', 'Moncton · Dieppe · Riverview · Shediac'],
    // hero photo cards (real photos) + one real Google review chip
    cards: [
      { img: 'vanity.webp', alt: 'A white bathroom vanity and chrome faucet installed by Thomson Plumbing', w: 1100, h: 1467 },
      { img: 'van-hero.webp', alt: 'The back of the Thomson Plumbing van with the logo and phone number', w: 1100, h: 1467 },
      { img: 'tub.webp', alt: 'A new white tub with a grey tile shower surround', w: 1100, h: 1467 },
    ],
    chip: { name: 'Cassie Pellazar', text: 'Picked up phone on Friday afternoon! … Organized. Good communicator. Would definitely call again.' },
  },

  // ---- pinned image reveal (real photo, from their gallery) ----
  reveal: {
    l: 'Real work.', r: 'Real homes.',
    k: 'From the Thomson Plumbing gallery',
    h: 'Walk-in shower. Clawfoot tub.<br>Plumbed <em>properly.</em>',
    alt: 'A finished spa bathroom with a marble walk-in glass shower and a freestanding clawfoot tub',
  },

  // ---- pain agitation ----
  pain: {
    k: "Let's be honest",
    h: "Hiring a contractor shouldn't feel like a <em>gamble.</em>",
    lines: [
      'Voicemail. After voicemail. After voicemail.',
      '“We’ll be there between 8 and 4.” Nobody shows.',
      'A quote that somehow doubles on the invoice.',
      'Muddy boots on the carpet. Parts left on the floor.',
      'The same leak, back three weeks later.',
      'Feeling stupid for asking what went wrong.',
    ],
    close: "Every one of those is a reason people end up calling Thomson Plumbing. But you shouldn't have to take a contractor's word for anything. So below, <b>our customers answer your worries for us.</b>",
  },

  // ---- the nine objections (max 2 real Google reviews each) ----
  objK: 'Nine worries. Real answers.',
  objH: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
  objSub: 'Every quote below is a real Google review of Thomson Plumbing, in the customer’s own words.',
  objections: [
    {
      q: 'Will anyone actually pick up, or am I leaving voicemails all day?',
      lead: 'You call. <em>Russell answers.</em>',
      body: 'No call centre. No answering service. No “someone will get back to you.” The number on the van rings the Red Seal plumber who will do your job. Busy at work? Text the same number. “Phone” is one of the words Google pulls out of our reviews most, and here is why:',
      reviews: [
        { name: 'Cassie Pellazar', text: '==Picked up phone on Friday afternoon!== Reassuring to speak to plumber re washer draining into garage sink. Organized. Good communicator. Really felt he provided a great service in a friendly manner. Would definitely call again. Reliable.' },
        { name: 'Daniel Cormier', text: '==Quick response.== Great service, took the time to do the job in short notice.' },
      ],
    },
    {
      q: 'How do I know I’m not getting ripped off?',
      lead: 'You get the price <em>before</em> the work starts.',
      body: 'Upfront pricing. No hidden fees. No “we’ll see what it comes to.” You hear the number, you decide, then the tools come out. When Google asked customers to rate the price, they picked “Reasonable price” and “Great price.”',
      reviews: [
        { name: 'Dave LaFrance', text: 'Excellent service, ==on time and priced right.== Left everything very clean.' },
        { name: 'Mahmoud Cherif', meta: 'Local Guide', text: 'Good service, on time, professional, and ==good price==' },
      ],
    },
    {
      q: 'Are they going to upsell me on stuff I don’t need?',
      lead: 'Sometimes the honest fix is the <em>cheaper</em> one.',
      body: 'We fix what is broken, tell you straight about what isn’t, and let you decide. One customer’s faucet part was still under warranty from somebody else’s install. He had no idea. Russell checked anyway and didn’t charge him for it. And landlords, who pay for every repair themselves and spot padding instantly? They keep coming back.',
      reviews: [
        { name: 'Shardul Shah', meta: 'Local Guide', text: 'He completed the job quickly and efficiently. he checked and realized the part was still under warranty (even though it was originally installed by someone else) and ==didn’t charge me for it though i was not aware of it.== honest and professional.' },
        { name: 'Jeffrey Cosman', text: 'I Use Thomson plumbing for ==all my rental issues & concerns.== Responsive, Reliable, & Knowledgeable' },
      ],
    },
    {
      q: 'Will they actually show up when they say they will?',
      lead: 'On time isn’t a bonus. <em>It’s the minimum.</em>',
      body: 'Your day matters. If Russell says he will be there, he is there. “Punctual” is one of the words Google highlights from our reviews on its own, because customers keep writing it.',
      reviews: [
        { name: '707600 NB Inc', text: 'Russel is a phenomenal plumber. He’s friendly, reliable and always answers his phone. He has always been there for my emergencies and ==showed up when he said he would.== I highly recommend this plumbing company!' },
        { name: 'Penny Bowden', text: 'I highly recommend Thomson Plumbing. ==Efficient, punctual.== Very courteous service.' },
      ],
    },
    {
      q: 'Will it be fixed right, or will I be paying someone else to redo it?',
      lead: 'Done to code. Passes inspection. <em>Stays fixed.</em>',
      body: 'Russell holds his Red Seal, Canada’s interprovincial standard of excellence for the trades. It is why local builders trust Thomson Plumbing with new construction that has to pass inspection, and it is the same standard you get on a dripping tap. Right the first time, so you never pay twice.',
      reviews: [
        { name: 'Justin LaFrance', meta: 'JDL Builders', text: 'JDL Builders, always use Thomson Plumbing on all our new builds and renovations! Fast, reliable and very efficient! ==Top notch work that always passes inspection.== Highly recommend!' },
        { name: 'Roderick Moy', text: 'We’ve worked with Thomson Plumbing since 2024 and our experience has been nothing but excellent so far! Russell is a true professional, providing great quality of service with prompt communication. ==There hasn’t been a plumbing issue that Russell was not able to fix yet== so we appreciate the reliability and trust that has been built.' },
      ],
    },
    {
      q: 'Are they going to leave a mess in my house?',
      lead: 'You’ll barely know <em>we were there.</em>',
      body: 'Your home is not a job site. We work clean, we clean up after, and we leave everything the way it should be. Of all the things customers mention, “tidiness” is the first one Google highlights.',
      reviews: [
        { name: 'Kevin Williams', text: 'He was professional, punctual, and knowledgeable. The work was done carefully and efficiently, and ==everything was left clean and tidy afterwards.== It’s clear he takes pride in his work and wants his customers to be satisfied.' },
        { name: 'Purple Hammer Renos', text: 'Neat and tidy. Whenever I call Thomson plumbing, I can always be sure the work is being done properly and to code. ==There’s never a mess== and everything is as it should be. This is my plumber of choice' },
      ],
    },
    {
      q: 'Is my job too small for them to bother with?',
      lead: 'No job too small. <em>We mean it.</em>',
      body: 'A clogged sink. A running toilet. A tub that won’t stop dripping. These are the calls that keep a home running, and they get exactly the same care as a full commercial fit-out. Bring us the small stuff. That is how trust starts.',
      reviews: [
        { name: 'Joe Farquhar', meta: 'Local Guide', text: 'Hands down the friendliest and most helpful plumber in greater Moncton. I work for a company who utilizes many different trades and services. We have access to multiple plumbers but I always choose Russell at Thomson plumbing ==no matter the size of the job.==' },
        { name: 'Cynthia Taillefer', text: 'Great service! He ==quickly fixed our clogged bathroom sink and the leak in our tub.== The service was fast, professional, and efficient, and he was very friendly and pleasant to deal with. Would definitely recommend!' },
      ],
    },
    {
      q: 'What if it breaks on a weekend, or over the holidays?',
      lead: 'Emergencies don’t keep office hours. <em>Neither do we.</em>',
      body: 'Burst pipe on a Sunday. Sewer backing up on a long weekend. Frozen lines in a February cold snap. The 24/7 emergency line is there day or night, weekends and holidays included. One number, any hour: <a href="tel:+15062279262">(506) 227-9262</a>.',
      reviews: [
        { name: 'Carson Chan', text: 'I was in need of a plumber when I had a sudden jam in our sewer line with water backing up. I was referred to contact Thompson Plumbing from my property manager. … I gave them a ring and ==they were at my place in no time.== They were seamless in their work from start to finish. Definitely recommend!!' },
        { name: 'Dale R', text: 'Thank You Russell with Thompson Plumbing! Very Professional, Fast and Reliable Service! ==Got my Pipes unfrozen,== New Heat Tape and new pipe wrap Insulation put on at a very short time. Thompson Plumbing will be staying in my phone directory for any future calls when necessary! Recommended 5 Stars' },
      ],
    },
    {
      q: 'Will they explain it, or make me feel stupid for asking?',
      lead: 'Ask anything. <em>You’ll get a real answer.</em>',
      body: 'You will know what broke, why it broke, and how to keep it from happening again. Plain English, zero jargon, no eye-rolls. In Russell’s own words, replying to a customer on Google: “Educating our customers is just as important as getting the job done right.”',
      reviews: [
        { name: 'Felipe Botero', text: 'I had no idea what the issue was and they not only fixed it but ==helped me understand what it was, what caused it and how to prevent it from coming back.== Truly appreciated their attention to detail and the time they took to walk me through things as a first-time homeowner' },
        { name: 'Julie Assels', text: 'Russell was prompt and professional and answered my enquiry in a timely fashion. He came and fixed my issue and ==explained what had happened and how to avoid it in the future.== I hope to never have plumbing problems in the future, but if I do, I will be sure to call Thomson Plumbing.' },
      ],
    },
  ],

  // ---- meet the owner ----
  russell: {
    k: 'Who actually picks up',
    h: 'Not a call centre. Not a franchise. <em>Russell.</em>',
    p: [
      'Russell Thomson owns Thomson Plumbing and is a Red Seal licensed plumber with more than ten years serving Moncton, Dieppe, Riverview and Shediac.',
      'When you call, you talk to the person who will do the work, stand behind it, and still answer the phone the next time you need him. Builders, landlords and property managers already call him first. His customers even gave him a nickname.',
    ],
    quote: 'Can’t go wrong with Trusty Rusty.', quoteBy: 'Zach Gittins, Google review',
    facts: [['Red Seal', 'Licensed plumber'], ['10+ years', 'Serving Greater Moncton'], ['Residential', 'And commercial'], ['24/7', 'Emergency line']],
  },

  // ---- horizontal real-work strip (each photo once) ----
  workH: 'Real jobs. Real photos. <em>Zero stock.</em>',
  workP: 'Every photo on this page comes from Thomson Plumbing’s own jobs, gallery and van. Nothing staged, nothing borrowed.',
  work: [
    { img: 'rough-in.webp', t: 'New construction rough-in', k: 'New builds', alt: 'Drain and supply lines roughed in through the framing of a new build' },
    { img: 'commercial.webp', t: 'Utility sink & eyewash station', k: 'Commercial', alt: 'Stainless steel commercial utility sink beside an emergency eyewash station with copper supply lines' },
    { img: 'tub.webp', t: 'Tub & shower surround', k: 'Bathrooms', alt: 'A newly installed white tub with a grey tile shower surround and chrome fixtures' },
    { img: 'vanity.webp', t: 'Vanity & fixture install', k: 'Renovations', alt: 'A white bathroom vanity with a modern chrome faucet and mirror' },
  ],

  // ---- services (from their services page) ----
  servK: 'What we fix',
  servH: 'Leaking, dripping, frozen or backed up. <em>Handled.</em>',
  services: [
    { h: 'Residential', items: ['24/7 emergency plumbing', 'Pipe repair & replacement', 'Fixture installations', 'Garbage disposal repair & install', 'Sump pump installation & repair', 'Leak detection & repair', 'Well pump services'] },
    { h: 'Commercial', items: ['Commercial drain cleaning & maintenance', 'Water heater services', 'Restroom plumbing & fixture repairs', 'Backflow prevention & testing', 'Grease trap installation & cleaning', 'Commercial kitchen plumbing'] },
    { h: 'Builds & renos', items: ['New construction plumbing', 'Bathroom & kitchen renovations', 'Heating solutions', 'Frozen pipes & heat tape', 'Drain cleaning', 'And much more'] },
  ],

  // ---- what happens when you call ----
  stepsH: 'Here’s exactly what happens <em>when you call.</em>',
  steps: [
    { h: 'You reach Russell', p: 'Call or text one number and talk to the licensed plumber directly. Describe the problem in plain words.' },
    { h: 'You get the price', p: 'Upfront and clear, before any work starts. No hidden fees and no surprises on the invoice.' },
    { h: 'It gets fixed right', p: 'Red Seal workmanship, done to code, the first time. On time, as promised.' },
    { h: 'You get it explained', p: 'What broke, why, and how to prevent it. Then we clean up and leave it spotless.' },
  ],

  // ---- review carousel: 25 real Google reviews ----
  revK: 'Google reviews',
  revH: 'Don’t take our word for it.<br><em>Take 28 of theirs.</em>',
  reviews: [
    { name: 'Hermily Ramsay', text: 'Excellent plumbing service! He was professional, knowledgeable, and made sure everything was installed properly and safely. The work was clean and completed efficiently. I’m very happy with the service and would definitely recommend him for any plumbing needs.' },
    { name: 'Joe Farquhar', meta: 'Local Guide', text: 'Hands down the friendliest and most helpful plumber in greater Moncton. We have access to multiple plumbers but I always choose Russell at Thomson plumbing no matter the size of the job.' },
    { name: 'Felipe Botero', text: 'I had no idea what the issue was and they not only fixed it but helped me understand what it was, what caused it and how to prevent it from coming back. Truly appreciated the time they took to walk me through things as a first-time homeowner.' },
    { name: 'Zach Gittins', text: 'Can’t go wrong with Trusty Rusty' },
    { name: 'Kevin Williams', text: 'We recently hired this Plumber and couldn’t be happier with the service. He was professional, punctual, and knowledgeable. The work was done carefully and efficiently, and everything was left clean and tidy afterwards.' },
    { name: 'Cassie Pellazar', text: 'Picked up phone on Friday afternoon! Reassuring to speak to plumber re washer draining into garage sink. Organized. Good communicator. Would definitely call again. Reliable.' },
    { name: 'Justin LaFrance', meta: 'JDL Builders', text: 'Always use Thomson Plumbing on all our new builds and renovations! Fast, reliable and very efficient! Top notch work that always passes inspection. Highly recommend!' },
    { name: 'Shardul Shah', meta: 'Local Guide', text: 'He checked and realized the part was still under warranty (even though it was originally installed by someone else) and didn’t charge me for it though i was not aware of it. honest and professional.' },
    { name: 'Carson Chan', text: 'I had a sudden jam in our sewer line with water backing up. I gave them a ring and they were at my place in no time. They were seamless in their work from start to finish. Definitely recommend!!' },
    { name: 'Bonnie Donovan', text: 'Was quickly able to help get new toilet installed. He was professional, friendly, skilled and tidy. Would highly recommend Thomson Plumbing' },
    { name: '707600 NB Inc', text: 'Russel is a phenomenal plumber. He’s friendly, reliable and always answers his phone. He has always been there for my emergencies and showed up when he said he would.' },
    { name: 'Roderick Moy', text: 'Russell is a true professional, providing great quality of service with prompt communication. There hasn’t been a plumbing issue that Russell was not able to fix yet.' },
    { name: 'Cynthia Taillefer', text: 'Great service! He quickly fixed our clogged bathroom sink and the leak in our tub. The service was fast, professional, and efficient, and he was very friendly and pleasant to deal with.' },
    { name: 'Purple Hammer Renos', text: 'Neat and tidy. Whenever I call Thomson plumbing, I can always be sure the work is being done properly and to code. There’s never a mess. This is my plumber of choice' },
    { name: 'Dale R', text: 'Very Professional, Fast and Reliable Service! Got my Pipes unfrozen, New Heat Tape and new pipe wrap Insulation put on at a very short time. Recommended 5 Stars' },
    { name: 'Julie Assels', text: 'Russell was prompt and professional and answered my enquiry in a timely fashion. He came and fixed my issue and explained what had happened and how to avoid it in the future.' },
    { name: 'Said Mekary', text: 'Russell was called to fix our pump at the cottage. He was very knowledgable handy, and a great communicator! We would definitely call him back.' },
    { name: 'Dave LaFrance', text: 'Excellent service, on time and priced right. Left everything very clean.' },
    { name: 'Gisele Primeau', text: 'Excellent service, fast, efficient and a great personality, I would highly recommend Russell.' },
    { name: 'Jeffrey Cosman', text: 'I Use Thomson plumbing for all my rental issues & concerns. Responsive, Reliable, & Knowledgeable' },
    { name: 'Janet Wright', text: 'Excellent service, very accommodating, very polite. A pleasure to deal with. Will use his services again' },
    { name: 'Penny Bowden', text: 'I highly recommend Thomson Plumbing. Efficient, punctual. Very courteous service.' },
    { name: 'Mel Lund', text: 'Professional and efficient, I reach out every time I have a plumbing issue' },
    { name: 'Daniel Cormier', text: 'Quick response. Great service, took the time to do the job in short notice.' },
    { name: 'Mahmoud Cherif', meta: 'Local Guide', text: 'Good service, on time, professional, and good price' },
  ],

  // ---- contact + map ----
  mapK: 'Find us',
  mapH: 'Right here in <em>Moncton.</em>',

  // ---- final close ----
  final: {
    k: 'Your move',
    h: 'Stop gambling on <em>plumbers.</em>',
    p: 'Call the one with a 5.0 rating from 28 Google reviews. Russell picks up.',
  },
  footBlurb: 'Red Seal licensed residential and commercial plumbing for Moncton, Dieppe, Riverview and Shediac. Fast, reliable, and done right the first time.',
};
