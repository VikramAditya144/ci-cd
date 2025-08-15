import { Phone, Scale, Users, Shield, Clock, MapPin, Star, ArrowRight, Play, Mic, FileText, UserCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Scale className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-primary">Nyaya.ai</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-foreground hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">How it Works</a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">Contact</a>
          </nav>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Your AI Legal
              <span className="text-primary block">Voice Assistant</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Get instant legal advice, understand your rights, and connect with expert lawyers 
              through our intelligent voice bot. Just call and speak naturally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </button>
              <button className="border border-border text-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary transition-colors flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-secondary">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Nyaya.ai?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered voice bot provides comprehensive legal assistance with human-like understanding
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Mic className="w-8 h-8" />,
                title: "Voice-First Interface",
                description: "Speak naturally in your language. No typing, no complex forms - just talk like you would to a real lawyer."
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "24/7 Availability",
                description: "Get legal advice anytime, anywhere. No waiting for office hours or scheduling appointments."
              },
              {
                icon: <Scale className="w-8 h-8" />,
                title: "Expert Legal Knowledge",
                description: "Powered by comprehensive legal databases and trained on thousands of real cases and precedents."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Lawyer Matching",
                description: "Get connected with verified lawyers who have successfully handled similar cases in your area."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Privacy & Security",
                description: "Your conversations are encrypted and protected. We maintain strict confidentiality standards."
              },
              {
                icon: <FileText className="w-8 h-8" />,
                title: "Document Generation",
                description: "Automatically generate legal documents, contracts, and letters based on your requirements."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-background p-6 rounded-xl border border-border hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Getting legal help has never been easier. Follow these simple steps:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Call Nyaya.ai",
                description: "Dial our toll-free number and speak naturally about your legal issue. Our AI understands context and asks clarifying questions."
              },
              {
                step: "02",
                title: "Get Instant Advice",
                description: "Receive immediate legal guidance, explanations of your rights, and step-by-step solutions to your problem."
              },
              {
                step: "03",
                title: "Connect with Lawyers",
                description: "If you need expert representation, we'll match you with qualified lawyers in your area who specialize in your type of case."
              }
            ].map((step, index) => (
              <div
                key={index}
                className="text-center"
              >
                <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lawyer Matching Section */}
      <section className="py-16 px-4 bg-secondary">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Find the Perfect Lawyer for Your Case
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our AI analyzes your legal situation and matches you with experienced lawyers who have successfully handled similar cases in your jurisdiction.
              </p>
              <div className="space-y-4">
                {[
                  "Verified credentials and track records",
                  "Specialization in your legal area",
                  "Geographic proximity to your location",
                  "Success rates with similar cases",
                  "Client reviews and ratings"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-background p-8 rounded-xl border border-border">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Dr. Sarah Johnson</h4>
                    <p className="text-sm text-muted-foreground">Family Law Specialist</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                      <span className="text-sm text-muted-foreground ml-2">4.9 (127 reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-secondary rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Downtown Legal Center</h4>
                    <p className="text-sm text-muted-foreground">2.3 miles from your location</p>
                    <p className="text-sm text-muted-foreground">Successfully handled 45+ similar cases</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to Get Legal Help?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Don&apos;t let legal issues overwhelm you. Call Nyaya.ai now and get the guidance you need in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call 1-800-NYAYA-AI
              </button>
              <button className="border border-border text-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary transition-colors flex items-center gap-2">
                Learn More
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-primary">Nyaya.ai</span>
              </div>
              <p className="text-muted-foreground">
                Your AI-powered legal voice assistant, making legal help accessible to everyone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Legal Consultation</li>
                <li>Lawyer Matching</li>
                <li>Document Generation</li>
                <li>Case Analysis</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>1-800-NYAYA-AI</li>
                <li>support@nyaya.ai</li>
                <li>24/7 Support</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Nyaya.ai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
