import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Home, Info, ShoppingBag, Users, FileText, Mail, Settings, HelpCircle, Briefcase, BookOpen, Shield, MapPin } from 'lucide-react';

interface SitemapItem {
  title: string;
  icon: React.ReactNode;
  children?: SitemapItem[];
}

const sitemapData: SitemapItem[] = [
  {
    title: 'Home',
    icon: <Home className="w-5 h-5" />,
  },
  {
    title: 'About',
    icon: <Info className="w-5 h-5" />,
    children: [
      { title: 'Our Story', icon: <BookOpen className="w-4 h-4" /> },
      { title: 'Team', icon: <Users className="w-4 h-4" /> },
      { title: 'Careers', icon: <Briefcase className="w-4 h-4" /> },
      { title: 'Locations', icon: <MapPin className="w-4 h-4" /> },
    ],
  },
  {
    title: 'Products',
    icon: <ShoppingBag className="w-5 h-5" />,
    children: [
      { title: 'Categories', icon: <FileText className="w-4 h-4" /> },
      { title: 'New Arrivals', icon: <ShoppingBag className="w-4 h-4" /> },
      { title: 'Best Sellers', icon: <ShoppingBag className="w-4 h-4" /> },
      { title: 'Sale', icon: <ShoppingBag className="w-4 h-4" /> },
    ],
  },
  {
    title: 'Services',
    icon: <Settings className="w-5 h-5" />,
    children: [
      { title: 'Consulting', icon: <Briefcase className="w-4 h-4" /> },
      { title: 'Support', icon: <HelpCircle className="w-4 h-4" /> },
      { title: 'Training', icon: <BookOpen className="w-4 h-4" /> },
    ],
  },
  {
    title: 'Resources',
    icon: <BookOpen className="w-5 h-5" />,
    children: [
      { title: 'Blog', icon: <FileText className="w-4 h-4" /> },
      { title: 'Documentation', icon: <FileText className="w-4 h-4" /> },
      { title: 'FAQ', icon: <HelpCircle className="w-4 h-4" /> },
      { title: 'Case Studies', icon: <FileText className="w-4 h-4" /> },
    ],
  },
  {
    title: 'Contact',
    icon: <Mail className="w-5 h-5" />,
    children: [
      { title: 'Contact Form', icon: <Mail className="w-4 h-4" /> },
      { title: 'Support', icon: <HelpCircle className="w-4 h-4" /> },
      { title: 'Locations', icon: <MapPin className="w-4 h-4" /> },
    ],
  },
];

const legalLinks: SitemapItem[] = [
  { title: 'Privacy Policy', icon: <Shield className="w-4 h-4" /> },
  { title: 'Terms of Service', icon: <FileText className="w-4 h-4" /> },
  { title: 'Cookie Policy', icon: <FileText className="w-4 h-4" /> },
  { title: 'Accessibility', icon: <Users className="w-4 h-4" /> },
];

function SitemapLink({ item, isChild = false }: { item: SitemapItem; isChild?: boolean }) {
  return (
    <a
      href="#"
      className={`flex items-center gap-2 text-blue-600 hover:text-blue-800 hover:underline transition-colors ${
        isChild ? 'text-sm' : ''
      }`}
    >
      {item.icon}
      <span>{item.title}</span>
    </a>
  );
}

function SitemapSection({ item }: { item: SitemapItem }) {
  return (
    <div className="space-y-3">
      <SitemapLink item={item} />
      {item.children && item.children.length > 0 && (
        <div className="ml-8 space-y-2 border-l-2 border-gray-200 pl-4">
          {item.children.map((child, index) => (
            <SitemapLink key={index} item={child} isChild />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sitemap() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-slate-900 mb-3">Site Map</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Navigate through our website's complete structure. Find all pages and sections organized hierarchically for easy access.
          </p>
        </div>

        <Card className="p-8 shadow-lg">
          <div className="space-y-8">
            <div>
              <h2 className="text-slate-900 mb-6">Main Navigation</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sitemapData.map((section, index) => (
                  <SitemapSection key={index} item={section} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-slate-900 mb-4">Legal & Policies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {legalLinks.map((link, index) => (
                  <SitemapLink key={index} item={link} />
                ))}
              </div>
            </div>

            <Separator />

            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-slate-600 text-center text-sm">
                Can't find what you're looking for?{' '}
                <a href="#" className="text-blue-600 hover:underline">
                  Contact our support team
                </a>
              </p>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8 text-slate-500 text-sm">
          Last updated: October 28, 2025
        </div>
      </div>
    </div>
  );
}
