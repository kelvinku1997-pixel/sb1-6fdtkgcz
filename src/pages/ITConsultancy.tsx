import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Users, 
  Target, 
  Search, 
  Monitor,
  ShoppingCart, 
  CheckCircle,
  ArrowRight,
  Shield,
  Zap,
  Award,
  Clock
} from 'lucide-react';

const ITConsultancy = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-animate');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const processSteps = [
    {
      title: 'Concept and Discovery',
      description: 'We help you discover and decide on the kind of back-end and front-office IT structure your company needs. We help you think long-term so that the physical, software and network components of your infrastructure can effectively respond to ever-changing marketplace demands and consumer behaviours.',
      icon: Search,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Design and Development',
      description: 'We conceptualize the layout for your structured cabling, server room, wireless, PABX, IPTV and network security design.',
      icon: Monitor,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'System and Vendor Review and Procurement',
      description: 'We assist you in coming up with well-defined specifications to ensure you get the right resources from the right vendors. Carefully vetting suppliers with you will lower regulatory, security, privacy, as well as contract risks of working with other entities.',
      icon: ShoppingCart,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Project Construction and Completion',
      description: 'We oversee IT system deployments—including the activation of internet lines—offering recommendations and assistance along the way. We also perform compliance checks for completed work.',
      icon: CheckCircle,
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Enhanced Security',
      description: 'Robust security measures to protect your business and customer data'
    },
    {
      icon: Zap,
      title: 'Improved Efficiency',
      description: 'Streamlined operations that maximize productivity and minimize costs'
    },
    {
      icon: Award,
      title: 'Competitive Advantage',
      description: 'Stay ahead of the competition with cutting-edge technology solutions'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock technical support and maintenance services'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
              <Users className="h-4 w-4" />
              <span>Professional IT Consulting</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">IT Consultancy Services</h1>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Transform your business with expert IT consulting services designed to enhance customer experience, 
              maximize efficiency, and minimize costs through strategic technology implementation.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section ref={sectionRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="space-y-6 scroll-animate opacity-0 translate-x-[-50px] transition-all duration-700">
              <h2 className="text-4xl font-bold text-gray-900">
                Why Choose Our IT Consultancy?
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  With the rise of the digital age, hotels are increasingly turning to technology to enhance their customer experience and increase efficiency. However, without the right technology and IT expertise, hotels can easily become overwhelmed and unable to meet the needs of their guests.
                </p>
                <p>
                  This is why engaging an IT consultancy can be a great way for hotels to get the most out of their technology investments. Engaging an IT consultancy for a new hotel can help ensure that the right technology is in place to meet the needs of the guests while also helping to maximize efficiency and minimize costs.
                </p>
                <p className="font-semibold text-gray-900">
                  We help you achieve a secure and efficient IT infrastructure environment that allows you to utilize IT to improve your BRAND and efficiency.
                </p>
              </div>
            </div>
            
            <div className="relative scroll-animate opacity-0 translate-x-[50px] transition-all duration-700 delay-300">
              <img 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="IT Consultancy Services" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent rounded-2xl"></div>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mb-20">
            <div className="text-center mb-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Key Benefits</h3>
              <p className="text-xl text-gray-600">
                With the right technology and expertise in place, hotels can provide an enhanced customer experience and stay ahead of the competition.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <div 
                    key={index} 
                    className="text-center p-6 bg-slate-50 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 scroll-animate opacity-0 translate-y-8"
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h4>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Process Section */}
          <div>
            <div className="text-center mb-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our IT Infrastructure Process</h3>
              <p className="text-xl text-gray-600">
                Our consultants can guide you through each phase of your IT infrastructure project—whether it's from scratch or you're going for an upgrade.
              </p>
            </div>

            <div className="space-y-8">
              {processSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div 
                    key={index} 
                    className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 scroll-animate opacity-0 translate-y-8"
                    style={{ transitionDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-start space-x-6">
                      <div className={`h-16 w-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <h4 className="text-2xl font-bold text-gray-900">{step.title}</h4>
                        <p className="text-gray-600 leading-relaxed text-lg">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h3 className="text-4xl font-bold text-white">
              Ready to Transform Your IT Infrastructure?
            </h3>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Let our expert consultants help you build a secure, efficient, and scalable IT environment that drives your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2">
                <span>Get Free Consultation</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ITConsultancy;