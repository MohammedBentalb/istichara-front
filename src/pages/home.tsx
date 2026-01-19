import { Award, Briefcase, ChevronRight, MapPin, MessageCircle, Scale, Search, Star, Users } from "lucide-react";
import { useState } from "react";

import "../styles/home.css";
import Header from "../components/header";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");

  const lawyers = [
    {
      id: 1,
      name: "Sarah Mitchell",
      specialty: "Corporate Law",
      rating: 4.9,
      reviews: 127,
      experience: "15+ years",
      location: "New York, NY",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      rate: "$350/hr",
    },
    {
      id: 2,
      name: "James Chen",
      specialty: "Criminal Defense",
      rating: 4.8,
      reviews: 93,
      experience: "12+ years",
      location: "Los Angeles, CA",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      rate: "$300/hr",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      specialty: "Family Law",
      rating: 4.9,
      reviews: 156,
      experience: "18+ years",
      location: "Chicago, IL",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      rate: "$275/hr",
    },
    {
      id: 4,
      name: "Michael Brown",
      specialty: "Intellectual Property",
      rating: 4.7,
      reviews: 84,
      experience: "10+ years",
      location: "San Francisco, CA",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      rate: "$325/hr",
    },
  ];

  const services = [
    {
      icon: Briefcase,
      title: "Corporate Law",
      desc: "Business formation, contracts, and compliance",
    },
    {
      icon: Users,
      title: "Family Law",
      desc: "Divorce, custody, and family matters",
    },
    {
      icon: Scale,
      title: "Criminal Defense",
      desc: "Expert defense representation",
    },
    {
      icon: Award,
      title: "Intellectual Property",
      desc: "Protect your innovations and brand",
    },
  ];

  return (
    <>
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1>Find Your Perfect Legal Expert</h1>
          <p>
            Connect with experienced lawyers, schedule consultations, and get
            the legal help you need
          </p>

          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, specialty, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="search-select"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
            >
              <option value="all">All Specialties</option>
              <option value="corporate">Corporate Law</option>
              <option value="criminal">Criminal Defense</option>
              <option value="family">Family Law</option>
              <option value="ip">Intellectual Property</option>
            </select>
            <button className="search-btn">
              <Search size={18} />
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="section-container">
          <h2 className="section-title">Our Legal Services</h2>
          <p className="section-subtitle">
            Comprehensive legal solutions for every need
          </p>

          <div className="services-grid">
            {services.map((service, idx) => (
              <div key={idx} className="service-card">
                <div className="service-icon">
                  <service.icon size={32} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lawyers Section */}
      <section id="lawyers" className="lawyers-section">
        <div className="section-container">
          <h2 className="section-title">Meet Our Lawyers</h2>
          <p className="section-subtitle">
            Experienced professionals ready to help you
          </p>

          <div className="lawyers-grid">
            {lawyers.map((lawyer) => (
              <div key={lawyer.id} className="lawyer-card">
                <img
                  src={lawyer.image}
                  alt={lawyer.name}
                  className="lawyer-image"
                />
                <div className="lawyer-info">
                  <h3 className="lawyer-name">{lawyer.name}</h3>
                  <p className="lawyer-specialty">{lawyer.specialty}</p>

                  <div className="lawyer-meta">
                    <div className="rating">
                      <Star size={14} fill="currentColor" />
                      <span>{lawyer.rating}</span>
                      <span>({lawyer.reviews})</span>
                    </div>
                    <div className="meta-item">
                      <Briefcase size={12} />
                      <span>{lawyer.experience}</span>
                    </div>
                  </div>

                  <div className="lawyer-meta">
                    <div className="meta-item">
                      <MapPin size={12} />
                      <span>{lawyer.location}</span>
                    </div>
                    <div
                      className="meta-item"
                      style={{ fontWeight: 600, color: "#1f1f1f" }}
                    >
                      {lawyer.rate}
                    </div>
                  </div>

                  <div className="lawyer-actions">
                    <button className="btn-primary">
                      <MessageCircle size={16} />
                      Chat Now
                    </button>
                    <button className="btn-secondary">View Profile</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <h2>Ready to Get Legal Help?</h2>
          <p>
            Join thousands of satisfied clients who found their perfect lawyer
          </p>
          <button className="cta-btn">
            Get Started Today
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <footer />
    </>
  );
}
