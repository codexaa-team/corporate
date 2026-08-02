"use client"
import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Mail, Facebook, Linkedin, ChevronRight, Instagram } from "lucide-react"
import { useGetAllCategoriesQuery } from "@/redux/api/categoryApi/categoryApi"
import { useGetSettingsQuery } from "@/redux/api/settingsApi"
import { FaXTwitter } from "react-icons/fa6";


const Footer = () => {
  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "News & Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ]

  const currentYear = new Date().getFullYear()

  const { data } = useGetAllCategoriesQuery(undefined)
  const { data: settingsData  } = useGetSettingsQuery()

  // Use dynamic settings data, or an empty object as a fallback
  const settings = (settingsData && typeof settingsData === "object" && "data" in settingsData)
    ? (settingsData as { data: any }).data
    : {};

  // Use dynamic social icons, or an empty array as a fallback
  const socialLinks = settings?.footer?.socialIcons ?? [];
  const productCategories = data?.data || []
  // Use the first location from settings, or undefined if not available
  const contactLocation = settings?.footer?.locations?.[0]

  // Define default fallback values for contact information
  const defaultAddress = "House #62 (2nd Floor), West Merul, Badda, Dhaka-1212, Bangladesh"
  const defaultPhone = "+880193-2710127"
  const defaultEmail = "info@janatatechnologies.com"

  // Prioritize dynamic data, fall back to defaults if dynamic data is not found
  const displayAddress = contactLocation?.address || defaultAddress
  const displayPhone = contactLocation?.phone || defaultPhone
  const displayEmail = contactLocation?.email || defaultEmail

  const socialIcons: { [key: string]: React.ElementType } = {
    facebook: Facebook,
    linkedin: Linkedin,
    twitter: FaXTwitter ,
    instagram: Instagram,
  }

  console.log("socialLinks", socialLinks)

  // Prioritize dynamic logo URL, fall back to a placeholder if not found
  const logoSrc = settings?.footer?.logo || "/placeholder.svg?height=80&width=250"

  return (
    <footer className="bg-[#0A192F] text-gray-200 py-16 border-t border-blue-950 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Company Info with Logo */}
          <div className="flex flex-col items-start md:col-span-1">
            <Link
              href="/"
              className="relative flex-shrink-0 flex items-center h-full mb-6"
              style={{ width: "250px", height: "80px" }}
            >
              <Image
                src={logoSrc || "/placeholder.svg"} // This will use the dynamic logo if available, otherwise the placeholder
                alt="Janata Logo"
                fill
                className="rounded-lg object-contain" // Added object-contain to prevent stretching
              />
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Janata Communications & Technologies, an IT-based company, started its journey in 2018 with a mission to
              provide the best services and authentic goods to its clients, helping them achieve their strategic goals
              by adding value.
            </p>
            <div className="flex space-x-5">
{
  socialLinks && socialLinks.length > 0 ? (
    socialLinks.map((link: { icon: string, url: string }, index: number) => {
      const IconComponent = socialIcons[link.icon.toLowerCase()]
      return IconComponent ? (
        <Link key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
          <IconComponent className="w-6 h-6" />
        </Link>
      ) : null
    })
  ) : (
    ""
  )
}
            </div>
          </div>
          {/* Column 2: Quick Links */}
          <div className="lg:pl-8">
            <h3 className="font-bold text-xl text-white mb-6 border-b-2 border-blue-500 pb-3 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {companyLinks.map((link, index) => (
                <li key={index} className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
                  <Link href={link.href} className="text-gray-300 hover:text-blue-400 transition-colors text-base">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Column 3: Product Categories */}
          <div className="lg:pl-8">
            <h3 className="font-bold text-xl text-white mb-6 border-b-2 border-blue-500 pb-3 inline-block">
              Product Categories
            </h3>
            <ul className="space-y-4">
              {productCategories.map((category: { name: string }, index: number) => (
                <li key={index} className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
                  <Link
                    href={"/products"} // Assuming all categories link to a generic products page
                    className="text-gray-300 hover:text-blue-400 transition-colors text-base"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Column 4: Contact Us */}
          <div className="lg:pl-8">
            <h3 className="font-bold text-xl text-white mb-6 border-b-2 border-blue-500 pb-3 inline-block">
              Contact Us
            </h3>
            <address className="not-italic space-y-4 text-base text-gray-300">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0 mt-1" />
                <p>{displayAddress}</p>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-blue-400 mr-3" />
                <p>{displayPhone}</p>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-blue-400 mr-3" />
                <p>{displayEmail}</p>
              </div>
            </address>
          </div>
        </div>
        {/* Copyright Section */}
        <div className="border-t border-blue-900 mt-16 pt-8 text-center text-sm text-gray-500">
         <p>


            &copy; {currentYear} Janata Communications & Technologies. All rights reserved.
            <br />
            Designed and Developed by <Link href="https://www.codexaa.com" target="_blank" className="text-blue-400 hover:underline">Codexaa Limited</Link>.

         </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
