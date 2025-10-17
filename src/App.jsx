import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="App">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">🎓</span>
            EduMentor
          </div>
          <div className="nav-links">
            {['home', 'services', 'about', 'testimonials', 'contact'].map((item) => (
              <button
                key={item}
                className="nav-link"
                onClick={() => scrollToSection(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
          <button className="cta-button nav-cta" onClick={() => scrollToSection('contact')}>
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Unlock Your
              <span className="gradient-text"> Academic Potential</span>
            </h1>
            <p className="hero-description">
              Personalized 1-on-1 tutoring from expert educators. 
              Achieve your academic goals with our proven teaching methods 
              and cutting-edge learning platform.
            </p>
            <div className="hero-buttons">
              <button className="cta-button primary" onClick={() => scrollToSection('contact')}>
                Start Learning Today
              </button>
              <button className="cta-button secondary" onClick={() => scrollToSection('services')}>
                Our Services
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card card-1">
              <div className="card-icon">📚</div>
              <h4>Custom Curriculum</h4>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">⭐</div>
              <h4>Expert Tutors</h4>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">🎯</div>
              <h4>Proven Results</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Premium Services</h2>
            <p>Comprehensive tutoring solutions tailored to your needs</p>
          </div>
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div key={service.id} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <div className="service-price">{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Why Choose EduMentor?</h2>
              <div className="features-list">
                {featuresData.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">{feature.icon}</div>
                    <div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">98%</div>
                <div className="stat-label">Success Rate</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Students Helped</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50+</div>
                <div className="stat-label">Expert Tutors</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Students Say</h2>
            <p>Real results from real students</p>
          </div>
          <div className="testimonials-grid">
            {testimonialsData.map((testimonial, index) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-content">
                  <div className="quote-icon">❝</div>
                  <p>{testimonial.content}</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.course}</p>
                    <div className="rating">{'★'.repeat(testimonial.rating)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-content">
            <div className="contact-text">
              <h2>Ready to Transform Your Learning?</h2>
              <p>Get matched with the perfect tutor in less than 24 hours</p>
              <div className="contact-info">
                
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <span>+961 70209673</span>
                   <span>+961 7126247</span>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <span>Available 7 days a week</span>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form className="form">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" className="form-input" />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Email Address" className="form-input" />
                </div>
                <div className="form-group">
                  <select className="form-input">
                    <option value="">Select Subject</option>
                    <option value="math">Mathematics</option>
                    <option value="science">Science</option>
                    <option value="english">English</option>
                    <option value="test-prep">Test Preparation</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea placeholder="Tell us about your learning goals..." className="form-input" rows="4"></textarea>
                </div>
                <button type="submit" className="cta-button primary full-width">
                  Get Free Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <span className="logo-icon">🎓</span>
                EduMentor
              </div>
              <p>Transforming education through personalized tutoring and innovative learning solutions.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <div className="footer-links">
                {['home', 'services', 'about', 'testimonials', 'contact'].map((item) => (
                  <button key={item} className="footer-link" onClick={() => scrollToSection(item)}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="footer-section">
              <h4>Subjects</h4>
              <div className="footer-links">
                <span>Mathematics</span>
                <span>Physics</span>
                <span>Chemistry</span>
                <span>Biology</span>
                <span>English</span>
                <span>Test Prep</span>
              </div>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <button className="social-link">Facebook</button>
                <button className="social-link">Instagram</button>
                <button className="social-link">LinkedIn</button>
                <button className="social-link">Twitter</button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 EduMentor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Data
const servicesData = [
  {
    id: 1,
    icon: '🧮',
    title: 'Mathematics',
    description: 'From basic arithmetic to advanced calculus and statistics',
    features: ['Algebra & Geometry', 'Calculus & Trigonometry', 'Statistics & Probability', 'Customized Learning Plans'],
    price: 'From $20/hour'
  },
  {
    id: 2,
    icon: '🔬',
    title: 'Science',
    description: 'Comprehensive science tutoring across all disciplines',
    features: ['Physics & Chemistry', 'Biology & Anatomy', 'Environmental Science', 'Lab Report Assistance'],
    price: 'From $20/hour'
  },
  {
    id: 3,
    icon: '📝',
    title: 'Test Preparation',
    description: 'Ace your standardized tests with proven strategies',
    features: ['SAT & ACT Prep', 'AP Exam Preparation', 'College Entrance Exams', 'Practice Test Sessions'],
    price: 'From $20/hour'
  },
  {
    id: 4,
    icon: '💻',
    title: 'Computer Science',
    description: 'Learn programming and computer science fundamentals',
    features: ['Python & Java', 'Web Development', 'Data Structures', 'Project Guidance'],
    price: 'From $20/hour'
  }
]

const featuresData = [
  {
    icon: '🎯',
    title: 'Personalized Learning',
    description: 'Custom lesson plans tailored to your learning style and goals'
  },
  {
    icon: '👨‍🏫',
    title: 'Expert Tutors',
    description: 'All tutors are vetted professionals with proven teaching experience'
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description: 'Regular assessments and progress reports to ensure success'
  },
  {
    icon: '🔄',
    title: 'Flexible Scheduling',
    description: 'Learn at your own pace with flexible scheduling options'
  }
]

const testimonialsData = [
  {
    id: 1,
    name: 'Sky',
    course: 'AP Calculus',
    content: 'EduMentor helped me go from struggling with basic calculus to scoring a 5 on my AP exam. The personalized approach made all the difference!',
    rating: 5,
    avatar: '👩‍🎓'
  },
  {
    id: 2,
    name: 'Joe',
    course: 'SAT Preparation',
    content: 'I improved my SAT score by 300 points in just 3 months. The test strategies and practice sessions were incredibly effective.',
    rating: 5,
    avatar: '👨‍🎓'
  },
  {
    id: 3,
    name: 'Bartu',
    course: 'College Physics',
    content: 'My tutor broke down complex physics concepts in ways I could actually understand. Finally, physics makes sense!',
    rating: 5,
    avatar: '👩‍🔬'
  }
]

export default App