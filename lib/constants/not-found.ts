import {
  Info,
  Mail,
  Search
} from 'lucide-react';
import { Route } from 'next';

 interface DestinationItem {
  id: string;
  title: string;
  description: string;
  href: Route;
  icon: typeof Search;
}

export const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: 'find-jobs',
    title: 'Find Jobs',
    description: 'Explore active job listings close to your home.',
    href: '/jobs',
    icon: Search,
  },
 
  {
    id: 'about-us',
    title: 'About Us',
    description: 'Get support with account setups, resumes, and postings.',
    href: '/about-us',
    icon: Info,
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    description: 'Reach out directly to our moderation and support teams.',
    href: '/contact-us',
    icon: Mail,
  },
];
