/** Every fact and every word patients read. `null` means: still to come from the doctor (see DOCTOR_TO_CONFIRM.md). */
export const doctor = {
  name: 'Dr. Keerthana Kota',
  role: 'Consultant urologist',
  city: 'Hyderabad',
  // From her profile on susheelahospital.com (checked 22 December 2026).
  degrees: 'MBBS, MS, DNB (Urology)' as string | null,
  years: '12',
  hospital: 'Susheela Hospital, Kothapet',
  street: '11-12-149, Road No. 3, SRK Puram, Kothapet, L.B. Nagar',
  postcode: '500102',
  /** The hospital's appointment line, shown on every page of its website. */
  phone: '04024033151' as string | null,
  phoneShown: '040 2403 3151',
  /** Digits with 91. Her profile's "Call" button uses 7013048272; confirm it takes WhatsApp before adding. */
  whatsapp: null as string | null,
  email: 'Susheelahospital12@gmail.com' as string | null,
  registration: null as string | null,
  map: 'https://www.google.com/maps/search/?api=1&query=Susheela+Hospital+SRK+Puram+Kothapet+Hyderabad',
  /** Not published anywhere yet. Shown only once confirmed, e.g. 'Monday to Saturday, 10 am to 5 pm'. */
  hours: null as string | null,
};

export const pages = [
  { path: '/', label: 'Home', title: 'Dr. Keerthana Kota | Urologist in Kothapet, Hyderabad', description: 'Stones, leaks, prostate and fertility worries, in plain words from Dr. Keerthana Kota, urologist at Susheela Hospital, Kothapet.' },
  { path: '/about', label: 'About', title: 'About Dr. Keerthana Kota | Urologist, Hyderabad', description: 'Dr. Keerthana Kota, MBBS, MS, DNB (Urology), is a consultant urologist at Susheela Hospital, Kothapet. How she runs a first visit.' },
  { path: '/expertise', label: 'What she treats', title: 'What a urologist treats | Dr. Keerthana Kota', description: 'Stones, prostate, leaks, urine infections, male fertility and cancer checks with Dr. Keerthana Kota, Susheela Hospital, Kothapet.' },
  { path: '/patient-info', label: 'Your questions', title: 'Urology questions answered | Dr. Keerthana Kota', description: 'Plain answers on blood in urine, stones, the prostate and your first urology visit, plus the signs that mean go to hospital straight away.' },
  { path: '/contact', label: 'Contact', title: 'Book a visit | Dr. Keerthana Kota, Urologist', description: 'Ask for a visit with Dr. Keerthana Kota, consultant urologist at Susheela Hospital, SRK Puram, Kothapet. Call 040 2403 3151.' },
];

export type Worry = { id: string; say: string; answer: string; first: string; today: string };
export const worries: Worry[] = [
  { id: 'night', say: '3 am. Loo. Again.', answer: 'Your bladder has started keeping night shifts. The cause can be late chai, an overactive bladder, diabetes or, in men, the prostate. Twice or more most nights is worth a check.', first: 'For three days, write down what goes in and when it comes out.', today: 'you feel full but can’t pass urine.' },
  { id: 'burn', say: 'It burns like green chilli', answer: 'Often it’s a urine infection, and a small cup can settle the question. If it keeps returning, the useful question is why.', first: 'Try to give a urine sample before you start any antibiotic.', today: 'you also have fever, shivering or back pain, or you’re pregnant.' },
  { id: 'blood', say: 'There was red in the bowl', answer: 'It may be an infection or a stone. It can also be an early sign of something serious. Once is enough to get it checked, even if nothing hurt.', first: 'Book within days, not weeks. Yes, take a photo.', today: 'you see clots, feel faint or can’t pass urine.' },
  { id: 'leak', say: 'I sneezed. I leaked.', answer: 'Very common, especially after childbirth and around menopause. Common doesn’t mean you’re stuck with it. Exercises, medicines and small procedures can all help.', first: 'Note the trigger: a sneeze, a skipping rope, or the key in your front door.', today: 'it started with new leg weakness, or numbness between your legs.' },
  { id: 'weak', say: 'Was a tap. Now it drips.', answer: 'In men over 50, it’s often a prostate that grew with age and is leaning on the pipe. It can also be a narrowing. Many people start with tablets.', first: 'List your cold and allergy tablets. Some make it worse.', today: 'you can’t pass urine at all.' },
  { id: 'waves', say: 'My side hurts in waves', answer: 'Pain that rolls from your back towards your groin, and won’t let you sit still, is typical of a kidney stone. A scan gives its size, and the size decides the plan.', first: 'If a stone comes out, keep it. It can be tested.', today: 'you have fever, can’t stop vomiting or can’t bear the pain.' },
  { id: 'bed', say: 'The bedroom’s gone quiet', answer: 'Erection problems turn up at every age. They can be the first hint of diabetes or heart trouble, so this is a health question, not a report card.', first: 'Bring the names of your medicines. Some can cause it.', today: 'an erection has lasted more than four hours.' },
  { id: 'baby', say: 'We’re two, trying for three', answer: 'After a year of trying, or six months if she’s over 35, both of you should be tested. His part usually starts with a semen test.', first: 'Come as a pair if you can.', today: 'he has sudden, severe pain in a testicle.' },
  { id: 'lump', say: 'I found a lump down there', answer: 'Many lumps are harmless, but you can’t tell by touch. A new lump in a testicle needs an examination and usually an ultrasound. Make it this week.', first: 'Stop pressing it. Just note when you first felt it.', today: 'it’s suddenly very painful or swollen.' },
];

