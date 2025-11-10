import React from 'react'
import { Brain, Layers, Zap, Shield, Code, BarChart3 } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: 'Advanced Neural Networks',
      description: 'State-of-the-art neural network architectures with cutting-edge algorithms for maximum performance.'
    },
    {
      icon: Layers,
      title: 'Deep Learning Layers',
      description: 'Build complex models with our intuitive layer-based approach, supporting all major deep learning paradigms.'
    },
    {
      icon: Zap,
      title: 'Lightning Performance',
      description: 'Optimized for speed with GPU acceleration and distributed computing capabilities.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security with end-to-end encryption and compliance with industry standards.'
    },
    {
      icon: Code,
      title: 'Developer Friendly',
      description: 'Clean APIs, comprehensive documentation, and SDKs for popular programming languages.'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Monitor model performance with detailed analytics and visualization tools.'
    }
  ]

  return (
    <section id="features" className="py-20 bg-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to build, train, and deploy neural networks at scale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center mb-4">
                <div className="bg-blue-600/20 p-3 rounded-lg mr-4">
                  <feature.icon className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Additional feature highlight */}
        <div className="mt-16 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-8 border border-blue-500/30">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Scale?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Our platform handles everything from prototyping to production deployment, 
              with auto-scaling infrastructure that grows with your needs.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
              Start Building
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features