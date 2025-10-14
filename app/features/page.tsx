import Image from 'next/image';
import Link from 'next/link';

export default function Features() {
  const features = [
    {
      icon: '/images/icon-monitor.svg',
      title: 'Real-Time Monitoring',
      description: 'Track your energy consumption down to the individual appliance level with live updates.'
    },
    {
      icon: '/images/icon-battery.svg',
      title: 'Smart Battery Management',
      description: 'Intelligent charge/discharge cycles that maximize battery lifespan and efficiency.'
    },
    {
      icon: '/images/icon-home.svg',
      title: 'Home Assistant Ready',
      description: 'Native MQTT integration for seamless Home Assistant automation workflows.'
    },
    {
      icon: '/images/icon-chart.svg',
      title: 'Predictive Analytics',
      description: 'AI-powered forecasting helps you anticipate and optimize future energy usage.'
    },
    {
      icon: '/images/icon-automation.svg',
      title: 'Automated Scheduling',
      description: 'Set it and forget it with intelligent automation that adapts to your lifestyle.'
    },
    {
      icon: '/images/icon-security.svg',
      title: 'Bank-Grade Security',
      description: 'End-to-end encryption and local processing keep your data private and secure.'
    }
  ];

  return (
    <main className="min-h-screen">
      <section className="section bg-gradient-to-br from-volt-secondary to-volt-secondary-light text-white">
        <div className="container text-center">
          <h1 className="text-5xl font-bold mb-6">Powerful Features for Smart Energy</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            VoltSense combines cutting-edge technology with intuitive design to deliver unparalleled energy management capabilities.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-volt-secondary text-center mb-12">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="mb-4">
                  <Image src={feature.icon} alt={feature.title} width={48} height={48} />
                </div>
                <h3 className="text-xl font-bold text-volt-secondary mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-volt-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-volt-secondary text-center mb-12">VoltSense vs. Generic Monitor X</h2>
          <div className="card max-w-4xl mx-auto overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-volt-gray-100">
                  <tr>
                    <th className="py-4 px-6 text-left text-volt-secondary font-bold">Feature</th>
                    <th className="py-4 px-6 text-center text-volt-primary font-bold">VoltSense</th>
                    <th className="py-4 px-6 text-center text-gray-500 font-bold">Generic Monitor X</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-200">
                    <td className="py-4 px-6 font-medium text-gray-700">Real-time monitoring</td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-volt-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-gray-400 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200 bg-volt-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-700">Battery optimization</td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-volt-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-red-400 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                      </svg>
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="py-4 px-6 font-medium text-gray-700">Home Assistant MQTT</td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-volt-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-red-400 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                      </svg>
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200 bg-volt-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-700">AI predictive analytics</td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-volt-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-red-400 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                      </svg>
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="py-4 px-6 font-medium text-gray-700">Local data processing</td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-volt-primary mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <svg className="w-6 h-6 text-red-400 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                      </svg>
                    </td>
                  </tr>
                  <tr className="border-t border-gray-200 bg-volt-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-700">Average savings per year</td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-volt-primary font-bold">$450</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-gray-500 font-bold">$120</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-volt-secondary text-center mb-4">Technical Integration</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            VoltSense provides a robust MQTT API for seamless integration with your smart home ecosystem
          </p>
          <div className="card max-w-3xl mx-auto bg-volt-gray-900 text-white overflow-hidden">
            <div className="bg-volt-gray-800 px-6 py-3 border-b border-volt-gray-700">
              <p className="text-sm text-gray-400 font-mono">Sample MQTT Payload</p>
            </div>
            <pre className="p-6 overflow-x-auto text-sm">
              <code className="font-mono">{`{
  "timestamp": "2025-10-14T12:00:00Z",
  "grid": {
    "power": 2450,
    "voltage": 240.2,
    "frequency": 60.01
  },
  "battery": {
    "soc": 85,
    "power": -800,
    "status": "discharging"
  },
  "solar": {
    "power": 3200,
    "daily_yield": 18.4
  },
  "consumption": {
    "total": 1950,
    "breakdown": {
      "hvac": 850,
      "kitchen": 320,
      "other": 780
    }
  }
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-br from-volt-primary to-volt-primary-dark text-volt-secondary">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Take Control?</h2>
          <p className="text-xl mb-8 opacity-90">
            Start saving money and energy today with VoltSense
          </p>
          <Link href="/contact" className="btn-secondary bg-white text-volt-primary hover:bg-volt-gray-100 border-white">
            Get Started Now
          </Link>
        </div>
      </section>
    </main>
  );
}
