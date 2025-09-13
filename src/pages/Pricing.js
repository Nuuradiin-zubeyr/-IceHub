import React, { useState, useEffect } from 'react';
import { Check, Star, Calculator, Clock, Shield, Zap } from 'lucide-react';

const Pricing = () => {
  const [calculatorData, setCalculatorData] = useState({
    weight: 100,
    days: 7,
    planType: 'basic'
  });

  const [estimatedCost, setEstimatedCost] = useState(0);
  const [additionalServices, setAdditionalServices] = useState({
    transportation: false,
    packaging: false,
    priority: false
  });

  const planPrices = {
    basic: 0.50,
    professional: 0.40,
    enterprise: 0.30
  };

  const calculateCost = () => {
    const pricePerKg = planPrices[calculatorData.planType];
    let totalCost = calculatorData.weight * calculatorData.days * pricePerKg;
    
    // Add additional services
    if (additionalServices.transportation) totalCost += 10;
    if (additionalServices.packaging) totalCost += 5;
    if (additionalServices.priority) totalCost += 20;
    
    setEstimatedCost(totalCost);
  };

  useEffect(() => {
    calculateCost();
  }, [calculatorData, additionalServices, calculateCost]);

  const handleCalculatorChange = (field, value) => {
    setCalculatorData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAdditionalServiceChange = (service) => {
    setAdditionalServices(prev => ({
      ...prev,
      [service]: !prev[service]
    }));
  };

  const pricingPlans = [
    {
      name: 'Basic',
      price: '0.50',
      period: 'per kg per day',
      description: 'Perfect for small-scale farmers and individual use',
      features: [
        'Up to 100kg storage',
        'Basic temperature control',
        'Standard security',
        'Email support',
        '7-day storage limit'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '0.40',
      period: 'per kg per day',
      description: 'Ideal for medium-scale businesses and cooperatives',
      features: [
        'Up to 500kg storage',
        'Advanced temperature control',
        'Enhanced security',
        'Priority support',
        '30-day storage limit',
        'Free packaging assistance'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '0.30',
      period: 'per kg per day',
      description: 'Best for large-scale operations and commercial use',
      features: [
        'Unlimited storage capacity',
        'Premium temperature control',
        '24/7 security monitoring',
        'Dedicated support',
        'Unlimited storage period',
        'Free transportation',
        'Custom storage solutions'
      ],
      popular: false
    }
  ];

  const additionalServicesList = [
    {
      service: 'Transportation (Pickup)',
      price: '$10',
      description: 'Pickup service within Mogadishu city limits'
    },
    {
      service: 'Transportation (Delivery)',
      price: '$15',
      description: 'Delivery service within Mogadishu city limits'
    },
    {
      service: 'Packaging Materials',
      price: '$5',
      description: 'Professional packaging materials and assistance'
    },
    {
      service: 'Extended Storage',
      price: '20%',
      description: 'Additional discount for storage beyond 30 days'
    },
    {
      service: 'Priority Processing',
      price: '$20',
      description: 'Fast-track processing and priority access'
    }
  ];

  const benefits = [
    {
      icon: <Calculator className="h-6 w-6" />,
      title: 'Transparent Pricing',
      description: 'No hidden fees or surprise charges. Pay only for what you use.'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Flexible Terms',
      description: 'Store your products for as long as needed with flexible payment options.'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Secure Storage',
      description: 'Your products are protected with advanced security and monitoring systems.'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Solar Powered',
      description: 'Sustainable storage powered by renewable energy with backup systems.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-600 to-navy-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Choose the plan that fits your needs. All plans include our core cold storage 
              services with no hidden fees or long-term commitments.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible pricing options designed to meet the needs of farmers and businesses of all sizes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-lg shadow-lg border-2 p-8 ${
                  plan.popular ? 'border-navy-600 transform scale-105' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-navy-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-navy-600">${plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.popular
                      ? 'bg-navy-600 hover:bg-navy-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enhance your storage experience with our optional services and add-ons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServicesList.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{service.service}</h3>
                  <span className="text-2xl font-bold text-navy-600">{service.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Our Pricing is Fair
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in transparent, fair pricing that provides value for money 
              while supporting sustainable agriculture in Somalia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-navy-600 mb-4 flex justify-center">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Calculate Your Storage Cost
            </h2>
            <p className="text-xl text-gray-600">
              Get an instant estimate of your storage costs with our simple calculator.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Weight (kg)
                </label>
                <input
                  type="number"
                  value={calculatorData.weight}
                  onChange={(e) => handleCalculatorChange('weight', parseInt(e.target.value) || 0)}
                  className="input-field"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Storage Days
                </label>
                <input
                  type="number"
                  value={calculatorData.days}
                  onChange={(e) => handleCalculatorChange('days', parseInt(e.target.value) || 0)}
                  className="input-field"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plan Type
                </label>
                <select 
                  value={calculatorData.planType}
                  onChange={(e) => handleCalculatorChange('planType', e.target.value)}
                  className="input-field"
                >
                  <option value="basic">Basic ($0.50/kg/day)</option>
                  <option value="professional">Professional ($0.40/kg/day)</option>
                  <option value="enterprise">Enterprise ($0.30/kg/day)</option>
                </select>
              </div>
            </div>

            {/* Additional Services */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Services (Optional)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={additionalServices.transportation}
                    onChange={() => handleAdditionalServiceChange('transportation')}
                    className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700">Transportation (+$10)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={additionalServices.packaging}
                    onChange={() => handleAdditionalServiceChange('packaging')}
                    className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700">Packaging (+$5)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={additionalServices.priority}
                    onChange={() => handleAdditionalServiceChange('priority')}
                    className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700">Priority (+$20)</span>
                </label>
              </div>
            </div>

            <div className="bg-navy-50 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Estimated Cost</h3>
              <div className="text-3xl font-bold text-navy-600 mb-2">${estimatedCost.toFixed(2)}</div>
              <p className="text-gray-600">Total cost for your storage period</p>
              <div className="mt-4 text-sm text-gray-600">
                <p>{calculatorData.weight} kg × {calculatorData.days} days × ${planPrices[calculatorData.planType]}/kg/day</p>
                {additionalServices.transportation && <p>+ Transportation: $10</p>}
                {additionalServices.packaging && <p>+ Packaging: $5</p>}
                {additionalServices.priority && <p>+ Priority: $20</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our pricing and services.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Do you offer discounts for long-term storage?
              </h3>
              <p className="text-gray-600">
                Yes, we offer a 20% discount for storage periods longer than 30 days. 
                Contact us for custom pricing for extended storage periods.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Are there any setup or registration fees?
              </h3>
              <p className="text-gray-600">
                No, there are no setup fees or registration costs. You only pay for the 
                storage services you use.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I change my plan later?
              </h3>
              <p className="text-gray-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes take 
                effect immediately and are prorated.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600">
                We accept cash, mobile money, bank transfers, and card payments. 
                Payment is due upon collection of your products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your storage needs and get a personalized quote 
            for our cold storage services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-navy-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Get a Quote
            </a>
            <a
              href="/register"
              className="border-2 border-white text-white hover:bg-white hover:text-navy-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Create Account
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
