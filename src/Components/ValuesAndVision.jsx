import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { Tooltip as ReactTooltip } from 'react-tooltip';

const ValuesAndVision = () => {
  return (
    <section className="relative py-20 px-6 sm:py-28  md:py-32 lg:px-32 rounded-3xl shadow-lg overflow-hidden">
      <section className="container mx-auto px-4  lg:px-24">

        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="pattern-circles"
                x="0"
                y="0"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="10" cy="10" r="2" fill="#14B8A6" />
                <circle cx="30" cy="30" r="2" fill="#14B8A6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern-circles)" />
          </svg>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12 sm:mb-20 tracking-wide uppercase">
          <Typewriter
            words={[
              'Our Values & Vision',
              'Community First',
              'Creativity Unleashed',
              'Growth & Inspiration',
            ]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </h2>

        <div className="grid grid-cols-1  md:grid-cols-3 gap-4 lg:gap-16 text-center text-black relative z-10 animate-fadeIn">

          <div className="p-8 bg-white rounded-xl shadow-md border-l-8 border-gray-700 hover:shadow-xl transition-shadow duration-700 ease-in-out">
            <h3 className="text-3xl font-semibold mb-6 tracking-tight text-gray-700">
              Community First
            </h3>
            <p className="text-lg font-light tracking-wide mb-4 leading-relaxed">
              We believe the true power of{' '}
              <span
                data-tooltip-id="tip1"
                data-tooltip-content="Strong bonds through shared hobbies"
                className="underline cursor-help font-semibold text-black"
              >
                community
              </span>{' '}
              nurtures growth and belonging.
            </p>
            <p className="text-sm text-gray-600 max-w-xs mx-auto">
              Our platform fosters connections that transcend mere interests,
              turning individual passions into collective journeys. Together,
              we create a thriving ecosystem where every member feels valued
              and inspired.
            </p>
            <ReactTooltip id="tip1" place="top" type="dark" effect="solid" />
          </div>

          <div className="p-8 bg-white rounded-xl shadow-md border-l-8 border-gray-700 hover:shadow-xl transition-shadow duration-700 ease-in-out">
            <h3 className="text-3xl font-semibold mb-6 tracking-tight text-gray-700">
              Creativity Unleashed
            </h3>
            <p className="text-lg font-light tracking-wide mb-4 leading-relaxed">
              Every hobby sparks{' '}
              <span
                data-tooltip-id="tip2"
                data-tooltip-content="Explore and express your unique talents"
                className="underline cursor-help font-semibold text-black"
              >
                creativity
              </span>{' '}
              and endless possibilities.
            </p>
            <p className="text-sm text-gray-600  max-w-xs mx-auto">
              At HobbyHub, creativity is the heartbeat that drives innovation
              and expression. We provide a canvas for users to explore their
              talents, share ideas, and push the boundaries of their
              imagination.
            </p>
            <ReactTooltip id="tip2" place="top" type="dark" effect="solid" />
          </div>

          <div className="p-8 bg-white rounded-xl shadow-md border-l-8 border-gray-700 hover:shadow-xl transition-shadow duration-700 ease-in-out">
            <h3 className="text-3xl font-semibold mb-6 tracking-tight text-gray-700">
              Growth & Inspiration
            </h3>
            <p className="text-lg font-light tracking-wide mb-4 leading-relaxed">
              HobbyHub empowers{' '}
              <span
                data-tooltip-id="tip3"
                data-tooltip-content="Learn, evolve, inspire others"
                className="underline cursor-help font-semibold text-black"
              >
                growth
              </span>{' '}
              and lifelong inspiration.
            </p>
            <p className="text-sm  max-w-xs mx-auto text-gray-600">
              Learning never stops here. Through workshops, mentorship, and
              shared experiences, our community members uplift each other,
              inspiring growth that lasts a lifetime.
            </p>
            <ReactTooltip id="tip3" place="top" type="dark" effect="solid" />
          </div>

        </div>
      </section>
    </section>
  );
};

export default ValuesAndVision;
