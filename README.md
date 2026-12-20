# 🚀 BitWorks - Digital Solutions Agency Website

A modern, responsive website for BitWorks, a web, mobile app, and data science agency helping Kenyan businesses, startups, and influencers digitize, scale, and grow through smart technology and data-driven innovation.
```bash
npm run deploy:vinext
```

## 🌟 Features

### ✨ Modern Design
- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)
- **Animated UI**: Smooth animations using Framer Motion
- **Brand Colors**: Royal Blue (#0047AB), Emerald Green (#00C896), and Gold (#FFD700)
- **Typography**: Poppins for headings, Inter for body text

### 📱 Pages
- **Home**: Hero section, services overview, stats, testimonials
- **Services**: Detailed service offerings with interactive modals
- **Portfolio**: Project showcase with case study modals
- **About**: Company story, team, mission, vision, values
- **Blog**: Article listings with search and filtering
- **Contact**: Contact form, company info, quick actions

### 🎯 Key Components
- **Navigation**: Sticky header with mobile menu
- **Hero Section**: Animated typewriter effect and CTAs
- **Services**: Interactive cards with detailed modals
- **Stats**: Animated counters with scroll triggers
- **Testimonials**: Auto-playing carousel with manual controls
- **Portfolio**: Filterable project grid with detailed modals
- **Footer**: Newsletter signup, social links, company info
- **WhatsApp Button**: Floating contact button

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Poppins, Inter)
- **TypeScript**: Full type safety
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bitworks
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
bitworks/
├── app/
│   ├── components/          # Reusable components
│   │   ├── Navigation.tsx   # Main navigation
│   │   ├── Hero.tsx         # Hero section
│   │   ├── Services.tsx     # Services section
│   │   ├── Stats.tsx        # Animated stats
│   │   ├── Testimonials.tsx # Testimonials carousel
│   │   └── Footer.tsx       # Footer component
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page
│   ├── about/               # About page
│   ├── blog/                # Blog page
│   ├── contact/             # Contact page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── public/                  # Static assets
├── package.json
└── README.md
```

## 🎨 Design System

### Colors
- **Primary Blue**: #0047AB
- **Accent Emerald**: #00C896
- **Accent Gold**: #FFD700
- **Charcoal**: #1C1C1C
- **White**: #FFFFFF

### Typography
- **Headings**: Poppins (Bold, 700)
- **Body**: Inter (Regular, 400)

### Spacing
- Consistent spacing using Tailwind's spacing scale
- Responsive breakpoints: sm, md, lg, xl

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎭 Animations

### Framer Motion Animations
- **Fade In Up**: Used for most content sections
- **Stagger**: Sequential animation of child elements
- **Hover Effects**: Scale, translate, and color transitions
- **Scroll Triggers**: Animations triggered on scroll
- **Typewriter Effect**: Animated text in hero section
- **Counter Animation**: Animated number counters

## 🔧 Customization

### Adding New Services
1. Update the `services` array in `Services.tsx`
2. Add corresponding modal content
3. Update the services page if needed

### Adding New Portfolio Items
1. Update the `projects` array in `portfolio/page.tsx`
2. Add project images to the `public` folder
3. Update project details and technologies

### Modifying Content
- **Text Content**: Update directly in component files
- **Images**: Replace images in the `public` folder
- **Colors**: Update CSS variables in `globals.css`
- **Fonts**: Modify font imports in `layout.tsx`

## 📈 Performance

- **Image Optimization**: Using Next.js Image component
- **Code Splitting**: Automatic with Next.js
- **Lazy Loading**: Images and components load on demand
- **Bundle Size**: Optimized with tree shaking
- **SEO**: Meta tags and structured data ready

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Compatible with static export
- **AWS**: Can be deployed as static site
- **Custom Server**: Use `npm run build` and `npm start`

## 📞 Contact Information

- **Email**: hello@bitworkske.com
- **Phone**: +254 707 615 535
- **Location**: Nairobi, Kenya
- **WhatsApp**: +254 707 615 535

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary to BitWorks. All rights reserved.

## 🙏 Acknowledgments

- **Next.js Team**: For the amazing framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Framer Motion**: For smooth animations
- **Lucide**: For beautiful icons

---

**Built with ❤️ by BitWorks**

*Turning Ideas into Digital Reality*