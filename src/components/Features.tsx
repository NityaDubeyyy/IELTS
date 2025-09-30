import React from 'react';
import { Mic, FileText, Brain, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Mic className="h-12 w-12 text-blue-600" />,
      title: "Speaking Practice",
      description: "Interactive speaking sessions with AI feedback and real-time pronunciation analysis to boost your confidence.",
      color: "blue"
    },
    {
      icon: <FileText className="h-12 w-12 text-green-600" />,
      title: "Mock Tests",
      description: "Comprehensive practice tests that simulate the real IELTS exam with detailed performance analytics.",
      color: "green"
    },
    {
      icon: <Brain className="h-12 w-12 text-purple-600" />,
      title: "AI Band Score Prediction",
      description: "Advanced AI algorithms analyze your performance and predict your potential IELTS band score accurately.",
      color: "purple"
    },
    {
      icon: <Users className="h-12 w-12 text-orange-600" />,
      title: "Expert Tutoring",
      description: "One-on-one sessions with certified IELTS instructors who provide personalized learning strategies.",
      color: "orange"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; border: string; text: string } } = {
      blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600' },
      green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600' },
      purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600' },
      orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600' }
    };
    return colors[color] || colors.blue;
  };

  return (
    <section className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose IELTS Excellence?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge technology with expert instruction 
            to deliver unparalleled IELTS preparation experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const colorClasses = getColorClasses(feature.color);
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`inline-flex p-4 rounded-xl ${colorClasses.bg} dark:bg-gray-700 ${colorClasses.border} dark:border-gray-600 border mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;