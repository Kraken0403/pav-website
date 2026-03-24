export type FeatureItem = {
  title: string
  description: string
}

export type PartnerLogo = {
  id: string
  name: string
}

export type AvSceneKey =
  | 'private-cinema'
  | 'smart-penthouse'
  | 'listening-lounge'
  | 'boardroom-suite'
  | 'outdoor-deck'
  | 'retail-experience'
  | 'multiroom-control'

export type ServiceItem = {
  title: string
  description: string
  detail: string
  scene: AvSceneKey
  highlights: string[]
}

export type ProjectItem = {
  id: string
  category: string
  title: string
  location: string
  summary: string
  scene: AvSceneKey
}

export type TestimonialItem = {
  quote: string
  name: string
  role: string
  avatarBackground: string
  avatarColor: string
}

export type PricingPlan = {
  name: string
  subtitle: string
  startingAt: string
  description: string
  features: string[]
}

export const partnerLogos: PartnerLogo[] = [
  { id: 'jbl-synthesis', name: 'JBL Synthesis' },
  { id: 'sony', name: 'Sony' },
  { id: 'denon', name: 'Denon' },
  { id: 'kef', name: 'KEF' },
  { id: 'bowers-wilkins', name: 'Bowers & Wilkins' },
  { id: 'epson', name: 'Epson' },
  { id: 'control4', name: 'Control4' },
  { id: 'marantz', name: 'Marantz' }
]

export const featureItems: FeatureItem[] = [
  {
    title: 'Engineered Around The Room',
    description:
      'Sightlines, lighting conditions, room volume, joinery, and acoustic behavior all shape the system before we select a single component.'
  },
  {
    title: 'Technology That Stays Invisible',
    description:
      'Displays, speakers, racks, and control panels are integrated to feel natural inside the architecture instead of taking over the room.'
  },
  {
    title: 'Calibrated For Real Daily Use',
    description:
      'Every handover includes tuning, scene programming, performance checks, and client training so the finished experience stays dependable.'
  }
]

export const serviceItems: ServiceItem[] = [
  {
    title: 'Private Cinema Suites',
    description:
      'Laser projection, immersive surround sound, acoustic treatment, and scene-based control designed as one cinematic experience.',
    detail:
      'We shape every cinema suite around screen size, speaker geometry, treatment, seating, isolation, lighting presets, and final calibration so the room feels equally impressive during films, sports, and streaming.',
    scene: 'private-cinema',
    highlights: [
      'Projection and screen wall design',
      'Atmos speaker and subwoofer tuning',
      'Lighting scenes and one-touch control'
    ]
  },
  {
    title: 'Media Lounges & Smart Living',
    description:
      'Large-format displays, hidden audio, lighting, shades, and source control unified into an effortless everyday media space.',
    detail:
      'From family rooms to penthouse lounges, we combine discreet speakers, refined display placement, lighting scenes, and app-based control so entertainment feels luxurious without asking the user to manage the technology.',
    scene: 'smart-penthouse',
    highlights: [
      'Media walls and hidden speaker layouts',
      'Shades, lighting, and AV automation',
      'Single-app control and family presets'
    ]
  },
  {
    title: 'Reference Stereo Lounges',
    description:
      'Two-channel systems with careful equipment matching, room treatment, placement, and long-session listening comfort.',
    detail:
      'We tune listening rooms for tonal balance, imaging depth, bass control, and emotional impact through equipment pairing, isolation, treatment, placement strategy, and final calibration tailored to the listener.',
    scene: 'listening-lounge',
    highlights: [
      'Room tuning and acoustic treatment',
      'Speaker, amplifier, and source matching',
      'Critical listening setup and calibration'
    ]
  },
  {
    title: 'Commercial AV & Experience Spaces',
    description:
      'Presentation-ready displays, conferencing systems, distributed audio, and control for boardrooms, retail, and hospitality spaces.',
    detail:
      'We build commercial systems that remain polished under constant use, covering displays, conferencing, background music, switching, control, and commissioning so presentations, walkthroughs, and guest experiences run without friction.',
    scene: 'boardroom-suite',
    highlights: [
      'Conference and presentation systems',
      'Distributed audio and signage planning',
      'Commissioning, support, and handover'
    ]
  }
]

