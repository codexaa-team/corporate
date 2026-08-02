
"use client";

import { motion, type Variants } from "framer-motion";
import {
  Sparkles,
  Users,
  Headset,
  Shield,
  MapPin,
  Award,
  Star,
} from "lucide-react";

// Simple, elegant animations
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const PrettyWhyChooseUs = () => {
  // Removed hoveredCard as it is not used

  const advantages = [
    {
      id: 1,
      icon: Users,
      title: "Expert & Certified Team",
      description:
        "Our highly skilled professionals are certified in the latest networking technologies.",

      stat: "50+ Experts",
    },
    {
      id: 2,
      icon: Headset,
      title: "24/7 Dedicated Support",
      description:
        "Receive round-the-clock technical assistance whenever you need it.",

      stat: "Always Available",
    },
    {
      id: 3,
      icon: Shield,
      title: "Unwavering Reliability",
      description:
        "Benefit from solutions built for maximum uptime and consistent performance.",

      stat: "99.9% Uptime",
    },
    {
      id: 4,
      icon: MapPin,
      title: "Local Presence & Fast Service",
      description:
        "As a local provider, we offer rapid response times and personalized service.",

      stat: "< 2hr Response",
    },
    {
      id: 5,
      icon: Award,
      title: "Quality & Innovation",
      description:
        "We deliver cutting-edge solutions with a commitment to uncompromising quality.",

      stat: "Award Winning",
    },
    {
      id: 6,
      icon: Sparkles,
      title: "Customer-Centric Approach",
      description:
        "We prioritize your needs, ensuring tailored solutions and exceptional satisfaction every step of the way.",

      stat: "100% Focused",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white to-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>Why Choose Us</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Your 
{" "}
 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Success
            </span>, our mission 
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            We go beyond technology to provide exceptional service and true
            partnership for your business success.
          </motion.p>
        </div>

        {/* Advantages Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {advantages.map((advantage) => (
            <motion.div
              key={advantage.id}
              variants={fadeInUp}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 h-full flex flex-col text-center">
                {/* Icon */}
                <div
                  className={`w-14 h-14 bg-gradient-to-r bg-[#164897] rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}
                >
                  <advantage.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {advantage.description}
                  </p>

                  {/* Stat */}
                  <div className="flex items-center justify-center gap-2 mt-auto">
                    <Star className={`w-4 h-4`} />
                    <span className={`text-sm font-semibold`}>
                      {advantage.stat}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-2 ">
                Trusted by Industry Leaders
              </h3>
              <p className="text-gray-600">
                Join hundreds of satisfied clients who chose excellence
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: "Happy Clients", value: "500+" },
                { label: "Projects Completed", value: "1,200+" },
                { label: "Years Experience", value: "15+" },
                { label: "Team Members", value: "50+" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrettyWhyChooseUs;
