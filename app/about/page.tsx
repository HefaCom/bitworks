'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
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
  Mail,
  Star
} from 'lucide-react';

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Mission',
    description: 'To empower Startups & businesses with cutting-edge digital solutions that drive growth, innovation, and sustainable success in the digital economy.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: 'Vision',
    description: 'To be the leading digital transformation partner in East Africa, recognized for our technical excellence and commitment to client success.',
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Values',
    description: 'We believe in integrity, innovation, and impact. Every project we undertake is driven by our passion for creating meaningful digital experiences.',
    color: 'from-purple-500 to-purple-600'
  }
];

const teamMembers = [
  {
    name: 'Hezron Okoko',
    role: 'Founder & CEO',
    bio: 'Full-stack developer with 8+ years experience in building scalable web & Mobile applications. Passionate about using technology, AI and data science to solve real-world problems in Kenya.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      twitter: 'https://x.com/_hezron__',
      linkedin: 'https://www.linkedin.com/in/hezron-okoko',
      github: 'https://github.com/HefaCom'
    },
    expertise: ['React', 'Node.js', 'Python', 'AWS', 'AI & ML', 'Data Science', 'Databases', 'Cloud Computing', 'PHP']
  },
  {
    name: 'Sarah Wanjiku',
    role: 'Lead Designer',
    bio: 'UI/UX designer with a keen eye for creating intuitive and beautiful digital experiences. Specializes in mobile-first design and user research.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    },
    expertise: ['Figma', 'Adobe XD', 'User Research', 'Prototyping']
  },
  {
    name: 'David Kimani',
    role: 'Data Scientist',
    bio: 'Machine learning engineer with expertise in predictive analytics and business intelligence. Helps businesses make data-driven decisions.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    },
    expertise: ['Python', 'TensorFlow', 'SQL', 'Tableau']
  },
  {
    name: 'Grace Akinyi',
    role: 'Mobile Developer',
    bio: 'Mobile app specialist with experience in both iOS and Android development. Focuses on creating performant and user-friendly mobile experiences.',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQH000a3bqHpjw/profile-displayphoto-scale_400_400/B4DZxXFKQjJUAk-/0/1770987498381?e=1772668800&v=beta&t=6SzqS0zqmIJzAv3FyTD24H8Icn8hzLH4YhXFHScLISw',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    },
    expertise: ['React Native', 'Swift', 'Kotlin', 'Flutter']
  }
];

const timeline = [
  {
    year: '2020',
    title: 'Company Founded',
    description: 'Started BitWorks with a vision to transform how Kenyan businesses approach digital technology.',
    icon: <Award className="w-6 h-6" />
  },
  {
    year: '2021',
    title: 'First Major Client',
    description: 'Secured our first enterprise client and delivered a comprehensive e-commerce platform with M-Pesa integration.',
    icon: <Users className="w-6 h-6" />
  },
  {
    year: '2022',
    title: 'Team Expansion',
    description: 'Grew our team to 8 members and expanded our service offerings to include data analytics and AI solutions.',
    icon: <Target className="w-6 h-6" />
  },
  {
    year: '2023',
    title: '100+ Projects',
    description: 'Reached the milestone of completing over 100 successful projects for clients across various industries.',
    icon: <CheckCircle className="w-6 h-6" />
  },
  {
    year: '2024',
    title: 'Regional Expansion',
    description: 'Expanded our services to other East African countries and launched our influencer management platform.',
    icon: <ArrowRight className="w-6 h-6" />
  }
];

const achievements = [
  {
    number: '120+',
    label: 'Projects Completed',
    description: 'Successfully delivered digital solutions across various industries'
  },
  {
    number: '85%',
    label: 'Client Retention',
    description: 'Long-term partnerships with satisfied clients'
  },
  {
    number: '30+',
    label: 'Startups Scaled',
    description: 'Helped startups grow from idea to market leaders'
  },
  {
    number: '24hrs',
    label: 'Avg. Response Time',
    description: 'Quick response to client inquiries and support requests'
  }
];

