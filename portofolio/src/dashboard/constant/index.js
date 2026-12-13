import { 
  Home, 
  Settings,
  Briefcase,
  IdCard,
  LayoutTemplate,
  Link2,
  Mail,
  MessageSquareQuote,
  Navigation,
  Share2,
  Sparkles,
  UserRound,
  Wrench
 } from 'lucide-react'

export const sidebarItems = [
  {
    label: 'Dashboard',
    icon: Home,
    to: '/dashboard',
    end: true,
  },
  {
    label: 'Brand',
    icon: IdCard,
    to: '/dashboard/brand',
    end: true,
  },
  {
    label: 'Hero',
    icon:LayoutTemplate,
    to: '/dashboard/hero',
    end:true,
  },
  {
    label: 'About',
    icon: Settings,
    to: '/dashboard/about',
    end:true,
  },
  {
    label: 'Contact',
    icon:UserRound,
    to: '/dashboard/contact',
    end:true,
  },
  {
    label: 'NavLinks',
    icon:Link2,
    to: '/dashboard/navlinks',
    end:true,
  },
  {
    label: 'Socials',
    icon:Share2,
    to: '/dashboard/socials',
    end:true,
  },
  {
    label: 'Skills',
    icon:Sparkles,
    to: '/dashboard/skills',
    end:true,
  },
  {
    label: 'Projects',
    icon:Briefcase,
    to: '/dashboard/projects',
    end:true,
  },
  {
    label: 'Services',
    icon:Wrench,
    to: '/dashboard/services',
    end:true,
  },
  {
    label: 'Testimonials',
    icon:MessageSquareQuote,
    to: '/dashboard/testimonials',
    end:true,
  },
  {
    label: 'Message',
    icon:Mail,
    to: '/dashboard/messages',
    end:true,
  }
]