export const treats = [
  { id: 'stone', name: 'Kidney stones', plain: 'Some leave with water and patience. The stubborn ones meet a laser, or go out through a small opening in the back.', terms: 'URSL, RIRS, mini-PCNL' },
  { id: 'bladder', name: 'Leaks and urgency', plain: 'Knowing every toilet between home and office is not a skill you should need. Habits and exercises come first.', terms: 'Incontinence, overactive bladder' },
  { id: 'flow', name: 'Prostate trouble', plain: 'It grows with age and leans on the pipe. Tablets usually come first, and surgery if they aren’t enough.', terms: 'BPH, TURP, laser prostate surgery' },
  { id: 'burn', name: 'Infections that return', plain: 'Same burn, third time this year? The question is no longer which antibiotic. It’s why.', terms: 'Recurrent UTI' },
  { id: 'family', name: 'Male fertility and sexual health', plain: 'When a baby is taking time, half the homework is his. It starts with an examination and a semen test.', terms: 'Semen analysis, varicocele, erectile dysfunction' },
  { id: 'look', name: 'Blood, lumps and cancer checks', plain: '“Probably nothing” isn’t a test result. A scan, a blood test or a thin camera can give you one.', terms: 'PSA, ultrasound, cystoscopy' },
];

export const visit = [
  { head: 'You spill it', body: 'Open with the worst bit or with the weather. Both routes get there.' },
  { head: 'She takes a look', body: 'Only if it’s needed, only after your yes, and with a chaperone if you want one.' },
  { head: 'You fill a cup', body: 'Usually a urine sample, often an ultrasound. Arrive with a comfortably full bladder.' },
  { head: 'You pick the plan', body: 'Every option goes on the table, including wait and see. “Let me think” is a fine answer.' },
];

export const rules = [
  { rule: 'No raised eyebrows.', why: 'If it happens to bodies, it belongs in the room.' },
  { rule: 'No Latin without subtitles.', why: 'Every long word on your report gets a short one next to it.' },
  { rule: 'No knife before the why.', why: 'If surgery comes up, so do the risks and what happens if you don’t have it.' },
];

export const urgent = [
  'You can’t pass urine and your lower belly hurts',
  'You have a fever or shivering with pain in your side',
  'You see blood clots in your urine',
  'A testicle is suddenly very painful',
];

export const faqs = [
  { q: 'Will it be awkward?', a: 'For about as long as it takes to sit down. If the words won’t come, type them on your phone and hand it over.' },
  { q: 'Isn’t urology just for men?', a: 'Women have kidneys and a bladder too. Leaks, stones, blood in urine and infections that keep returning all belong here.' },
  { q: 'Does everything end in surgery?', a: 'No. Small stones, many prostate symptoms and most leaks start with something gentler. If surgery is the better choice, ask what happens without it.' },
  { q: 'What goes in the bag?', a: 'Old reports, scans, and every medicine you take, especially blood thinners. And the stone, if you caught it.' },
  { q: 'Can I keep this from my family?', a: 'What you tell a doctor is confidential. Come alone if you like, and say so if you don’t want results discussed in front of anyone.' },
];

