'use client';

import { motion } from 'framer-motion';
import { Users, Award, TrendingUp } from 'lucide-react';
import { useHydration } from '../hooks/useHydration';
import { COMPANY_STATS } from '../../lib/company-stats';

const stats = [
  {
    id: 1,
    label: COMPANY_STATS.businessesServedLabel,
    value: COMPANY_STATS.businessesServed,
    icon: Users,
    description: COMPANY_STATS.businessesServedDescription,
    color: 'text-[#0047AB]',
    bg: 'bg-[#0047AB]/10',
  },
  {
    id: 2,
    label: COMPANY_STATS.projectsDeliveredLabel,
    value: COMPANY_STATS.projectsDelivered,
    icon: Award,
    description: COMPANY_STATS.projectsDeliveredDescription,
    color: 'text-[#00C896]',
    bg: 'bg-[#00C896]/10',
  },
  {
    id: 3,
    label: COMPANY_STATS.yearsOfExperienceLabel,
    value: COMPANY_STATS.yearsOfExperience,
    icon: TrendingUp,
    description: COMPANY_STATS.yearsOfExperienceDescription,
    color: 'text-[#FFD700]',
    bg: 'bg-[#FFD700]/10',
  },
];

export default function Stats() {
  const isHydrated = useHydration();

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl -z-10 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl -z-10 opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
            Impact by the Numbers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We deliver measurable results that help our clients grow and succeed in the digital landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <h3 className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                {isHydrated ? stat.value : '0+'}
              </h3>
              <p className="text-xl font-semibold text-[#1C1C1C] mb-2">{stat.label}</p>
              <p className="text-gray-500">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