export const projectItems: ProjectItem[] = [
  {
    id: '01',
    category: 'Private Cinema',
    title: 'Satellite Dolby Atmos Cinema',
    location: 'Satellite, Ahmedabad',
    summary: 'A dedicated projection room with concealed speakers, calibrated bass management, acoustic panelling, and one-touch film scenes.',
    scene: 'private-cinema'
  },
  {
    id: '02',
    category: 'Media Lounge',
    title: 'Ambli Penthouse Media Wall',
    location: 'Ambli Road, Ahmedabad',
    summary: 'A clean living-room installation with a floating media wall, hidden subwoofers, layered lighting scenes, and seamless everyday control.',
    scene: 'smart-penthouse'
  },
  {
    id: '03',
    category: 'Listening Room',
    title: 'Bodakdev Stereo Listening Lounge',
    location: 'Bodakdev, Ahmedabad',
    summary: 'A purpose-built music room with treated surfaces, equipment isolation, and a refined two-channel setup tuned for long listening sessions.',
    scene: 'listening-lounge'
  },
  {
    id: '04',
    category: 'Boardroom AV',
    title: 'Prahladnagar Executive Briefing Suite',
    location: 'Prahladnagar, Ahmedabad',
    summary: 'An executive room with large-format display integration, beamforming audio, simplified meeting presets, and reliable presentation switching.',
    scene: 'boardroom-suite'
  },
  {
    id: '05',
    category: 'Outdoor Entertainment',
    title: 'Science City Entertainment Terrace',
    location: 'Science City, Ahmedabad',
    summary: 'A luxury outdoor zone with a daylight-friendly screen, landscape audio, discreet lighting, and hospitality-ready scene control.',
    scene: 'outdoor-deck'
  },
  {
    id: '06',
    category: 'Retail Experience',
    title: 'Sindhu Bhavan Retail Soundscape',
    location: 'Sindhu Bhavan Road, Ahmedabad',
    summary: 'A branded retail environment with directional sound, ambient music zoning, dynamic signage, and an elevated customer walkthrough.',
    scene: 'retail-experience'
  },
  {
    id: '07',
    category: 'Whole-Home Control',
    title: 'Thaltej Villa Control Core',
    location: 'Thaltej, Ahmedabad',
    summary: 'A full-property backbone combining rack engineering, distributed AV, lighting scenes, and intuitive control for staff and family use.',
    scene: 'multiroom-control'
  }
]

export const testimonialItems: TestimonialItem[] = [
  {
    quote:
      'The cinema handover was exceptionally polished. Lighting, projection, and sound all work from a single preset and the room feels effortless to use.',
    name: 'Ayesha Mukherjee',
    role: 'Homeowner, Satellite Private Cinema',
    avatarBackground: '#15171c',
    avatarColor: '#f6f4ef'
  },
  {
    quote:
      'Our boardroom finally sounds as polished as it looks. Meetings start faster, presenters are more confident, and the room never fights the user.',
    name: 'Rohan Bansal',
    role: 'Operations Director, Prahladnagar HQ',
    avatarBackground: '#ffe1cf',
    avatarColor: '#111111'
  },
  {
    quote:
      'They balanced aesthetics and performance better than any integrator we evaluated. The speakers disappeared into the design, but the room sounds immense.',
    name: 'Neha Arora',
    role: 'Interior Designer, Bodakdev Residence',
    avatarBackground: '#1b222d',
    avatarColor: '#f4f1ec'
  },
  {
    quote:
      'The distributed audio, terrace display, and automation scenes changed how we host. Everything now feels premium, quiet, and completely under control.',
    name: 'Vikram Sethi',
    role: 'Residence Owner, Thaltej Smart Villa',
    avatarBackground: '#efe6d8',
    avatarColor: '#111111'
  }
]

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter Package',
    subtitle: 'Starting at',
    startingAt: 'INR 3.5L',
    description: 'Perfect for living rooms, media upgrades, and focused AV refreshes.',
    features: [
      '5.1 or stereo system design',
      'Basic smart control setup',
      'Display and source integration',
      'Cable management and handover',
      'Performance tuning'
    ]
  },
  {
    name: 'Signature Room',
    subtitle: 'Starting at',
    startingAt: 'INR 8.5L',
    description: 'For dedicated entertainment rooms and premium private cinema experiences.',
    features: [
      'Projection or large format display',
      'Surround sound speaker layout',
      'Acoustic and lighting consultation',
      'Advanced automation scenes',
      'Calibration and client training'
    ]
  },
  {
    name: 'Whole Property',
    subtitle: 'Custom scope',
    startingAt: 'Custom',
    description: 'For villas, penthouses, offices, and commercial AV ecosystems.',
    features: [
      'Multi-zone AV architecture',
      'Lighting and shading integration',
      'Boardroom or hospitality systems',
      'Rack build and commissioning',
      'Aftercare and support planning'
    ]
  }
]