export const stones = [
  { max: 2, like: 'a mustard seed' }, { max: 3, like: 'a sesame seed' }, { max: 6, like: 'a peppercorn' }, { max: 9, like: 'a green pea' },
  { max: 12, like: 'a chickpea' }, { max: 17, like: 'a peanut' }, { max: 25, like: 'an areca nut' },
];
export const stoneAdvice = [
  { max: 4, head: 'It’ll probably see itself out', body: 'Most stones this small pass on their own. You supply the water, the pain relief and a scan to be sure it has left.' },
  { max: 10, head: 'It could go either way', body: 'Some pass, some get stuck. For a stuck one, a thin camera goes up the natural way, with no cuts, and a laser breaks it.' },
  { max: 20, head: 'It isn’t planning to leave', body: 'Stones this size rarely pass. The usual choices are a laser through a thin camera, or shock waves from outside the body.' },
  { max: 25, head: 'It may need its own door', body: 'Large stones are often taken out through an opening of about 1 to 2 cm in the back, under anaesthesia.' },
];

/** Privacy and disclaimer. `approved` stays null until the doctor signs them off; then use a date such as '5 January 2027'. */
export const approved: string | null = null;
const ask = doctor.email ? `Write to ${doctor.email}` : 'Ask at the clinic';
export type Legal = { path: string; label: string; title: string; description: string; head: string; short: string; parts: { head: string; body: string[] }[] };
export const legal: Legal[] = [
  {
    path: '/privacy', label: 'Privacy', title: 'Privacy: what this website keeps | Dr. Keerthana Kota', description: 'What this website does with your name, your number and the problem you tapped on. The short version: no cookies, no tracking, very little.',
    head: 'What happens to what you type',
    short: 'This website doesn’t save what you type or tap. It has no cookies, no adverts and no visitor tracking. Your name and number go to the clinic only if you press send in WhatsApp.',
    parts: [
      { head: 'The private guide', body: ['When you tap a problem, the answer is already on the page. Your choice isn’t saved, and it isn’t sent to the clinic or to anyone else.', 'The “hide this” button covers the screen. It doesn’t remove this website from your browser history. To do that, delete the history yourself or open the site in a private window.'] },
      { head: 'The booking form', body: ['The form asks for your name, your mobile number and a good time to call. It puts them into a WhatsApp message. Nothing reaches the clinic until you press send in WhatsApp.', 'The clinic uses those details to call you and arrange a visit.', 'The form doesn’t ask for your symptoms. Please don’t add reports, photos or private details to the message. Save them for the visit.'] },
      { head: 'WhatsApp and Google Maps', body: ['If you open WhatsApp or tap “Get directions”, you leave this website. WhatsApp and Google then handle your information under their own privacy policies.'] },
      { head: 'The company that hosts this website', body: ['Like almost every website, this one sits on a hosting company’s computers. That company may keep a short technical record of visits, such as an internet address and the time, to keep the service running and safe.'] },
      { head: 'Your choices', body: [`You can ask to see, correct or delete the details you sent for a booking. ${ask}.`, 'Medical records from a visit are separate. The hospital keeps those, and the law may require them to be kept for a set time.', 'If the patient is under 18, a parent or guardian should send the request.'] },
      { head: 'If this changes', body: ['If the website starts to collect anything more, this page will be updated first.'] },
    ],
  },
  {
    path: '/disclaimer', label: 'Medical disclaimer', title: 'Medical disclaimer | Dr. Keerthana Kota, Urologist', description: 'What the health information on this website can and can’t do for you, why it isn’t a diagnosis, and when to get help straight away.',
    head: 'A website can’t examine you',
    short: 'Everything here is general information. It can help you decide what to ask. It can’t tell you what you have or what treatment you need.',
    parts: [
      { head: 'In an emergency', body: ['Don’t wait for a reply from this website or on WhatsApp. Call 108 or go to the nearest emergency department.'] },
      { head: 'Not a diagnosis', body: ['The private guide lists common causes. Yours may be something else, and two people with the same symptom can need different care. Only an examination, and sometimes tests, can settle it.', 'Reading this website or sending a booking request doesn’t make you Dr. Keerthana Kota’s patient. That begins when she sees you.'] },
      { head: 'The stone size guide', body: ['Size is only part of the answer. Where the stone sits, its shape, any infection and how your kidneys are working can all change the plan. The drawing is there to explain, not to measure.'] },
      { head: 'Your medicines', body: ['Don’t start, stop or change a medicine because of something you read here. Ask the doctor who prescribed it.'] },
      { head: 'Treatment and results', body: ['Every treatment has risks, and nobody can promise a result. Dr. Keerthana Kota will go through the risks and the other options before you decide.'] },
      { head: 'Drawings and links', body: ['The portrait and the medical pictures are drawings. They are simplified and don’t show a real patient.', 'WhatsApp and Google Maps are run by other companies, which are responsible for their own services.'] },
      { head: 'Keeping it right', body: ['Medical advice changes. If something here differs from what your doctor told you, follow your doctor.'] },
    ],
  },
];
