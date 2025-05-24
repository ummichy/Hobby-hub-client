import React from "react";
import { Users, HeartHandshake, Lightbulb, Globe } from "lucide-react";

function TopHobbiesStats() {
  return (
    <section className="mx-4 md:mx-10 lg:mx-24"> {/* increased md margin */}
      <div className="container mx-auto px-4 sm:px-10 md:px-12 lg:px-20 py-20 md:py-24 bg-gradient-to-tr from-gray-100 to-gray-200 rounded-3xl shadow-lg md:my-24">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-center md:px-8 lg:px-10 text-gray-800">
          Building Connections Through Shared Passions
        </h2>

        <p className="text-center mb-8 md:px-8 lg:px-28 text-gray-600">
          At HobbyHub, every hobby is more than just an activity — it's a way to connect, grow, and belong. 
          Explore the core values that make our hobby communities vibrant, supportive, and inspiring.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-2 lg:gap-2">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <Users className="w-14 h-14 mx-auto mb-6 text-gray-700" />
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-700 text-center">
              Genuine Connections
            </h3>
            <p className="text-gray-700">
              Meet passionate people who share your interests, building friendships that go beyond the hobby.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <HeartHandshake className="w-14 h-14 mx-auto mb-6 text-gray-700" />
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-700 text-center">
              Support & Care
            </h3>
            <p className="text-gray-700">
              Join a community that cheers your progress, shares knowledge, and celebrates every milestone.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <Lightbulb className="w-14 h-14 mx-auto mb-6 text-gray-700" />
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-700">
              Lifelong Learning
            </h3>
            <p className="text-gray-700">
              Discover new skills, ideas, and perspectives through workshops, events, and collaborative projects.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <Globe className="w-14 h-14 mx-auto mb-6 text-gray-700" />
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-700">
              Worldwide Community
            </h3>
            <p className="text-gray-700">
              Connect with hobbyists globally, sharing experiences and cultures that enrich your journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopHobbiesStats;
