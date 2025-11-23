import { Wrench, ThermometerSnowflake, Flame, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const services = [
  {
    icon: Wrench,
    title: "Washing Machine Repair",
    image: "https://images.unsplash.com/photo-1696546761269-a8f9d2b80512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMHJlcGFpcnxlbnwxfHx8fDE3NjM3NzIxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Complete washing machine repair and maintenance services",
    features: [
      "All brands serviced",
      "Drum & motor repair",
      "Water leakage fix",
      "Installation service"
    ]
  },
  {
    icon: ThermometerSnowflake,
    title: "Refrigerator Repair",
    image: "https://images.unsplash.com/photo-1716193696093-9c54b6a290e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZyaWdlcmF0b3IlMjByZXBhaXJ8ZW58MXx8fHwxNzYzODc1MzA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Expert refrigerator and freezer repair at your doorstep",
    features: [
      "Cooling issues",
      "Compressor repair",
      "Gas refilling",
      "Thermostat replacement"
    ]
  },
  {
    icon: Flame,
    title: "Oven Repair",
    image: "https://images.unsplash.com/photo-1754568401041-11ad5769ed7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdmVuJTIwcmVwYWlyfGVufDF8fHx8MTc2Mzg3NTMwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: "Professional microwave and oven repair services",
    features: [
      "Heating problems",
      "Control panel fix",
      "Door seal replacement",
      "Timer repair"
    ]
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive repair solutions for all your home appliances
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white p-3 rounded-full">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl mb-3 text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
