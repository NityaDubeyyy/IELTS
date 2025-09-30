import React from 'react';
import { Users, Award, Globe, Target, Heart, BookOpen } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '15,000+', label: 'Students Trained', icon: <Users className="h-8 w-8 text-blue-600" /> },
    { number: '8.5+', label: 'Average Band Score', icon: <Award className="h-8 w-8 text-green-600" /> },
    { number: '50+', label: 'Countries Served', icon: <Globe className="h-8 w-8 text-purple-600" /> },
    { number: '95%', label: 'Success Rate', icon: <Target className="h-8 w-8 text-orange-600" /> }
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & Head of Academics",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "PhD in Applied Linguistics with 15+ years of IELTS training experience. Former Cambridge examiner.",
      qualifications: ["PhD Applied Linguistics", "Cambridge IELTS Examiner", "TESOL Certified"]
    },
    {
      name: "Michael Chen",
      role: "Senior IELTS Instructor",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Specialized in Speaking and Writing modules. Helped 3000+ students achieve Band 7+ scores.",
      qualifications: ["MA TESOL", "IELTS Band 9", "10+ Years Experience"]
    },
    {
      name: "Emma Rodriguez",
      role: "Technology Director",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Leading our AI-powered learning platform development and educational technology innovations.",
      qualifications: ["MS Computer Science", "EdTech Specialist", "AI/ML Expert"]
    }
  ];

  const values = [
    {
      icon: <Heart className="h-12 w-12 text-red-500" />,
      title: "Student-Centered Approach",
      description: "Every decision we make is focused on improving student outcomes and learning experience."
    },
    {
      icon: <BookOpen className="h-12 w-12 text-blue-500" />,
      title: "Academic Excellence",
      description: "We maintain the highest standards in curriculum design and instructional quality."
    },
    {
      icon: <Globe className="h-12 w-12 text-green-500" />,
      title: "Global Accessibility",
      description: "Making quality IELTS preparation accessible to students worldwide through technology."
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-white dark:bg-gray-900">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About IELTS Excellence
          </h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            Empowering students worldwide to achieve their IELTS goals through 
            innovative teaching methods and cutting-edge technology.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white dark:bg-gray-700 p-8 rounded-2xl shadow-lg">
                <div className="inline-flex p-4 rounded-xl bg-gray-50 dark:bg-gray-600 mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Founded in 2015, IELTS Excellence began with a simple mission: to make 
                  high-quality IELTS preparation accessible to students around the world. 
                  What started as a small tutoring center has grown into a global platform 
                  serving thousands of students.
                </p>
                <p>
                  Our founder, Dr. Sarah Johnson, recognized the need for personalized, 
                  technology-enhanced IELTS preparation after years of traditional classroom 
                  teaching. She envisioned a platform that could provide expert instruction 
                  while leveraging AI to give students immediate, actionable feedback.
                </p>
                <p>
                  Today, we're proud to have helped over 15,000 students achieve their 
                  IELTS goals, with an average band score improvement of 1.5 points. 
                  Our innovative approach combines proven teaching methodologies with 
                  cutting-edge technology to deliver results.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Students in classroom"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">2015</div>
                <div className="text-sm">Founded</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our commitment
              to student success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-8 bg-white dark:bg-gray-700 rounded-2xl shadow-lg">
                <div className="inline-flex p-4 rounded-xl bg-gray-50 dark:bg-gray-600 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of educators and technology experts are committed 
              to your IELTS success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-w-1 aspect-h-1">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="space-y-2">
                    {member.qualifications.map((qual, qualIndex) => (
                      <div key={qualIndex} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm mr-2 mb-2">
                        {qual}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8">
            Our Mission
          </h2>
          <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            "To democratize access to world-class IELTS preparation by combining 
            expert instruction with innovative technology, empowering students 
            worldwide to achieve their academic and professional dreams."
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;