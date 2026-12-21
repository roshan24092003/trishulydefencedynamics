import { Plane, Radar, RadioTower, Package, Code, DraftingCompass, ShieldCheck, Wrench, UserCog } from '@lucide/astro';

export const focusAreas = [
  { id: 'autonomous', title: 'Autonomous platforms', icon: Plane, image: '/images/platform.svg', alt: 'Line drawing of an unmanned aircraft seen from above',
    text: 'Unmanned aerial and ground systems built for endurance, reliability and simple maintenance in the field.' },
  { id: 'sensing', title: 'Sensing and surveillance', icon: Radar, image: '/images/radar.svg', alt: 'Illustration of a radar display',
    text: 'Sensor payloads and processing software that turn raw data into clear situational awareness.' },
  { id: 'communications', title: 'Secure communications', icon: RadioTower, image: '/images/network.svg', alt: 'Illustration of a linked communications network',
    text: 'Resilient links and encrypted networks that keep units connected when conditions are difficult.' },
];

export const offerings = [
  { title: 'Defence products', icon: Package, text: 'Field-ready hardware such as unmanned platforms, sensor payloads and rugged communication units, built to be tested hard and repaired easily.' },
  { title: 'Defence software', icon: Code, text: 'Command and control tools, mission planning, data fusion and secure messaging that run on rugged field devices or in the control room.' },
  { title: 'Design and engineering services', icon: DraftingCompass, text: 'Mechanical, electronic and systems design, rapid prototyping, and test and qualification support against military standards.' },
  { title: 'IV&V and certification', icon: ShieldCheck, text: 'Independent verification and validation to DO-178C for airborne software and DO-254 for airborne electronic hardware.' },
  { title: 'Integration and support', icon: Wrench, text: 'We fit new systems into your existing equipment and networks, then provide spares, maintenance, upgrades and operator training for the full service life.' },
  { title: 'Operator-first design', icon: UserCog, text: 'Simple controls, clear displays and procedures that a trained crew can follow under pressure, designed with the people who will use them.' },
];

export const approach = [
  { title: 'Define the requirement', text: 'We write down with your team what the system must do, where, and under what conditions.' },
  { title: 'Build a prototype', text: 'Working hardware and software in weeks, so you can test ideas instead of reading about them.' },
  { title: 'Test in the field', text: 'Trials in realistic conditions, with results shared openly and issues fixed quickly.' },
  { title: 'Qualify and deliver', text: 'Documentation, training and support for the full service life of the system.' },
];

export const standards = [
  { code: 'DO-178C', subject: 'software', what: 'Software considerations in airborne systems and equipment certification.', items: [
    'Review of plans and standards, including the Plan for Software Aspects of Certification',
    'Requirements, design and code reviews with full traceability',
    'Independent test review and execution, with structural coverage analysis',
    'Configuration management and quality assurance audits',
    'Tool qualification support and the Software Accomplishment Summary' ] },
  { code: 'DO-254', subject: 'hardware', what: 'Design assurance for airborne electronic hardware, including FPGAs and custom logic.', items: [
    'Review of plans, including the Plan for Hardware Aspects of Certification',
    'Requirements capture, conceptual design and detailed design reviews',
    'Independent verification of designs by simulation, analysis and test',
    'Traceability, configuration management and process audits',
    'Hardware Accomplishment Summary and certification evidence' ] },
];

// Vision, mission and values were not in the old website. This wording is condensed
// from statements that were; please have the company approve or replace it.
export const vision = 'Defence technology, engineered to hold the line.';
export const mission = 'To design and build systems for armed forces and security agencies, from the first requirement to delivery in the field.';
export const values = [
  { title: 'Built to be tested', text: 'Hardware is made to be tested hard and repaired easily.' },
  { title: 'Openness', text: 'Trial results are shared openly and issues are fixed quickly.' },
  { title: 'Independence in assurance', text: 'IV&V engineers work independently of the development team.' },
  { title: 'Operator first', text: 'We design with the people who will use the system.' },
];
