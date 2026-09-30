const img = (id, w = 400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const steps = [
  { text: 'Post the task, or search by category and area.', alt: 'Step 1: Post the task', src: img('1512941937669-90a1b58e7e9c') },
  { text: 'Get matched with people who have handled that exact job.', alt: 'Step 2: Get matched', src: img('1552664730-d307ca884978') },
  { text: 'Compare their track record and agree on terms.', alt: 'Step 3: Compare', src: img('1454165804606-c3d57bc86b40') },
  { text: 'Rate the job afterwards to help the next household.', alt: 'Step 4: Rate the job', src: img('1515378791036-0648a3ef77b2') },
]

export const categories = [
  { name: 'Maids & cleaners', src: img('1581578731548-c64695cc6952') },
  { name: 'Electricians', src: img('1621905251189-08b45d6a269e') },
  { name: 'Plumbers', src: img('1607472586893-edb57bdc0e39') },
  { name: 'Tutors', src: img('1427504494785-3a9ca7044f45') },
  { name: 'Cooks', src: img('1556910103-1c02745aae4d') },
  { name: 'Drivers', src: img('1449965408869-eaa3f722e40d') },
  { name: 'AC technicians', src: img('1599839619722-39751411ea63') },
  { name: 'Painters', src: img('1589939705384-5185137a7f0f') },
]

export const problems = [
  "One bad recommendation and you're stuck with someone unreliable.",
  'Move to a new city, and your trusted network disappears.',
  "There's no record. Bad workers just move to the next house.",
]

export const safetyPoints = [
  { title: 'Identity Check:', text: 'Mandatory CNIC verification to track real identities.' },
  { title: 'Phone Verification:', text: 'Active numbers registered to their name.' },
  { title: 'Accountability:', text: 'Reviews are permanent and cannot be deleted by the provider.' },
]

export const householdPoints = [
  'Post a one-off task and get matched with someone who has actually done that job before.',
  'See a real work history before you hire — not just a phone number.',
  'Search by your specific sector or area.',
]

export const providerPoints = [
  'Create a verified profile that travels with you between clients and cities.',
  'Good work builds a visible reputation, helping you get hired faster.',
  'No hidden commission fees to appear in the search results.',
]

export const testimonials = [
  {
    quote: '"Moved to Islamabad and had no idea who to hire for electrical work. Found someone with verified jobs in my exact sector within an hour."',
    author: '— Sarah K., Islamabad',
  },
  {
    quote: '"Finally, a way to build a real reputation. I used to rely on my previous employer handing out my number. Now clients find me directly."',
    author: '— Usman (Plumber), Abbottabad',
  },
  {
    quote: '"The CNIC verification brings a lot of peace of mind. You aren\'t just letting a random number from a Facebook group into your house."',
    author: '— Ali R., Rawalpindi',
  },
]

export const faqs = [
  {
    q: 'Does Bharosa charge a commission?',
    a: 'No. Bharosa is currently free to use. You negotiate the rate directly with the service provider and pay them directly after the job is completed.',
  },
  {
    q: 'Where is Bharosa available?',
    a: 'We are launching our initial rollout in Abbottabad and Islamabad. We plan to expand to other major cities in Pakistan shortly after.',
  },
  {
    q: 'What happens if a provider does a bad job?',
    a: 'You are encouraged to leave an honest review detailing your experience. Providers rely heavily on their rating to get future work, ensuring they are motivated to deliver good service.',
  },
]
