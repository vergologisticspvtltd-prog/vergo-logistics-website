import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Users, ShieldCheck, Truck, Briefcase } from "lucide-react";

export default function VergoLogisticsWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* SEO META (For Next.js / Deployment Ready) */}
      <head>
        <title>Vergo Logistics Private Limited</title>
        <meta
          name="description"
          content="Government Manpower Outsourcing, Logistics, Security & Construction Services by Vergo Logistics Pvt Ltd"
        />
      </head>

      {/* Header */}
      <header className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          {/* Logo Placeholder */}
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Vergo Logistics"
              className="h-12 w-auto"
            />
            <h1 className="text-xl font-bold hidden md:block">
              Vergo Logistics Pvt Ltd
            </h1>
          </div>

          <nav className="space-x-6 hidden md:block">
            <a href="#services" className="hover:text-gray-300">Services</a>
            <a href="#about" className="hover:text-gray-300">About</a>
            <a href="#portal" className="hover:text-gray-300">Portals</a>
            <a href="#hiring" className="hover:text-gray-300">Hiring</a>
            <a href="#contact" className="hover:text-gray-300">Contact</a>
          </nav>

          <div className="space-x-2">
            <Button variant="secondary">Employee Login</Button>
            <Button>Client Login</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-20">
        <div className="max-w-6xl mx-auto text-center px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Delivering Future
          </motion.h2>
          <p className="text-lg md:text-xl mb-8">
            Trusted Partner for Government Manpower Outsourcing, Logistics,
            Construction & Security Services.
          </p>
          <Button size="lg">Request Service</Button>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-semibold text-center mb-12">
            Our Services
          </h3>

          <div className="grid md:grid-cols-4 gap-6">

            <ServiceCard
              icon={<Users size={40} />}
              title="Govt. Manpower Outsourcing"
            />

            <ServiceCard
              icon={<Truck size={40} />}
              title="Logistics & 3PL Services"
            />

            <ServiceCard
              icon={<Briefcase size={40} />}
              title="Construction & Infrastructure"
            />

            <ServiceCard
              icon={<ShieldCheck size={40} />}
              title="Security Services"
            />

          </div>
        </div>
      </section>

      {/* ERP & Portal Section */}
      <section id="portal" className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-semibold text-center mb-12">
            Digital Service Portals
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <PortalCard
              title="Employee Portal"
              features={[
                "Attendance & Leave",
                "Salary & Payslip",
                "Document Upload",
                "Shift Management",
              ]}
            />

            <PortalCard
              title="Client Portal"
              features={[
                "Service Request",
                "Invoice & Billing",
                "Workforce Monitoring",
                "Support Ticket",
              ]}
            />

            <PortalCard
              title="Admin ERP"
              features={[
                "Employee Management",
                "Payroll System",
                "Contract Management",
                "Analytics Dashboard",
              ]}
            />

          </div>
        </div>
      </section>

      {/* Hiring Portal */}
      <section id="hiring" className="py-16">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h3 className="text-3xl font-semibold mb-6">Online Manpower Hiring</h3>
          <p className="mb-8">
            Apply online for government & private manpower job opportunities.
          </p>

          <div className="space-x-4">
            <Button size="lg">Apply for Job</Button>
            <Button variant="outline" size="lg">Employer Hiring</Button>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section id="about" className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-semibold mb-6">About Company</h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Vergo Logistics Private Limited provides reliable manpower,
            logistics, construction and security services to Government and
            Corporate sectors across India.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold text-lg mb-2">Director</h4>
                <p>Shuvabishnu Dash</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold text-lg mb-2">Director</h4>
                <p>Ranjan Kumar Pradhan</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-6">Company Documents</h3>
          <Button variant="outline">Download Company Profile</Button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-semibold mb-6">Contact Us</h3>

          <p>Email: vergologisticspvtltd@gmail.com</p>
          <p>Phone: +91 9348775779 | +91 9337215545</p>
          <p>
            Plot No.352/1290, Khajuripada, Kalapathar, Baideswar, Cuttack,
            Odisha, 754009
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} Vergo Logistics Pvt. Ltd.</p>
      </footer>
    </div>
  );
}

/* Service Card */
function ServiceCard({ icon, title }) {
  return (
    <Card className="rounded-2xl shadow-md text-center">
      <CardContent className="p-6">
        <div className="mb-4 flex justify-center text-blue-700">{icon}</div>
        <h4 className="text-lg font-semibold">{title}</h4>
      </CardContent>
    </Card>
  );
}

/* Portal Card */
function PortalCard({ title, features }) {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardContent className="p-6">
        <h4 className="text-xl font-semibold mb-4">{title}</h4>
        <ul className="list-disc pl-5 text-gray-600">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
