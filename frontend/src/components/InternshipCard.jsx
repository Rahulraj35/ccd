import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { MapPin, Clock, DollarSign, Users, Star } from 'lucide-react';

const InternshipCard = ({ internship, onViewDetails, onApply }) => {
  const {
    title,
    company,
    location,
    type,
    duration,
    stipend,
    description,
    skills,
    applicants,
    logo,
    featured
  } = internship;

  return (
    <Card className="relative group hover:shadow-xl transition-all duration-300 border-0 bg-white shadow-md hover:shadow-blue-100/50 transform hover:-translate-y-1">
      {featured && (
        <div className="absolute -top-2 -right-2 z-10">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
            <Star className="h-3 w-3 mr-1" />
            FEATURED
          </div>
        </div>
      )}

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-12 w-12 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={logo}
                alt={`${company} logo`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                {title}
              </h3>
              <p className="text-gray-600 font-medium">{company}</p>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-blue-500" />
            <span>{location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="h-4 w-4 mr-2 text-green-500" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <DollarSign className="h-4 w-4 mr-2 text-purple-500" />
            <span>{stipend}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="h-4 w-4 mr-2 text-orange-500" />
            <span>{applicants} applicants</span>
          </div>
        </div>

        <div className="space-y-2">
          <Badge 
            variant="secondary" 
            className={`${type === 'Remote' ? 'bg-green-100 text-green-800' : 
              type === 'Hybrid' ? 'bg-yellow-100 text-yellow-800' : 
              'bg-blue-100 text-blue-800'} font-medium`}
          >
            {type}
          </Badge>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Key Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 3).map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className="text-xs border-gray-300 text-gray-700"
              >
                {skill}
              </Badge>
            ))}
            {skills.length > 3 && (
              <Badge variant="outline" className="text-xs border-gray-300 text-gray-500">
                +{skills.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4 space-x-3">
        <Button
          variant="outline"
          onClick={() => onViewDetails(internship)}
          className="flex-1 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-colors"
        >
          View Details
        </Button>
        <Button
          onClick={() => onApply(internship)}
          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white transition-all duration-200"
        >
          Apply Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default InternshipCard;