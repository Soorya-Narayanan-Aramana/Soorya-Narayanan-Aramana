import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Instagram, MapPin, Clock, Users } from "lucide-react";

const ContactSection = () => {
  const handleInstagramClick = () => {
    window.open("https://instagram.com/sooryaspacelegend", "_blank");
  };

  const contactInfo = [
    {
      icon: <Instagram className="h-6 w-6" />,
      title: "Instagram",
      subtitle: "Follow us for updates",
      value: "@sooryaspacelegend",
      action: handleInstagramClick,
      color: "from-pink-500 to-purple-600"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "School Location",
      subtitle: "Find us at",
      value: "Amara Jyothi Public School",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Operating Hours",
      subtitle: "We're available during",
      value: "School Hours & Breaks",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Student Community",
      subtitle: "Join our growing",
      value: "500+ Happy Students",
      color: "from-green-500 to-emerald-600"
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 bg-orange-600/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get in <span className="text-orange-400">Touch</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to upgrade your school supplies? Connect with us and discover 
            the SNA Incorporation experience!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <Card
              key={index}
              className={`
                bg-white/5 backdrop-blur-sm border-white/10 hover:border-orange-500/30 
                transition-all duration-500 transform hover:scale-105 rounded-3xl overflow-hidden group
                ${info.action ? 'cursor-pointer' : ''}
              `}
              onClick={info.action}
            >
              <CardHeader className="text-center pb-4">
                <div className={`
                  w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${info.color} 
                  flex items-center justify-center text-white mb-4 
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  {info.icon}
                </div>
                <CardTitle className="text-lg text-white group-hover:text-orange-400 transition-colors duration-300">
                  {info.title}
                </CardTitle>
                <p className="text-sm text-gray-400">{info.subtitle}</p>
              </CardHeader>
              <CardContent>
                <p className="text-center font-semibold text-orange-400">
                  {info.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main CTA Section */}
        <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/5 backdrop-blur-sm border-orange-500/20 rounded-3xl">
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-6">🛍️</div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Order?
            </h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of students who've already discovered the perfect school supplies. 
              DM us on Instagram to place your order or ask any questions!
            </p>
            
            <div className="space-y-4">
              <Button
                onClick={handleInstagramClick}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-bold py-4 px-12 text-lg rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40"
              >
                <Instagram className="mr-3 h-6 w-6" />
                Message Us on Instagram
              </Button>
              
              <div className="flex items-center justify-center space-x-2 text-gray-400">
                <span className="text-sm">Quick responses during school hours</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <div className="mb-6">
            <h4 className="text-2xl font-bold bg-gradient-to-r from-white via-orange-100 to-orange-300 bg-clip-text text-transparent">
              SNA INCORPORATION
            </h4>
            <p className="text-orange-400 text-sm font-medium tracking-wider">
              Cool stuff, right at school
            </p>
          </div>
          
          <div className="space-y-2 text-gray-400 text-sm">
            <p>© 2025 SNA Incorporation. Made with ❤️ by students, for students.</p>
            <p>Proudly serving the Amara Jyothi Public School community</p>
          </div>
          
          <div className="mt-6 flex justify-center">
            <Button
              variant="ghost"
              onClick={handleInstagramClick}
              className="text-gray-400 hover:text-orange-400 transition-colors duration-300"
            >
              <Instagram className="h-5 w-5 mr-2" />
              @sooryaspacelegend
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;