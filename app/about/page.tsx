'use client';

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
    description: 'To empower Kenyan businesses with cutting-edge digital solutions that drive growth, innovation, and sustainable success in the digital economy.',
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
    name: 'John Mwangi',
    role: 'Founder & CEO',
    bio: 'Full-stack developer with 8+ years experience in building scalable web applications. Passionate about using technology to solve real-world problems in Kenya.',
    image: 'JM',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    },
    expertise: ['React', 'Node.js', 'Python', 'AWS']
  },
  {
    name: 'Sarah Wanjiku',
    role: 'Lead Designer',
    bio: 'UI/UX designer with a keen eye for creating intuitive and beautiful digital experiences. Specializes in mobile-first design and user research.',
    image: 'SW',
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
    image: 'DK',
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
    image: 'GA',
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
    description: 'Started BitWorks Kenya with a vision to transform how Kenyan businesses approach digital technology.',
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
                <section className="pt-20 pb-16 bg-gradient-to-br from-[#0047AB] to-[#00C896] text-white">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                      {/* Left Side - Content */}
                      <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 sm:space-y-8 text-center lg:text-left"
                      >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight px-4 sm:px-0">
                          About <span className="text-[#FFD700]">BitWorks Kenya</span>
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed px-4 sm:px-0 max-w-2xl mx-auto lg:mx-0">
                          We're a passionate team of developers, designers, and data scientists dedicated to transforming Kenyan businesses through innovative digital solutions.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start px-4 sm:px-0">
                          <a
                            href="/contact"
                            className="bg-[#FFD700] text-[#1C1C1C] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-[#E6C200] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
                          >
                            <span>Meet Our Team</span>
                            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                          </a>
                          <a
                            href="/portfolio"
                            className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white hover:text-[#0047AB] transition-colors text-center w-full sm:w-auto"
                          >
                            Our Story
                          </a>
                        </div>
                      </motion.div>

                      {/* Right Side - Visual - Desktop Only */}
                      <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={isHydrated ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                      >
                        <div className="relative">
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
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-[#1C1C1C] font-bold text-sm">I</span>
                              </div>
                              <p className="text-white text-sm font-medium">Innovation</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#00C896] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-white font-bold text-sm">Q</span>
                              </div>
                              <p className="text-white text-sm font-medium">Quality</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="w-8 h-8 bg-[#FF6B6B] rounded-full flex items-center justify-center mx-auto mb-2">
                                <span className="text-white font-bold text-sm">T</span>
                              </div>
                              <p className="text-white text-sm font-medium">Trust</p>
                            </motion.div>
                            <motion.div
                              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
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
                        className="relative lg:hidden flex justify-center items-center py-8"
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
                          <div className="relative z-10 w-48 h-48 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <div className="w-32 h-32 bg-gradient-to-br from-[#FFD700]/20 to-[#00C896]/20 rounded-full flex items-center justify-center">
                              <Users className="w-16 h-16 text-white/80" />
                            </div>
                          </div>

                          {/* Mobile Floating Elements */}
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

                          {/* Mobile Values Indicators */}
                          <motion.div
                            className="absolute top-4 -left-4 bg-white/95 rounded-xl p-3 shadow-lg max-w-[200px] backdrop-blur-sm"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 1 }}
                          >
                            <div className="flex items-center space-x-1 mb-1">
                              <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full"></div>
                              <div className="w-1.5 h-1.5 bg-[#FFD700] rounded-full"></div>
                              <div className="w-1.5 h-1.5 bg-[#FF6B6B] rounded-full"></div>
                            </div>
                            <p className="text-xs text-gray-700 font-medium">Our Values</p>
                          </motion.div>

                          <motion.div
                            className="absolute bottom-4 -right-4 bg-[#FFD700] rounded-xl p-3 shadow-lg max-w-[180px]"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isHydrated ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 1.5 }}
                          >
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-[#1C1C1C]" />
                              <span className="text-xs font-bold text-[#1C1C1C]">Excellence</span>
                            </div>
                            <p className="text-xs text-[#1C1C1C] mt-0.5">Quality First</p>
                          </motion.div>
                        </div>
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
                Founded in 2020, BitWorks Kenya emerged from a simple belief: technology should solve real problems and create opportunities for growth.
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
                  <div className="w-20 h-20 bg-gradient-to-br from-[#0047AB] to-[#00C896] rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {member.image}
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
                <button className="bg-[#0047AB] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#003A8A] transition-colors flex items-center justify-center space-x-2">
                  <Mail className="w-5 h-5" />
                  <span>Get in Touch</span>
                </button>
                <button className="border-2 border-[#0047AB] text-[#0047AB] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#0047AB] hover:text-white transition-colors">
                  View Our Work
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
