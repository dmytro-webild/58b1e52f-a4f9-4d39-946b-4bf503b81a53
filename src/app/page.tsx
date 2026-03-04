"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { AlertCircle, Award, Star, ThumbsUp, CheckCircle, Phone, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="medium"
      background="circleGradient"
      cardStyle="solid"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Call Now", href: "tel:(619)329-1098" }}
          brandName="John Padilla Plumbing"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Expert Plumbing Service in San Diego"
          description="24/7 emergency plumbing available. Family-owned and operated with 16+ years of experience. Licensed, background-checked, and trusted by San Diego families and businesses."
          tag="24/7 Emergency Service"
          tagIcon={AlertCircle}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          imageSrc="http://img.b2bpic.net/free-photo/plumber-making-phone-gesture_1368-768.jpg"
          imageAlt="Professional plumber at work"
          imagePosition="right"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Sarah Martinez",              handle: "Homeowner",              testimonial: "Fixed our burst pipe within 30 minutes! Professional and affordable. Highly recommend John Padilla Plumbing.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1"
            },
            {
              name: "David Chen",              handle: "Property Manager",              testimonial: "Reliable and trustworthy. They've handled all our commercial properties with excellence for 5+ years.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2"
            },
            {
              name: "Maria Rodriguez",              handle: "Business Owner",              testimonial: "Fast response, great work, fair prices. They're our go-to plumber for every job.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=3"
            }
          ]}
          buttons={[
            { text: "Call Now", href: "tel:(619)329-1098" },
            { text: "Request Service", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Choose John Padilla Plumbing Inc."
          metrics={[
            { icon: Award, label: "Years in Business", value: "16+" },
            { icon: Star, label: "Customer Rating", value: "4.9★" },
            { icon: ThumbsUp, label: "Google Reviews", value: "319" },
            { icon: CheckCircle, label: "Licensed & Insured", value: "Yes" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardNine
          title="Comprehensive Plumbing Services"
          description="From routine maintenance to emergency repairs, we handle all your plumbing needs with expertise and professionalism."
          features={[
            {
              id: 1,
              title: "Leak Detection & Repair",              description: "Advanced detection technology to find and fix leaks quickly, preventing water damage and waste.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/woman-fixing-kitchen-sink_53876-139620.jpg?_wi=1" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/woman-fixing-kitchen-sink_53876-139620.jpg?_wi=2" }
            },
            {
              id: 2,
              title: "Drain Unclogging & Cleaning",              description: "Professional drain cleaning services for homes and commercial properties using the latest equipment.",              phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/top-view-plumber-checking-kitchen-fixtures_1098-17864.jpg?_wi=1" },
              phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/top-view-plumber-checking-kitchen-fixtures_1098-17864.jpg?_wi=2" }
            }
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Our Track Record of Excellence"
          description="Proven results and customer satisfaction metrics that demonstrate our commitment to quality service."
          metrics={[
            {
              id: "1",              value: "30+",              title: "Recent Local Bookings",              items: ["Same-day and emergency services", "Fast response times", "Professional workmanship"]
            },
            {
              id: "2",              value: "4.9★",              title: "Customer Satisfaction Rating",              items: ["319 verified Google reviews", "Consistent 5-star feedback", "Family-owned trust"]
            },
            {
              id: "3",              value: "24/7",              title: "Emergency Service Availability",              items: ["Round-the-clock support", "Rapid response team", "No call-out fees"]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="30–45 minute average response time • Available 24/7\n\nReal testimonials from satisfied residential and commercial clients across San Diego."
          testimonials={[
            {
              id: "1",              name: "Jennifer Walsh",              role: "Homeowner, Mission Valley",              testimonial: "After a pipe burst at 2 AM, John Padilla responded within 20 minutes and fixed everything professionally. Couldn't ask for better service!",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=4"
            },
            {
              id: "2",              name: "Robert Kim",              role: "Commercial Property Manager",              testimonial: "We manage five commercial properties and use John Padilla Plumbing for all our maintenance. They're reliable, professional, and fairly priced.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=5"
            },
            {
              id: "3",              name: "Patricia Gonzalez",              role: "Restaurant Owner, Downtown San Diego",              testimonial: "The team is incredibly responsive. Our kitchen drain issue was resolved same-day without disrupting our business. Highly recommended!",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=6"
            },
            {
              id: "4",              name: "Michael Anderson",              role: "Homeowner, Carlsbad",              testimonial: "They installed our new water heater and took time to explain everything. Professional, trustworthy, and competitive pricing.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=7"
            },
            {
              id: "5",              name: "Linda Thompson",              role: "Office Manager, La Mesa",              testimonial: "We've been using their services for over 3 years. They're always on time, fix issues right the first time, and stand behind their work.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=8"
            },
            {
              id: "6",              name: "Carlos Reyes",              role: "Homeowner, El Cajon",              testimonial: "Called for an emergency toilet repair late on a Sunday. They arrived within 45 minutes and had everything fixed by 10 PM. True professionals!",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=9"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="auto"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted By San Diego Communities"
          description="Serving residential and commercial customers throughout San Diego County with reliable plumbing solutions."
          textboxLayout="default"
          useInvertedBackground={false}
          names={["Mission Valley Residents", "Downtown San Diego Businesses", "Carlsbad Commercial Properties", "La Mesa Homeowners", "El Cajon Families", "Poway Community", "Rancho Penasquitos Residents", "San Diego County Maintenance"]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          faqs={[
            {
              id: "1",              title: "Do you offer 24/7 emergency plumbing service?",              content: "Yes! We are available 24/7 for emergency plumbing issues. Call us anytime and our team will respond quickly to resolve your problem."
            },
            {
              id: "2",              title: "What areas of San Diego do you serve?",              content: "We serve San Diego and nearby areas. Our service area includes Mission Valley, Downtown San Diego, Carlsbad, La Mesa, El Cajon, Poway, Rancho Penasquitos, and surrounding communities."
            },
            {
              id: "3",              title: "Are you licensed and insured?",              content: "Yes, we are fully licensed, insured, and background-checked. Your safety and satisfaction are our top priorities."
            },
            {
              id: "4",              title: "What types of plumbing services do you offer?",              content: "We offer comprehensive services including leak detection & repair, pipe repair, drain unclogging, faucet installation, toilet repair, water heater service, and more."
            },
            {
              id: "5",              title: "How quickly can you respond?",              content: "We pride ourselves on fast response times. For emergencies, we typically arrive within 30-45 minutes of your call."
            },
            {
              id: "6",              title: "Do you offer commercial plumbing services?",              content: "Yes! We handle both residential and commercial plumbing needs. Many property managers and business owners trust us for their facilities."
            }
          ]}
          ctaTitle="Schedule Your Service Today"
          ctaDescription="Contact John Padilla Plumbing Inc. for fast, reliable service. Available 24/7 for emergencies."
          ctaIcon={Phone}
          ctaButton={{ text: "Call (619) 329-1098", href: "tel:(619)329-1098" }}
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Services",              items: [
                { label: "Leak Detection & Repair", href: "#services" },
                { label: "Drain Unclogging", href: "#services" },
                { label: "Water Heater Service", href: "#services" },
                { label: "Emergency Service", href: "tel:(619)329-1098" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Team", href: "#about" },
                { label: "Reviews", href: "#testimonials" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Phone: (619) 329-1098", href: "tel:(619)329-1098" },
                { label: "Address: 8101 La Mesa Blvd, La Mesa, CA 91942", href: "https://maps.google.com/?q=8101+La+Mesa+Blvd,+La+Mesa,+CA+91942" },
                { label: "Hours: Daily until 6 PM", href: "#" },
                { label: "24/7 Emergency Available", href: "tel:(619)329-1098" }
              ]
            }
          ]}
          bottomLeftText="© 2025 John Padilla Plumbing Inc. All rights reserved."
          bottomRightText="Professional Plumbing Services • San Diego"
        />
      </div>
    </ThemeProvider>
  );
}
