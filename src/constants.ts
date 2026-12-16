import { NavLink, Stat, Service, Course, Testimonial } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Exporters', href: '#exporters' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Success Stories', href: '#success' },
  { label: 'Community', href: '#community' },
];

export const STATS: Stat[] = [
  { value: '500', label: 'Exporters Mentored', suffix: '+' },
  { value: '45', label: 'Countries Reached', suffix: '' },
  { value: '12', label: 'Trading Portals', suffix: '' },
  { value: '98', label: 'Success Rate', suffix: '%' },
];

export const SERVICES: Service[] = [
  {
    id: 'compliance',
    title: 'Trade Compliance',
    description: 'Master the legal landscape of international trade with our expert compliance guidance and documentation support.',
    icon: 'ShieldCheck',
  },
  {
    id: 'logistics',
    title: 'Global Logistics',
    description: 'Optimize your supply chain with intelligent shipping routes and reliable logistics partners worldwide.',
    icon: 'Ship',
  },
  {
    id: 'marketplace',
    title: 'Marketplace Integration',
    description: 'Scale your business on global platforms like Amazon, eBay, and Etsy with our proven growth strategies.',
    icon: 'Globe',
  },
];

export const COURSES: Course[] = [
  {
    id: 'master-class',
    title: 'Export Masterclass 2024',
    tag: 'Advanced',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800',
    duration: '12 Weeks',
  },
  {
    id: 'amazon-global',
    title: 'Amazon Global Selling',
    tag: 'Beginner',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    duration: '4 Weeks',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Arjun Mehta',
    role: 'Founder',
    company: 'Mehta Handlooms',
    content: 'Export Out Of India transformed our small boutique into a global brand. Their mentorship gave us the confidence to reach European markets.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'CEO',
    company: 'NatureQuest Exports',
    content: 'The community support is unparalleled. Whenever I faced a logistics hurdle, the ecosystem provided an immediate solution.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
  },
];
