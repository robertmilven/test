import React from 'react'
import { Users, Target, Award, Globe } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Team Members' },
    { icon: Globe, value: '50+', label: 'Countries' },
    { icon: Award, value: '15+', label: 'Awards Won' },
    { icon: Target, value: '99%', label: 'Success Rate' }
  ]

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">
              About Neurobus
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              We're pioneering the future of artificial intelligence with our advanced neural network platform. 
              Founded by AI researchers and industry veterans, Neurobus makes cutting-edge machine learning 
              accessible to developers and enterprises worldwide.
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Our mission is to democratize AI by providing powerful, easy-to-use tools that enable anyone 
              to build, train, and deploy neural networks at scale. From startups to Fortune 500 companies, 
              we're trusted by organizations that need reliable AI solutions.
            </p>
            
            {/* Key points */}
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-4"></div>
                <span className="text-gray-300">Founded in 2020 by AI research team</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-4"></div>
                <span className="text-gray-300">Backed by leading venture capital firms</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-4"></div>
                <span className="text-gray-300">Serving customers in 50+ countries</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 text-center"
              >
                <div className="bg-blue-600/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Our Leadership</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Meet the team of AI experts and industry leaders driving innovation at Neurobus
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Chen',
                role: 'CEO & Co-Founder',
                bio: 'Former AI Research Director at Google, PhD from Stanford'
              },
              {
                name: 'Michael Rodriguez',
                role: 'CTO & Co-Founder',
                bio: 'Ex-Tesla Autopilot team, MIT Computer Science'
              },
              {
                name: 'Dr. James Park',
                role: 'Head of Research',
                bio: 'Published 50+ papers on neural networks, Carnegie Mellon PhD'
              }
            ].map((member, index) => (
              <div 
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{member.name}</h4>
                <p className="text-blue-400 mb-3">{member.role}</p>
                <p className="text-gray-300 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About