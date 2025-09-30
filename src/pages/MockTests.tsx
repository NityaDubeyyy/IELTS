import React, { useState } from 'react';
import { Play, Clock, FileText, Headphones, Mic, BarChart3, Trophy, CheckCircle } from 'lucide-react';

const MockTests = () => {
  const [selectedTest, setSelectedTest] = useState('full');

  const testTypes = [
    {
      id: 'full',
      title: 'Full IELTS Test',
      duration: '2h 45m',
      sections: 4,
      description: 'Complete IELTS simulation with all four modules',
      icon: <FileText className="h-8 w-8 text-blue-600" />
    },
    {
      id: 'listening',
      title: 'Listening Only',
      duration: '30m',
      sections: 1,
      description: 'Focus on listening comprehension skills',
      icon: <Headphones className="h-8 w-8 text-green-600" />
    },
    {
      id: 'reading',
      title: 'Reading Only',
      duration: '60m',
      sections: 1,
      description: 'Practice reading comprehension and speed',
      icon: <FileText className="h-8 w-8 text-purple-600" />
    },
    {
      id: 'speaking',
      title: 'Speaking Only',
      duration: '15m',
      sections: 1,
      description: 'AI-powered speaking assessment',
      icon: <Mic className="h-8 w-8 text-orange-600" />
    }
  ];

  const features = [
    {
      icon: <BarChart3 className="h-6 w-6 text-blue-600" />,
      title: "Detailed Analytics",
      description: "Get comprehensive performance analysis with band score predictions"
    },
    {
      icon: <Trophy className="h-6 w-6 text-green-600" />,
      title: "Real Exam Conditions",
      description: "Experience authentic IELTS test environment and timing"
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-purple-600" />,
      title: "Instant Feedback",
      description: "Receive immediate results and personalized improvement suggestions"
    }
  ];

  const recentScores = [
    { test: "Full Test #23", date: "2025-01-15", score: 7.5, sections: { L: 8.0, R: 7.5, W: 7.0, S: 7.5 } },
    { test: "Reading Practice", date: "2025-01-14", score: 8.0, sections: { R: 8.0 } },
    { test: "Speaking Practice", date: "2025-01-13", score: 7.0, sections: { S: 7.0 } }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-800">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-green-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            IELTS Mock Tests
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Practice with our AI-powered mock tests that simulate real IELTS conditions 
            and provide detailed performance analytics.
          </p>
        </div>
      </section>

      {/* Test Selection */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Choose Your Test Type
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Select from our range of practice tests tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {testTypes.map((test) => (
              <div
                key={test.id}
                onClick={() => setSelectedTest(test.id)}
                className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                  selectedTest === test.id
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-lg'
                    : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <div className="text-center">
                  <div className="mb-4">{test.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {test.title}
                  </h3>
                  <div className="flex items-center justify-center text-sm text-gray-600 dark:text-gray-300 mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    {test.duration}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {test.description}
                  </p>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {test.sections} Section{test.sections > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Start Test Button */}
          <div className="text-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center mx-auto">
              <Play className="mr-2 h-5 w-5" />
              Start {testTypes.find(t => t.id === selectedTest)?.title}
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Advanced Mock Test Features
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our mock tests use cutting-edge technology to provide the most 
              realistic IELTS preparation experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
                <div className="inline-flex p-4 rounded-xl bg-white dark:bg-gray-700 shadow-sm mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Scores */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Your Recent Test Scores
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Track your progress and see improvement over time
            </p>
          </div>

          <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Test</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Overall Score</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Section Scores</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                  {recentScores.map((score, index) => (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-600">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {score.test}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                        {score.date}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                          {score.score}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex space-x-2">
                          {Object.entries(score.sections).map(([section, sectionScore]) => (
                            <span key={section} className="text-xs bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded">
                              {section}: {sectionScore}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MockTests;
