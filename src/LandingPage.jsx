import React, { useState, useEffect, useRef } from "react";

// A simple utility to check if an element is in view for scroll-reveal effects.
const useOnScreen = (ref, rootMargin = '0px') => {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          observer.unobserve(entry.target); // Stop observing after it's visible
        }
      },
      { rootMargin }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, rootMargin]);
  return isIntersecting;
};

// Component to handle the scroll-reveal animation
const AnimatedDiv = ({ children, className = '', animation = 'fade-in-up' }) => {
  const ref = useRef();
  const isVisible = useOnScreen(ref, '-100px'); // Trigger 100px before it's fully on screen

  return (
    <div
      ref={ref}
      className={`${className} ${
        isVisible ? `animate-${animation}` : 'opacity-0'
      } transition-opacity duration-700 ease-out`}
    >
      {children}
    </div>
  );
};

export default function CreatorBoostAI() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!email) return setMessage({ type: "error", text: "Enter a valid email." });
    setLoading(true);
    setMessage(null);
    try {
      // Replace with real API
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Subscription failed");
      setMessage({ type: "success", text: "Subscribed! Check your inbox." });
      setEmail("");
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  }

  function checkoutPlan(plan) {
    // This is a placeholder for a real checkout process
    // In a real app, this would redirect to a payment page
    console.log(`Checking out plan: ${plan}`);
    // For this example, we'll just show a message.
    setMessage({ type: "success", text: `Redirecting to checkout for the ${plan} plan!` });
  }

  return (
    <>
    <style>
      {`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInBottom {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-fade-in {
          animation: fadeIn 0.7s forwards;
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.7s forwards;
        }

        .animate-fade-in-bottom {
          animation: fadeInBottom 0.7s forwards;
        }

        .animate-zoom-in {
          animation: zoomIn 0.7s forwards;
        }
      `}
    </style>
    <div className="min-h-screen bg-gray-950 text-gray-200 antialiased font-sans overflow-x-hidden relative">
      {/* Background Gradients: Dynamic, flowing background gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      

      {/* Header */}
      <header className="relative z-20 max-w-7xl mx-auto p-6 flex items-center justify-between backdrop-blur-md bg-gray-950/70 rounded-b-xl border-b border-gray-800 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg text-xl">CB</div>
          <div>
            <h1 className="font-extrabold text-lg md:text-xl text-white tracking-wide">CreatorBoostAI</h1>
            <p className="text-xs text-gray-400 opacity-80">AI copilot + growth engine for creators</p>
          </div>
        </div>
        <nav className="flex items-center gap-6">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition duration-300 relative group">
            Features
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition duration-300 relative group">
            Pricing
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </a>
          <a href="#contact" className="text-sm text-gray-400 hover:text-white transition duration-300 relative group">
            Contact
            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </a>
          <button onClick={() => checkoutPlan('starter')} className="ml-2 px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-pink-500 text-gray-900 rounded-full text-sm font-semibold hover:from-yellow-500 hover:to-pink-600 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg">
            Start Free Trial
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 text-center max-w-7xl mx-auto px-6 py-28 md:py-36 flex flex-col items-center justify-center">
        <AnimatedDiv>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
            Create, grow, and monetize your content with AI.
          </h2>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-6">
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 opacity-90">
            The all-in-one AI platform for Indian creators, influencers, and startups. Automate your workflow, boost your growth, and increase your earnings.
          </p>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-10">
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => checkoutPlan('pro')} className="px-9 py-4 bg-gradient-to-r from-yellow-400 to-pink-500 text-gray-900 rounded-full font-bold shadow-xl hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-2xl">
              Start 7-day Free Trial
            </button>
            <a href="#features" className="px-9 py-4 border border-gray-600 rounded-full text-gray-300 font-medium hover:bg-gray-800 transition duration-300 transform hover:-translate-y-0.5">
              Explore Features
            </a>
          </div>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-8">
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
            <input
              aria-label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 w-full sm:w-auto px-6 py-4 border border-gray-700 bg-gray-800/80 text-gray-300 rounded-full outline-none focus:ring-2 focus:ring-yellow-300 transition duration-300 placeholder-gray-500 backdrop-blur-sm"
              placeholder="Your email for early access"
            />
            <button
              disabled={loading}
              type="submit"
              className="px-6 py-4 w-full sm:w-auto bg-gray-700 text-gray-200 rounded-full font-medium hover:bg-gray-600 transition duration-300 transform hover:-translate-y-0.5"
            >
              {loading ? 'Saving...' : 'Get Early Access'}
            </button>
          </form>
          {message && (
            <p className={`mt-3 text-sm ${message.type === 'error' ? 'text-red-500' : 'text-green-500'}`}>{message.text}</p>
          )}
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-8 text-sm text-gray-500 opacity-70">
          Made for creators, by creators • No credit card required for trial
        </AnimatedDiv>
      </section>

      {/* Hero Image / App Showcase */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <AnimatedDiv animation="zoom-in">
          <div className="relative w-full aspect-video md:aspect-[16/9] bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl border border-gray-700 p-8 flex items-center justify-center transform hover:scale-[1.01] transition-transform duration-500 group">
            {/* Faux browser bar/window title */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="absolute top-4 right-4 text-xs text-gray-500">
              creatorboost.ai
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center p-8 opacity-90 group-hover:opacity-100 transition-opacity duration-500">
              <img src="https://assets.website-files.com/62c90c37f0ef5b778263a2a4/62c9183060c29f6ac55f247d_mockup.png" alt="AI Creators Showcase" className="w-full h-full object-contain" />
            </div>
            
            <div className="absolute bottom-8 right-8 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              <button className="px-6 py-3 border border-gray-600 rounded-full text-sm text-gray-300 hover:bg-gray-800 transition">
                Learn More
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-full text-sm font-semibold hover:from-purple-600 hover:to-pink-700 transition-all" onClick={() => checkoutPlan('pro')}>
                Try Creator Studio
              </button>
            </div>
          </div>
        </AnimatedDiv>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <AnimatedDiv animation="fade-in-up">
          <h3 className="text-3xl md:text-4xl font-bold text-center">Your all-in-one AI growth engine</h3>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-2">
          <p className="text-gray-400 text-lg text-center">From content ideation to monetization, we’ve got you covered.</p>
        </AnimatedDiv>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatedDiv animation="fade-in-bottom">
            <FeatureCard
              title="AI Content Studio"
              desc="Generate scripts, natural voiceovers, and auto-captions for YouTube, Instagram, and more. Supports Hinglish."
              icon="🤖"
            />
          </AnimatedDiv>
          <AnimatedDiv animation="fade-in-bottom">
            <FeatureCard
              title="Growth & Analytics"
              desc="Get AI-driven insights on your audience, competitor performance, and trending topics to scale faster."
              icon="📈"
            />
          </AnimatedDiv>
          <AnimatedDiv animation="fade-in-bottom">
            <FeatureCard
              title="Monetization Hub"
              desc="Connect with brands for sponsorships, sell digital products, and manage memberships—all in one place."
              icon="💸"
            />
          </AnimatedDiv>
        </div>
      </section>
      
      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gray-900/40 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedDiv animation="fade-in-up">
            <h3 className="text-3xl md:text-4xl font-bold text-center">Pricing</h3>
          </AnimatedDiv>
          <AnimatedDiv animation="fade-in-up" className="mt-2">
            <p className="text-gray-400 text-lg text-center">Simple plans—scale as you grow. No credit card required for your free trial.</p>
          </AnimatedDiv>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedDiv animation="fade-in-bottom">
              <PricingCard
                name="Starter"
                price="₹199/mo"
                bullets={["15 AI video credits/mo", "Access to AI Script Writer", "7-day free trial", "Email support"]}
                onSelect={() => checkoutPlan('starter')}
              />
            </AnimatedDiv>
            <AnimatedDiv animation="fade-in-bottom">
              <PricingCard
                name="Pro"
                price="₹499/mo"
                bullets={["60 AI video credits/mo", "AI Content Studio suite", "Full Growth Analytics", "Sponsorship Marketplace access", "Priority support"]}
                featured
                onSelect={() => checkoutPlan('pro')}
              />
            </AnimatedDiv>
            <AnimatedDiv animation="fade-in-bottom">
              <PricingCard
                name="Team"
                price="₹999/mo"
                bullets={["Unlimited video credits", "All Pro features included", "Team management for 3 members", "Shared analytics dashboard", "Dedicated account manager"]}
                onSelect={() => checkoutPlan('team')}
              />
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <AnimatedDiv animation="fade-in-up">
          <h3 className="text-3xl md:text-4xl font-bold text-center">What Creators Say</h3>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-2">
          <p className="text-gray-400 text-lg text-center">Hear from our community of successful creators.</p>
        </AnimatedDiv>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatedDiv animation="fade-in-bottom">
            <Testimonial
              name="Ravi, Student Creator"
              text="CreatorBoostAI saved me 10+ hours per week! Video ideas never run out, and I can focus on filming."
            />
          </AnimatedDiv>
          <AnimatedDiv animation="fade-in-bottom">
            <Testimonial
              name="Sana, EdTech Creator"
              text="The AI scripts are incredibly punchy, and the Hinglish localization is always on point. My audience loves it!"
            />
          </AnimatedDiv>
          <AnimatedDiv animation="fade-in-bottom">
            <Testimonial
              name="Ankit, Campus Founder"
              text="Our team now ships 2 high-quality videos every week with half the effort. It's a game-changer for our content strategy."
            />
          </AnimatedDiv>
        </div>
      </section>

      {/* Call to Action before Footer */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-16 text-center text-white shadow-inner">
        <AnimatedDiv animation="fade-in-up">
          <h3 className="text-4xl font-bold mb-4">Ready to boost your creativity?</h3>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up" className="mt-2">
          <p className="text-xl opacity-90 mb-8">Join thousands of creators simplifying their workflow with AI.</p>
        </AnimatedDiv>
        <AnimatedDiv animation="fade-in-up">
          <button onClick={() => checkoutPlan('pro')} className="px-10 py-5 bg-white text-gray-900 rounded-full font-bold text-lg shadow-2xl hover:scale-105 transition-transform duration-300 transform-gpu hover:shadow-yellow-300/50">
            Start Your Free Trial Today
          </button>
        </AnimatedDiv>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-950/70 backdrop-blur-lg text-white py-10 border-t border-gray-800 shadow-inner-top">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-bold text-lg">CreatorBoostAI</div>
            <div className="text-sm text-gray-500 opacity-80">AI tools for Indian creators • Made with ❤️ by Nimai</div>
          </div>
          <div className="flex gap-6 items-center">
            <a className="text-sm text-gray-500 hover:text-white transition duration-300" href="#privacy">Privacy Policy</a>
            <a className="text-sm text-gray-500 hover:text-white transition duration-300" href="#terms">Terms of Service</a>
            <a className="text-sm text-gray-500 hover:text-white transition duration-300" href="mailto:contact@creatorboostai.com">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}

function FeatureCard({ title, desc, icon }) {
  return (
    <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700 shadow-xl hover:shadow-2xl hover:border-yellow-400/50 transition-all duration-300 transform hover:-translate-y-2">
      <div className="text-4xl mb-4 text-yellow-400">{icon}</div>
      <h4 className="font-semibold text-white text-xl">{title}</h4>
      <p className="text-gray-400 mt-2 text-base leading-relaxed">{desc}</p>
    </div>
  );
}

function PricingCard({ name, price, bullets = [], featured = false, onSelect }) {
  return (
    <div className={`border rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 hover:shadow-3xl ${featured ? 'bg-gradient-to-br from-gray-800/80 to-purple-900/80 shadow-2xl scale-105 border-yellow-400/50' : 'bg-gray-900/60 border-gray-800'}`}>
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="text-sm text-gray-400">{name}</div>
          <div className="text-3xl font-bold mt-2 text-white">{price}</div>
        </div>
        <button onClick={onSelect} className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 ${featured ? 'bg-gradient-to-r from-yellow-400 to-pink-500 text-gray-900 shadow-md hover:from-yellow-500 hover:to-pink-600' : 'border border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'}`}>
          Start Trial
        </button>
      </div>
      <ul className="mt-6 text-sm text-gray-400 space-y-3">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Testimonial({ name, text }) {
  return (
    <div className="bg-gray-900/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-800 shadow-md hover:shadow-xl hover:border-purple-400/50 transition-all duration-300 transform hover:-translate-y-2">
      <div className="text-lg text-gray-400 leading-relaxed italic">“{text}”</div>
      <div className="mt-6 font-semibold text-white flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-inner">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <span>{name}</span>
      </div>
    </div>
  );
}
