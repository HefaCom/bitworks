'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import { COMPANY_STATS } from '../../lib/company-stats';
import Image from 'next/image';
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
  Linkedin,
  Twitter,
  Github,
  TrendingUp,
} from 'lucide-react';

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Mission',
    description: 'To empower businesses and startups with cutting-edge digital solutions that drive growth, innovation, and sustainable success in the modern digital economy.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: 'Vision',
    description: 'To be a premier global digital engineering partner, recognized for our technical excellence, speed of delivery, and commitment to client success.',
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Values',
    description: 'We believe in integrity, innovation, and measurable impact. Every project we build is driven by our passion for creating high-converting, reliable digital experiences.',
    color: 'from-purple-500 to-purple-600'
  }
];

const teamMembers = [
  {
    name: 'Hezron Okoko',
    role: 'Founder & Lead Engineer',
    bio: 'Full-stack developer with 8+ years experience in building scalable web & mobile applications. Passionate about cloud architecture, modern full-stack systems, and AI automation.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      twitter: 'https://x.com/_hezron__',
      linkedin: 'https://www.linkedin.com/in/hezron-okoko',
      github: 'https://github.com/HefaCom'
    },
    expertise: ['Next.js', 'React', 'TypeScript', 'Python', 'AWS', 'AI & ML', 'PostgreSQL', 'API Integrations']
  },
  {
    name: 'Sarah Wanjiku',
    role: 'Lead UI/UX Designer',
    bio: 'UI/UX designer with a keen eye for creating intuitive and conversion-focused digital experiences. Specializes in design systems, user research, and responsive interfaces.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      linkedin: 'https://www.linkedin.com/company/bitworkske/',
      twitter: '',
      github: ''
    },
    expertise: ['Figma', 'Design Systems', 'User Research', 'Conversion Design']
  },
  {
    name: 'David Kimani',
    role: 'Data & Cloud Engineer',
    bio: 'Data engineer with expertise in analytics pipelines, database optimization, and cloud architecture. Helps businesses make data-driven decisions.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      linkedin: 'https://www.linkedin.com/company/bitworkske/',
      twitter: '',
      github: ''
    },
    expertise: ['Python', 'SQL', 'PostgreSQL', 'ETL Pipelines', 'Cloud Architecture']
  },
];

const timeline = [
  {
    year: '2021',
    title: 'Company Founded',
    description: 'Started BitWorks with a vision to build world-class digital products and high-performance engineering for modern businesses.',
    icon: <Award className="w-6 h-6" />
  },
  {
    year: '2022',
    title: 'Payment & Platform Engineering',
    description: 'Delivered high-volume e-commerce platforms, secure API checkout systems, and custom web applications.',
    icon: <Users className="w-6 h-6" />
  },
  {
    year: '2023',
    title: 'Data & Automation Expansion',
    description: 'Expanded service offerings to include custom data analytics pipelines, automated lead workflows, and cloud architecture.',
    icon: <Target className="w-6 h-6" />
  },
  {
    year: '2024+',
    title: 'Global Delivery',
    description: 'Delivering full-stack engineering, custom software, and SEO marketing for clients worldwide.',
    icon: <ArrowRight className="w-6 h-6" />
  }
];

const achievements = [
  {
    number: COMPANY_STATS.projectsDelivered,
    label: COMPANY_STATS.projectsDeliveredLabel,
    description: COMPANY_STATS.projectsDeliveredDescription
  },
  {
    number: COMPANY_STATS.businessesServed,
    label: COMPANY_STATS.businessesServedLabel,
    description: COMPANY_STATS.businessesServedDescription
  },
  {
    number: COMPANY_STATS.yearsOfExperience,
    label: COMPANY_STATS.yearsOfExperienceLabel,
    description: COMPANY_STATS.yearsOfExperienceDescription
  },
  {
    number: COMPANY_STATS.responseTime,
    label: COMPANY_STATS.responseTimeLabel,
    description: COMPANY_STATS.responseTimeDescription
  }
];

export default function AboutClient() {
  const isHydrated = useHydration();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen mt-20">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 bg-gradient-to-br from-[#0047AB] to-[#00C896] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 sm:space-y-8 text-center lg:text-left"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight px-4 sm:px-0 text-white">
                  About <span className="text-[#FFD700]">BitWorks</span>
                </h1>
                <p className="text-lg sm:text-xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-xl mx-auto lg:mx-0 font-light">
                  We are a team of software engineers, product designers, and data specialists dedicated to engineering high-performance digital solutions for businesses and startups worldwide.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                  <Link
                    href="/contact"
                    className="bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 min-w-[180px]"
                  >
                    <span>Start a Project</span>
                    <div className="bg-white/20 rounded-full p-1 ml-2">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                  <Link
                    href="/portfolio"
                    className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center min-w-[180px]"
                  >
                    Our Work
                  </Link>
                </div>
              </motion.div>

              {/* Right Side - Visual */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-white space-y-6">
                  <h3 className="text-2xl font-bold text-[#FFD700]">Engineering Excellence</h3>
                  <p className="text-white/90 leading-relaxed text-sm">
                    BitWorks delivers modern full-stack web and mobile development, cloud architectures, and intelligent automation built specifically for performance, scale, and high conversion.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div>
                      <div className="text-2xl font-bold text-[#00C896]">{COMPANY_STATS.projectsDelivered}</div>
                      <div className="text-xs text-white/70">Delivered Solutions</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#FFD700]">{COMPANY_STATS.responseTime}</div>
                      <div className="text-xs text-white/70">Support Response</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">Our Core Values</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide how we build, communicate, and deliver for our clients.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val, idx) => (
                <div key={idx} className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${val.color} text-white flex items-center justify-center mb-6`}>
                    {val.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-3">{val.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">Our Journey</h2>
              <p className="text-gray-600">How BitWorks grew into a trusted digital engineering partner.</p>
            </div>
            <div className="space-y-8">
              {timeline.map((item, idx) => (
                <div key={idx} className="flex gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm items-start">
                  <div className="w-16 h-16 bg-[#0047AB]/10 text-[#0047AB] rounded-2xl flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {item.year}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1C1C1C] mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">Leadership Team</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Experienced engineers and designers dedicated to client success.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="p-8 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
                  <div className="relative w-28 h-28 rounded-full overflow-hidden mb-6 border-4 border-[#0047AB]/20">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-1">{member.name}</h3>
                  <div className="text-sm font-semibold text-[#0047AB] mb-4">{member.role}</div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{member.bio}</p>
                  <div className="flex flex-wrap gap-1.5 justify-center mb-6 mt-auto">
                    {member.expertise.map((exp, eIdx) => (
                      <span key={eIdx} className="px-2.5 py-1 bg-white border border-gray-200 text-gray-700 rounded-full text-xs font-medium">
                        {exp}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0047AB] hover:text-white transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0047AB] hover:text-white transition-colors"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0047AB] hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-20 bg-[#0047AB] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {achievements.map((ach, idx) => (
                <div key={idx} className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                  <div className="text-4xl font-bold text-[#FFD700] mb-2">{ach.number}</div>
                  <div className="font-semibold text-white mb-1">{ach.label}</div>
                  <div className="text-xs text-white/75">{ach.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
