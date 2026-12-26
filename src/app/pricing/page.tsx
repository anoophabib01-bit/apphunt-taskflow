'use client'

import { motion } from 'framer-motion'
import { Check, Sparkles, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for personal use',
    cta: 'Get Started',
    href: '/signup',
    features: [
      'Up to 50 tasks/month',
      'Basic AI task breakdown',
      '1 project',
      'Web access',
      'Community support',
    ],
    popular: false,
    gradient: 'from-gray-500 to-gray-600',
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    description: 'Best for professionals',
    cta: 'Start Free Trial',
    href: '/signup',
    features: [
      'Unlimited tasks',
      'Advanced AI breakdown',
      'Voice & photo input',
      'Unlimited projects',
      'Priority support',
      'Export to PDF',
      'Team sharing (5 users)',
    ],
    popular: true,
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    name: 'Team',
    price: '$29',
    period: '/month',
    description: 'For growing teams',
    cta: 'Contact Sales',
    href: '/signup',
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'Admin dashboard',
      'API access',
      'SSO & advanced security',
      'Custom integrations',
      'Dedicated support',
    ],
    popular: false,
    gradient: 'from-violet-500 to-purple-600',
  },
]

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 dark:from-indigo-950/20 dark:via-gray-950 dark:to-indigo-950/40">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-hero text-white py-16 sm:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-violet-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-indigo-400 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">
              Simple, transparent <span className="text-indigo-200">pricing</span>
            </h1>
            <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
              Choose the plan that fits your needs. All plans include a 14-day free trial.
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center gap-3">
              <span className={`text-sm ${!annual ? 'text-white font-medium' : 'text-indigo-200'}`}>Monthly</span>
              <motion.button
                onClick={() => setAnnual(!annual)}
                className="relative w-14 h-7 bg-white/20 rounded-full backdrop-blur-sm transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md"
                  animate={{ x: annual ? 28 : 0 }}
                  transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
                />
              </motion.button>
              <span className={`text-sm ${annual ? 'text-white font-medium' : 'text-indigo-200'}`}>
                Annual <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-1">Save 20%</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Pricing cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          animate="show"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
              }}
              whileHover={{ y: -8 }}
              className={`relative rounded-3xl p-6 sm:p-8 ${
                plan.popular
                  ? 'glass-card ring-2 ring-indigo-500/30 shadow-xl shadow-indigo-500/10'
                  : 'bg-white dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/40'
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-indigo-500/30">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    {annual && plan.name !== 'Free' ? `$${parseInt(plan.price) * 0.8}` : plan.price}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href={plan.href}
                className={`block w-full py-3 px-6 rounded-full text-center font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently asked questions
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Everything you need to know about Taskflow AI pricing and plans.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { q: 'Can I switch plans later?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately and we prorate the difference.' },
              { q: 'What happens after the 14-day trial?', a: 'You can continue on the Free plan or upgrade to Pro. No credit card is required to start your trial.' },
              { q: 'Is there a discount for nonprofits or students?', a: 'Yes! We offer 50% off for verified nonprofits and students. Contact support@taskflow.ai to apply.' },
              { q: 'Can I cancel anytime?', a: 'Absolutely. Cancel with one click from your account settings. No penalties, no hoops.' },
              { q: 'Do you offer refunds?', a: 'Yes — 30-day money-back guarantee, no questions asked.' },
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.q}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
