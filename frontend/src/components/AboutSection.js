import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Users, Heart, Lightbulb, Target } from "lucide-react";

const AboutSection = () => {
  const founders = [
    {
      name: "Soorya",
      role: "Co-Founder & Operations",
      description: "Passionate about bringing quality products to fellow students",
      icon: "🚀",
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Nathan",
      role: "Co-Founder & Design",
      description: "Creative mind behind our product selection and presentation",
      icon: "🎨",
      color: "from-orange-500 to-yellow-500"
    },
    {
      name: "Ayush",
      role: "Co-Founder & Marketing",
      description: "Building connections and spreading the SNA experience",
      icon: "📢",
      color: "from-orange-500 to-pink-500"
    }
  ];

  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Student-First",
      description: "Everything we do is designed with students in mind"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Affordable Quality",
      description: "Premium products at prices that won't break the bank"
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation",
      description: "Constantly finding new ways to serve our school community"
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-20 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-orange-600/5 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-orange-400">SNA Incorporation</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Born from a simple idea among friends at Amara Jyothi Public School, 
            SNA Incorporation has grown into the go-to source for quality school supplies 
            that combine functionality with fun.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-20">
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 rounded-3xl p-8 md:p-12">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-black mb-6 px-4 py-2 text-sm font-semibold">
                    <Users className="w-4 h-4 mr-2" />
                    Our Story
                  </Badge>
                  <h3 className="text-3xl font-bold text-white mb-6">
                    Three Friends, One Vision
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    It all started during a regular school day when Soorya, Nathan, and Ayush 
                    noticed their classmates struggling to find quality, affordable school supplies. 
                    The existing options were either too expensive or poor quality.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    That's when we decided to create something different - a student-run business 
                    that truly understands what students need and want. From premium stationery 
                    to trendy keychains and fun stickers, we've built SNA Incorporation to be 
                    your one-stop shop for everything cool at school.
                  </p>
                </div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-3xl p-8 backdrop-blur-sm border border-orange-500/20">
                    <div className="text-center space-y-6">
                      <div className="text-6xl">🎓</div>
                      <h4 className="text-2xl font-bold text-white">
                        Amara Jyothi Public School
                      </h4>
                      <p className="text-orange-400 font-semibold">Where it all began</p>
                      <div className="flex justify-center space-x-4 pt-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-white">500+</div>
                          <div className="text-sm text-gray-400">Happy Students</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-white">50+</div>
                          <div className="text-sm text-gray-400">Products</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-white">1</div>
                          <div className="text-sm text-gray-400">School Family</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Founders */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Meet the <span className="text-orange-400">Founders</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-orange-500/30 transition-all duration-500 transform hover:scale-105 rounded-3xl overflow-hidden group"
              >
                <CardHeader className="text-center pb-4">
                  <div className="text-6xl mb-4">{founder.icon}</div>
                  <CardTitle className="text-xl text-white group-hover:text-orange-400 transition-colors duration-300">
                    {founder.name}
                  </CardTitle>
                  <Badge className={`bg-gradient-to-r ${founder.color} text-white border-0 mt-2`}>
                    {founder.role}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-center leading-relaxed">
                    {founder.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            Our <span className="text-orange-400">Values</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group cursor-pointer"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-orange-500/30 transition-all duration-500 transform hover:scale-105 group">
                  <div className="text-orange-400 mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors duration-300">
                    {value.title}
                  </h4>
                  <p className="text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;