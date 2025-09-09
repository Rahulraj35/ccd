import React from 'react';
import Hero from '../components/Hero';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, CheckCircle, Users, Building, TrendingUp, Target, Zap, Shield } from 'lucide-react';
import { mockInternships, mockStats } from '../mock';
import { Link } from 'react-router-dom';
import InternshipCard from '../components/InternshipCard';

const HomePage = () => {
  const featuredInternships = mockInternships.filter(internship => internship.featured).slice(0, 3);

  const features = [
    {
      icon: Target,
      title: 'Curated Opportunities',
      description: 'Handpicked PM internships from top-tier companies and startups'
    },
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: 'Connect with experienced PMs who guide your career journey'
    },
    {
      icon: Zap,
      title: 'Fast Applications',
      description: 'Apply to multiple internships with one-click submissions'
    },
    {
      icon: Shield,
      title: 'Verified Companies',
      description: 'All companies are thoroughly vetted for quality and legitimacy'
    }
  ];

  const handleViewDetails = (internship) => {
    // Navigate to internship details
    console.log('View details for:', internship.title);
  };

  const handleApply = (internship) => {
    // Navigate to application form
    console.log('Apply to:', internship.title);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{mockStats.totalInternships}+</div>
              <div className="text-gray-600">Active Internships</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{mockStats.activeApplications}+</div>
              <div className="text-gray-600">Applications Submitted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{mockStats.companiesHiring}+</div>
              <div className="text-gray-600">Partner Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{mockStats.successfulPlacements}+</div>
              <div className="text-gray-600">Successful Placements</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-800 mb-4">WHY CHOOSE US</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Your Gateway to Product Management Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We connect ambitious students with world-class PM internship opportunities at companies that are shaping the future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <CardHeader className="text-center pb-4">
                    <div className="h-16 w-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Internships */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <Badge className="bg-green-100 text-green-800 mb-4">FEATURED OPPORTUNITIES</Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Premium Internships
              </h2>
              <p className="text-xl text-gray-600">
                Discover hand-picked internships from top companies
              </p>
            </div>
            <Link to="/internships">
              <Button variant="outline" className="hidden md:flex items-center border-gray-300 hover:border-blue-500 hover:text-blue-600">
                View All Internships
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredInternships.map((internship) => (
              <InternshipCard
                key={internship.id}
                internship={internship}
                onViewDetails={handleViewDetails}
                onApply={handleApply}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/internships">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3">
                Explore All Internships
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Launch Your PM Career?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of students who've landed their dream PM internships. Start your journey today and build products that matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-3 text-lg font-semibold">
              Browse Internships
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg font-semibold">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;