export default function AboutPage() {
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
          {/* Background Curve */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-0">
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] sm:h-[100px] lg:h-[150px] fill-white">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
              <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
              <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
            </svg>
          </div>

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
                  We're a passionate team of developers, designers, and data scientists dedicated to transforming and scaling businesses through innovative digital solutions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                  <Link
                    href="/contact"
                    className="bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 min-w-[180px]"
                  >
                    <span>Meet Our Team</span>
                    <div className="bg-white/20 rounded-full p-1 ml-2">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                  <Link
                    href="/portfolio"
                    className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center min-w-[180px]"
                  >
                    Our Story
                  </Link>
                </div>

                {/* Business Excellence Badge for Desktop */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="hidden lg:flex mt-12 bg-white rounded-xl shadow-2xl p-4 max-w-md items-center gap-4 relative transform hover:scale-105 transition-transform duration-300"
                >
                  <div className="relative w-16 h-16 flex-shrink-0">
                    {/* Gold Seal Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border-2 border-[#FAFAD2] z-10">
                      <div className="text-center">
                        <span className="block text-[12px] font-bold text-[#8B4513] leading-none">100%</span>
                        <span className="block text-[10px] font-bold text-[#8B4513] leading-tight">BEST</span>
                      </div>
                    </div>
                    {/* Ribbon tails */}
                    <div className="absolute bottom-[-6px] left-[10px] w-4 h-6 bg-[#DAA520] transform rotate-12 z-0 clip-ribbon"></div>
                    <div className="absolute bottom-[-6px] right-[10px] w-4 h-6 bg-[#B8860B] transform -rotate-12 z-0 clip-ribbon"></div>
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-bold text-lg">100% Best, Choice Of Clients</p>
                    <p className="text-[#0047AB] font-bold text-base">Business Excellence</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Side - Visual - Desktop Only */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative transform scale-90">
                  {/* Background Circle */}
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full border-4 border-white/20 rounded-full"></div>
                  </motion.div>

                  {/* Team Values Grid */}
                  <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">I</span>
                      </div>
                      <p className="text-white text-sm font-medium">Innovation</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">Q</span>
                      </div>
                      <p className="text-white text-sm font-medium">Quality</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">T</span>
                      </div>
                      <p className="text-white text-sm font-medium">Trust</p>
                    </motion.div>
                    <motion.div
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/10"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-[#1C1C1C] font-bold text-sm">E</span>
                      </div>
                      <p className="text-white text-sm font-medium">Excellence</p>
                    </motion.div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute -top-4 -right-4 w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? {
                      y: [0, -10, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Users className="w-8 h-8 text-[#1C1C1C]" />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? {
                      y: [0, 10, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <Star className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Mobile Visual - Simple floating elements */}
              <motion.div
                className="relative lg:hidden flex flex-col justify-center items-center py-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative w-64 h-64 flex items-center justify-center">
                  {/* Mobile Background Circle */}
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    animate={isHydrated ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full border-2 border-white/20 rounded-full"></div>
                  </motion.div>

                  {/* Mobile Central Visual */}
                  <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                      <Users className="w-16 h-16 text-white/80" />
                    </div>
                  </div>

                  {/* Mobile Floating Elements - Retained from About page but adjusted opacity/position slightly to match services outline if needed */}
                  <motion.div
                    className="absolute -top-2 -right-2 w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? {
                      y: [0, -8, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Star className="w-6 h-6 text-[#1C1C1C]" />
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#00C896] rounded-full flex items-center justify-center shadow-lg"
                    animate={isHydrated ? {
                      y: [0, 8, 0],
                      scale: [1, 1.1, 1]
                    } : { y: 0, scale: 1 }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  >
                    <Users className="w-5 h-5 text-white" />
                  </motion.div>
                </div>

                {/* Business Excellence Badge for Mobile */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 bg-white rounded-xl shadow-xl p-3 flex items-center gap-3 relative max-w-xs"
                >
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg border border-[#FAFAD2]">
                      <div className="text-center">
                        <span className="block text-[9px] font-bold text-[#8B4513] leading-none">100%</span>
                        <span className="block text-[8px] font-bold text-[#8B4513] leading-tight">BEST</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-800 font-bold text-sm">100% Best Choice</p>
                    <p className="text-[#5D8CA6] font-bold text-xs">Business Excellence</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group"
                >
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${value.color} flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {value.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-[#1C1C1C] mb-4">
                    {value.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
                Our Story
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Founded in 2020, BitWorks emerged from a simple belief: technology should solve real problems and create opportunities for growth.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="space-y-6 text-gray-700 leading-relaxed">
                  <p>
                    What started as a small team of passionate developers has grown into a full-service digital agency serving clients across Kenya and East Africa. We've always believed that the best technology solutions come from understanding the unique challenges and opportunities in our local market.
                  </p>
                  <p>
                    From our first project—a simple website for a local restaurant—to complex enterprise solutions for multinational companies, we've maintained our commitment to quality, innovation, and client success. Every project teaches us something new and helps us better serve our community.
                  </p>
                  <p>
                    Today, we're proud to be at the forefront of digital transformation in Kenya, helping businesses of all sizes leverage technology to achieve their goals and make a positive impact in their communities.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                      <span>Local market expertise</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                      <span>Proven track record</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                      <span>Cutting-edge technology</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                      <span>Dedicated support</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#FFD700]" />
                      <span>Competitive pricing</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Key milestones in our growth and evolution as a leading digital agency in Kenya.
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#0047AB] to-[#00C896]"></div>

              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="space-y-12"
              >
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white p-6 rounded-xl shadow-lg">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white">
                            {item.icon}
                          </div>
                          <div className="text-2xl font-bold text-[#0047AB]">
                            {item.year}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="w-4 h-4 bg-[#0047AB] rounded-full border-4 border-white shadow-lg z-10"></div>

                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Talented individuals united by a passion for technology and a commitment to excellence.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[#0047AB]/20">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">
                    {member.name}
                  </h3>

                  <div className="text-[#0047AB] font-medium mb-4">
                    {member.role}
                  </div>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-center space-x-3">
                    <a
                      href={member.social.linkedin}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#0047AB] hover:text-white transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#0047AB] hover:text-white transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={member.social.github}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#0047AB] hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 bg-[#0047AB] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our Achievements
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Numbers that reflect our commitment to excellence and client success.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                    <div className="text-4xl md:text-5xl font-bold text-[#FFD700] mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-lg font-bold text-white mb-2">
                      {achievement.label}
                    </div>
                    <div className="text-white/80 text-sm">
                      {achievement.description}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6">
                Ready to Work With Us?
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's discuss your project and see how we can help transform your business with innovative digital solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <button className="bg-[#0047AB] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#003A8A] transition-colors flex items-center justify-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Get in Touch</span>
                  </button>
                </Link>
                <Link href="/portfolio">
                  <button className="border-2 border-[#0047AB] text-[#0047AB] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#0047AB] hover:text-white transition-colors">
                    View Our Work
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
