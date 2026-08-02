"use client"

 
import { motion, type Variants } from "framer-motion"
import Link from "next/link"
import { Network, Wifi, Globe, Server, ArrowRight, Lightbulb, Shield, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

// Simple, elegant animations
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

// Replace colorThemes with a single color value
const solutionColor = "bg-[#164897]"

const PrettySolutionsOverview = () => {
  // Removed hoveredCard as it is not used

  const solutions = [
    {
      id: 1,
      icon: Network,
      title: "Structure Network",
      description: "Robust wired & wireless infrastructure for seamless operations.",
      href: "/solutions/structure-network",
    },
    {
      id: 2,
      icon: Wifi,
      title: "Enterprise Wi-Fi",
      description: "Secure, high-capacity wireless networks for large organizations.",
      href: "/solutions/enterprise-wi-fi",
    },
    {
      id: 3,
      icon: Globe,
      title: "Wireless Broadband",
      description: "High-speed internet access to remote areas & challenging locations.",
      href: "/solutions/wireless-broadband",
    },
    {
      id: 4,
      icon: Server,
      title: "Data Center",
      description: "State-of-the-art facilities ensuring optimal performance & data security.",
      href: "/solutions/data-center",
    },
    {
      id: 5,
      icon: Shield,
      title: "Security",
      description: "Comprehensive protection against cyber threats for your digital assets.",
      href: "/solutions/security",
    },
    {
      id: 6,
      icon: Eye,
      title: "CCTV Surveillance",
      description: "Intelligent video monitoring systems for enhanced property security.",
      href: "/solutions/cctv-surveillance",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Our Solutions</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
     Smart {" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Technology
            </span>{" "}
, Seamless Solutions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Clean, powerful technology solutions designed with simplicity and elegance in mind.
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {solutions.map((solution) => (
            <motion.div
              key={solution.id}
              variants={fadeInUp}
              // Removed onHoverStart and onHoverEnd as they are not used
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 h-full flex flex-col">
                {/* Icon */}
                <div
                  className={`w-14 h-14 ${solutionColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <solution.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{solution.description}</p>
                </div>

                {/* Button */}
                <Link href={solution.href}>
                  <Button
                    className={`w-full ${solutionColor} hover:opacity-90 text-white rounded-xl transition-all duration-300 group-hover:shadow-lg`}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
 
      </div>
    </section>
  )
}

export default PrettySolutionsOverview
