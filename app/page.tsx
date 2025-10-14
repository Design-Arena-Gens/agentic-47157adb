import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="section bg-gradient-to-br from-volt-gray-50 to-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-volt-secondary mb-6">
                Control your energy. Save every month.
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                VoltSense learns your home&apos;s patterns to cut waste without cutting comfort.
              </p>
              <Link href="/contact" className="btn-primary">
                Get Started
              </Link>
            </div>
            <div className="relative h-96 lg:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-volt-primary to-volt-primary-dark rounded-3xl opacity-10"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image 
                  src="/images/icon-monitor.svg" 
                  alt="Energy monitoring illustration" 
                  width={240} 
                  height={240}
                  className="opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white border-y border-gray-200">
        <div className="container">
          <p className="text-center text-gray-500 text-sm font-semibold uppercase tracking-wider mb-8">
            Trusted by Leading Companies
          </p>
          <div className="grid grid-cols-3 gap-8 items-center justify-items-center opacity-60">
            <div className="text-4xl font-bold text-gray-400">TechCorp</div>
            <div className="text-4xl font-bold text-gray-400">EcoHome</div>
            <div className="text-4xl font-bold text-gray-400">SmartLiving</div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section bg-volt-gray-50">
        <div className="container">
          <h2 className="text-center text-4xl font-bold text-volt-secondary mb-4">How It Works</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            VoltSense makes energy management simple with three easy steps
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-volt-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-volt-secondary">1</span>
              </div>
              <h3 className="text-2xl font-bold text-volt-secondary mb-3">Install</h3>
              <p className="text-gray-600">
                Quick 15-minute setup connects to your electrical panel. No electrician needed.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-volt-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-volt-secondary">2</span>
              </div>
              <h3 className="text-2xl font-bold text-volt-secondary mb-3">Monitor</h3>
              <p className="text-gray-600">
                VoltSense learns your usage patterns and identifies waste in real-time.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-volt-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-volt-secondary">3</span>
              </div>
              <h3 className="text-2xl font-bold text-volt-secondary mb-3">Save</h3>
              <p className="text-gray-600">
                Automatic optimizations reduce your bill by up to 30% without lifting a finger.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="card max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative h-80">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image 
                    src="/images/icon-chart.svg" 
                    alt="Real-time monitoring" 
                    width={200} 
                    height={200}
                  />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-volt-secondary mb-6">
                  Smart Energy Management at Your Fingertips
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-volt-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-gray-700"><strong>Real-time inverter & grid monitoring</strong> - See exactly where every watt goes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-volt-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-gray-700"><strong>Battery-friendly charge/discharge logic</strong> - Maximize battery life and savings</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-volt-primary flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-gray-700"><strong>Home Assistant via MQTT, out of the box</strong> - Seamless smart home integration</span>
                  </li>
                </ul>
                <Link href="/features" className="btn-secondary mt-6">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
