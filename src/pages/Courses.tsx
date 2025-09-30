import React from 'react';
import { Clock, Users, Award, BookOpen, CheckCircle } from 'lucide-react';

const Courses = () => {
  const courses = [
    {
      title: "IELTS Foundation Course",
      duration: "8 weeks",
      students: "150+ enrolled",
      level: "Beginner",
      price: "$299",
      image: "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Basic English grammar and vocabulary",
        "Introduction to IELTS format",
        "Speaking confidence building",
        "Writing fundamentals",
        "Reading strategies",
        "Listening practice"
      ]
    },
    {
      title: "IELTS Intensive Course",
      duration: "6 weeks",
      students: "300+ enrolled",
      level: "Intermediate",
      price: "$499",
      image: "https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "Advanced test strategies",
        "Mock test sessions",
        "Personalized feedback",
        "Speaking practice with experts",
        "Writing task mastery",
        "Band score improvement techniques"
      ]
    },
    {
      title: "IELTS Premium Course",
      duration: "12 weeks",
      students: "200+ enrolled",
      level: "Advanced",
      price: "$799",
      image: "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: [
        "One-on-one tutoring sessions",
        "Unlimited mock tests",
        "AI-powered performance analysis",
        "Band 8+ strategies",
        "University application guidance",
        "Lifetime access to materials"
      ]
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-800">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our IELTS Courses
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Choose from our comprehensive range of IELTS preparation courses designed
            to help you achieve your target band score with expert guidance.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-white dark:bg-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {course.level}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {course.title}
                  </h3>

                  <div className="flex items-center justify-between mb-6 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      {course.students}
                    </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    {course.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-blue-600">
                      {course.price}
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our Courses?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our proven methodology and expert instructors have helped thousands
              of students achieve their IELTS goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <Award className="h-16 w-16 text-blue-600 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Certified Instructors
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Learn from IELTS-certified teachers with years of experience
                in helping students achieve high band scores.
              </p>
            </div>

            <div className="text-center p-8">
              <BookOpen className="h-16 w-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Comprehensive Materials
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Access to extensive study materials, practice tests, and
                resources updated regularly to match current IELTS standards.
              </p>
            </div>

            <div className="text-center p-8">
              <Users className="h-16 w-16 text-purple-600 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Small Class Sizes
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Benefit from personalized attention with our small class sizes,
                ensuring every student gets the support they need.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
