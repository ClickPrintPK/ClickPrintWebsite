import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import ContactPage from './pages/ContactPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import RefundPage from './pages/RefundPage'

export const SITE_URL = 'https://clickprint.pk'

// Shared by browser routing and the static build. Keep public/sitemap.xml in sync.
export const siteRoutes = [
  {
    path: '/',
    title: 'ClickPrint | Online Printing in Pakistan – Upload, Pay, Collect',
    description: 'Print documents online with ClickPrint in Pakistan. Upload files, choose a nearby print shop, pay online and collect your prints when they’re ready.',
    Component: HomePage,
  },
  {
    path: '/register',
    title: 'Register Your Print Shop on ClickPrint – Get Pre-Paid Orders',
    description: 'Register your print shop on ClickPrint to receive pre-paid orders. Share your shop details and our team will help you get started with online printing.',
    Component: RegisterPage,
  },
  {
    path: '/contact',
    title: 'Contact ClickPrint | WhatsApp, Email & Phone Support',
    description: 'Contact ClickPrint for help with printing, payments or shop registration in Pakistan. Reach our support team by WhatsApp, email, phone or our contact form.',
    Component: ContactPage,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | ClickPrint Pakistan',
    description: 'Read how ClickPrint collects, uses and protects your personal information, uploaded documents and payment details when you use our online printing service.',
    Component: PrivacyPage,
  },
  {
    path: '/terms',
    title: 'Terms of Service | ClickPrint Pakistan',
    description: 'Read the terms for using ClickPrint in Pakistan, including print orders, wallet payments, collecting prints and your responsibilities when using the service.',
    Component: TermsPage,
  },
  {
    path: '/refund',
    title: 'Refund Policy | ClickPrint Pakistan',
    description: 'Learn about ClickPrint’s refund policy for print jobs and wallet payments, including eligibility, cancellations and how to contact support for help.',
    Component: RefundPage,
  },
] as const
