'use client'
import React, { useState, useEffect, useRef } from 'react'
import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  Zap, 
  Heart,
  Code,
  Smartphone,
  Monitor,
  ChevronRight,
  Play,
  CheckCircle,
  Star,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Github,
  Twitter,
  LucideTwitter
} from 'lucide-react'
import Button from './common/Button'

// Intersection Observer Hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, { threshold: 0.1, ...options })

    const currentElement = elementRef.current
    if (currentElement) {
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [])

  return [elementRef, isIntersecting]
}

// Animated Counter Component
const AnimatedCounter = ({ target, suffix = '', prefix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const [ref, isVisible] = useIntersectionObserver()

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true)
      let startTime = null
      const startValue = 0
      const endValue = target

      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        const currentCount = Math.floor(progress * (endValue - startValue) + startValue)
        
        setCount(currentCount)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      requestAnimationFrame(animate)
    }
  }, [isVisible, hasAnimated, target, duration])

  return (
    <span ref={ref} className="font-bold text-2xl sm:text-3xl lg:text-4xl text-primary-white">
      {prefix}{count}{suffix}
    </span>
  )
}

const AboutPage = () => {
  const [heroRef, heroVisible] = useIntersectionObserver()
  const [missionRef, missionVisible] = useIntersectionObserver()
  const [teamRef, teamVisible] = useIntersectionObserver()
  const [valuesRef, valuesVisible] = useIntersectionObserver()
  const [statsRef, statsVisible] = useIntersectionObserver()

  // Company Stats
  const stats = [
    { label: 'Production Systems Shipped', value: 42, suffix: '+', icon: Award },
    { label: 'Countries of Clients', value: 11, suffix: '', icon: Globe },
    { label: 'Founded', value: 2022, suffix: '', icon: Calendar },
    { label: 'Team Members', value: 8, suffix: '', icon: Users }
  ]

  // Core Values
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We embrace cutting-edge technologies and creative solutions to deliver exceptional results.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our priority. We work closely with clients to understand and exceed expectations.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in code quality, design, and project delivery.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Zap,
      title: 'Agile & Fast',
      description: 'Quick turnarounds without compromising quality. We adapt and deliver efficiently.',
      color: 'from-orange-500 to-red-500'
    }
  ]

  // Team Members
  const teamMembers = [
    {
      name: 'Obaid Ur Rahman Zia',
      role: 'Founder & CEO',
      image: '/images/team/obaid.png',
      bio: '',
      social: {}
    },
    {
      name: 'Mahin Ul Huque Mridha',
      role: 'CFO & Co-founder',
      image: 'none',
      bio: '',
      social: {}
    },
    {
      name: 'Rafi Qur Rahman',
      role: 'Marketing Manager & Media Lead',
      image: 'none',
      bio: '',
      social: {}
    },
    {
      name: 'Hassan Shakeel',
      role: 'Content Director',
      image: 'none',
      bio: '',
      social: {}
    },
    {
      name: 'Farhan Labib',
      role: 'Cinematographer & Assistant Content Director',
      image: 'none',
      bio: '',
      social: {}
    },
    {
      name: 'Muhammad Kashif',
      role: 'Junior Developer',
      image: 'none',
      bio: '',
      social: {}
    },
    {
      name: 'Muhammad Muneeb',
      role: 'Development Intern',
      image: '/images/team/muneeb.jpeg',
      bio: '',
      social: {}
    },
    {
      name: 'Saad Khalid',
      role: 'Video Editing Intern',
      image: 'none',
      bio: '',
      social: {}
    },
  ]

  // Services Overview
  const services = [
    {
      icon: Globe,
      title: 'Software Development',
      description: 'Custom software, websites and web applications'
    },
    {
      icon: Smartphone,
      title: 'Application Development',
      description: 'iOS and Android mobile applications'
    },
    {
      icon: Zap,
      title: 'AI Systems',
      description: 'AI automation, machine learning and data science'
    },
    {
      icon: Code,
      title: 'Plivix ERP',
      description: 'Our own ERP for real estate, hospitals, manufacturing, CRM, schools, monitoring and more'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-primary via-dark-blue to-dark-blue text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-dark-blue rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-primary rounded-full opacity-20 animate-pulse delay-500"></div>
        
        <div className="relative  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div 
              className="text-center lg:text-left"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 0.8s ease-out'
              }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                About <span className="bg-gradient-to-r from-primary font-normal !font-primary to-white bg-clip-text text-transparent">Plivix</span>
                <br />Technologies
              </h1>
              
              <p className="text-lg sm:text-xl text-blue-100 mb-8 leading-relaxed">
                Software that runs your business. We provide software development and AI systems (AI automation, machine learning and data science), and sell our own ERP product, for growing companies in Bangladesh, Pakistan and abroad, with one senior team and one fixed price. Founded in 2022, our name stands for PLI (Progress, Logic &amp; Innovation) and VIX (Vision, Intelligence &amp; X).
              </p>
              
              {/* <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button >
                  Our Story
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button variant='floating'>
                  <Play className="w-5 h-5" />
                  Watch Video
                </Button>
              </div> */}
            </div>
            
            {/* Right Content - Company Highlights */}
            <div 
              className="grid grid-cols-2 gap-4 sm:gap-6"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(50px)',
                transition: 'all 0.8s ease-out 0.2s'
              }}
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-3 text-primary-white" />
                  <div className="text-2xl sm:text-3xl font-bold mb-2">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-blue-100 text-sm sm:text-base">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section ref={missionRef} className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl !font-primary text-gray-900 mb-6"
              style={{
                opacity: missionVisible ? 1 : 0,
                transform: missionVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out'
              }}
            >
              Our Mission & Vision
            </h2>
            <p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto"
              style={{
                opacity: missionVisible ? 1 : 0,
                transform: missionVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out 0.2s'
              }}
            >
              Driving digital transformation through innovative technology solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Mission */}
            <div 
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-6 sm:p-8 lg:p-10 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              style={{
                opacity: missionVisible ? 1 : 0,
                transform: missionVisible ? 'translateX(0)' : 'translateX(-50px)',
                transition: 'all 0.8s ease-out 0.4s'
              }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-primary rounded-xl mr-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl !font-primary text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                To empower businesses with cutting-edge web and mobile solutions that drive growth, enhance user experiences, and create lasting digital impact. We believe in turning complex challenges into simple, elegant solutions.
              </p>
              <div className="space-y-3">
                {['Innovation-driven development', 'Client success focus', 'Quality excellence'].map((point, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-dark-blue mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Vision */}
            <div 
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-6 sm:p-8 lg:p-10 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              style={{
                opacity: missionVisible ? 1 : 0,
                transform: missionVisible ? 'translateX(0)' : 'translateX(50px)',
                transition: 'all 0.8s ease-out 0.6s'
              }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-purple-600 rounded-xl mr-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl !font-primary text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                To become the leading technology partner for businesses worldwide, recognized for our innovative solutions, exceptional service, and commitment to transforming digital landscapes across industries.
              </p>
              <div className="space-y-3">
                {['Global technology leadership', 'Industry transformation', 'Sustainable innovation'].map((point, index) => (
                  <div key={index} className="flex items-center">
                    <Star className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section ref={valuesRef} className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl !font-primary text-gray-900 mb-6"
              style={{
                opacity: valuesVisible ? 1 : 0,
                transform: valuesVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out'
              }}
            >
              Our Core Values
            </h2>
            <p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto"
              style={{
                opacity: valuesVisible ? 1 : 0,
                transform: valuesVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out 0.2s'
              }}
            >
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group bg-white rounded-3xl p-6 sm:p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 relative overflow-hidden"
                style={{
                  opacity: valuesVisible ? 1 : 0,
                  transform: valuesVisible ? 'translateY(0)' : 'translateY(50px)',
                  transition: `all 0.6s ease-out ${index * 0.1 + 0.4}s`
                }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative ">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${value.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {value.description}
                  </p>
                </div>
                
                {/* Hover Effect Border */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl !font-primary text-gray-900 mb-6"
              style={{
                opacity: teamVisible ? 1 : 0,
                transform: teamVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out'
              }}
            >
              Meet Our Team
            </h2>
            <p 
              className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto"
              style={{
                opacity: teamVisible ? 1 : 0,
                transform: teamVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out 0.2s'
              }}
            >
              Talented individuals passionate about creating exceptional digital experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className="group bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 relative overflow-hidden"
                style={{
                  opacity: teamVisible ? 1 : 0,
                  transform: teamVisible ? 'translateY(0)' : 'translateY(50px)',
                  transition: `all 0.6s ease-out ${index * 0.1 + 0.4}s`
                }}
              >
                {/* Profile Image */}
                <div className="relative mb-6 mx-auto w-32 h-32">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-1 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
                      {/* Replace with actual image: */}
                      {member.image !== "none" ? (  
                        <img src={member.image} alt={member.name} className="w-full h-full rounded-full object-top object-cover" />
                      ): (
                        <Users className="w-16 h-16 text-gray-400" />
                      )}
                    </div>
                  </div>
                  
                  {/* Online Status */}
                  <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                
                {/* Member Info */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-dark-blue transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  {member.bio && (
                    <p className="text-gray-600 text-sm mb-6">{member.bio}</p>
                  )}
                  
                  {/* Social Links */}
                  <div className="flex justify-center space-x-3">
                    {member.social.linkedin && (
                      <a 
                        href={member.social.linkedin}
                        className="p-2 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-110"
                      >
                        <Linkedin className="w-4 h-4 text-blue-600" />
                      </a>
                    )}
                    {member.social.github && (
                      <a 
                        href={member.social.github}
                        className="p-2 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-110"
                      >
                        <Github className="w-4 h-4 text-gray-700" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a 
                        href={member.social.twitter}
                        className="p-2 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-110"
                      >
                        <LucideTwitter className="w-4 h-4 text-blue-500" />
                      </a>
                    )}
                  </div>
                </div>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl !font-primary text-gray-900 mb-6">
              What We Do Best
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions to power your business growth
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="p-4 bg-blue-100 rounded-xl mb-4 group-hover:bg-dark-blue transition-colors duration-300 inline-flex">
                  <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-dark-blue transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats Section */}
      <section ref={statsRef} className="py-16 sm:py-20 lg:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl !font-primary mb-6"
              style={{
                opacity: statsVisible ? 1 : 0,
                transform: statsVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out'
              }}
            >
              Our Journey in Numbers
            </h2>
            <p 
              className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto"
              style={{
                opacity: statsVisible ? 1 : 0,
                transform: statsVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.6s ease-out 0.2s'
              }}
            >
              Milestones that showcase our commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {[
              { label: 'Production Systems Shipped', value: 42, suffix: '+', icon: Code },
              { label: 'Average Lighthouse Score', value: 97, suffix: '', icon: Zap },
              { label: 'AI Workflows in Production', value: 18, suffix: '', icon: Heart },
              { label: 'Countries of Clients Served', value: 11, suffix: '', icon: Globe }
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
                style={{
                  opacity: statsVisible ? 1 : 0,
                  transform: statsVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.6s ease-out ${index * 0.1 + 0.4}s`
                }}
              >
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl mb-4 group-hover:bg-white/20 transition-colors duration-300 inline-flex">
                  <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-blue-100 text-sm sm:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl !font-primary text-gray-900 mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8">
              Let's discuss how we can help transform your ideas into powerful digital solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button variant="shimmer" link={'/contact'}>
                <span>Get In Touch</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="floating" link={'/contact'}>
                <Phone className="w-5 h-5" />
                <span>Schedule Call</span>
              </Button>
            </div>
            
            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              <div className="flex items-center justify-center space-x-3 text-primary hover:text-dark-blue transition-colors duration-300">
                <MapPin className="w-5 h-5" />
                <span>Bangladesh · Pakistan · Worldwide</span>
              </div>
              <div className="flex items-center justify-center space-x-3 text-primary hover:text-dark-blue transition-colors duration-300">
                <Mail className="w-5 h-5" />
                <span>contact@plivix-tech.com</span>
              </div>
              <div className="flex items-center justify-center space-x-3 text-primary hover:text-dark-blue transition-colors duration-300">
                <Phone className="w-5 h-5" />
                <span>+880 1641 682637 · +92 370 6014905</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage