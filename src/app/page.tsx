'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Star, Zap, Shield, BarChart3 } from 'lucide-react'
import Link from 'next/link'

const FloatingShape = ({ delay, size, top, left, duration }: any) => (
  <motion.div
    className="absolute rounded-full opacity-[0.08] dark:opacity-[0.05]"
    style={{
      width: size,
      height: size,
      top,
      left,
      background: 'linear-gradient(135deg, #4F46E5, #7C3AED, #A78BFA)',
      filter: 'blur(80px)',
    }}
    animate={{
      y: [0, -20, 0],
      x: [0, 10, -8, 0],
      scale: [1, 1.05, 0.98, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  />
)

const features = [
  {
    icon: Zap,
    title: 'AI-Powered Breakdown',
    description: 'Turn vague goals into 8-12 prioritized tasks automatically using GPT-4o.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data is encrypted with Supabase. We never share or sell your information.',
  },
  {
    icon: BarChart3,
    title: 'Progress Tracking',
    description: 'Visual dashboards show completion rates, streaks, and priority breakdowns.',
  },
]

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-50/50 dark:from-indigo-950 dark:via-gray-950 dark:to-indigo-950 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <FloatingShape delay={0} size={300} top="5%" left="-5%" duration={10} />
        <FloatingShape delay={1.5} size={200} top="55%" left="65%" duration={12} />
        <FloatingShape delay={3} size={180} top="25%" left="45%" duration={9} />
        <FloatingShape delay={0.5} size={250} top="70%" left="15%" duration={11} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700/50 rounded-full text-sm text-indigo-700 dark:text-indigo-300 mb-6 sm:mb-8"
            >
              <Star size={14} className="text-amber-500 fill-amber-500" />
              AI Agents Category • Voice-First Task Agent
            </motion.div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-[1.1] tracking-tight">
              Your AI agent that
              <br />
              <span className="gradient-text-animate">breaks down goals</span>
              <br />
              <span className="text-gray-500 dark:text-gray-400 text-2xl sm:text-3xl md:text-4xl">into actionable steps</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
              Type, speak, or snap a photo of your whiteboard.
              Taskflow AI turns vague intentions into actionable task lists
              with priorities and deadlines.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/dashboard">
                <motion.div
                  className="btn-primary flex items-center justify-center gap-2 text-base w-full sm:w-auto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Try Taskflow AI
                  <ArrowRight size={18} />
                </motion.div>
              </Link>
              <Link href="/pricing">
                <motion.div
                  className="btn-secondary flex items-center justify-center gap-2 text-base w-full sm:w-auto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  View Pricing
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              How it works
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Three simple steps to supercharge your productivity with AI.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-3 gap-6 sm:gap-8"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 mb-4 sm:mb-6">
                  <feature.icon size={24} className="text-indigo-600 dark:text-indigo-400 sm:hidden" />
                  <feature.icon size={28} className="text-indigo-600 dark:text-indigo-400 hidden sm:block" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-8">
              Trusted by teams at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-50 dark:opacity-70">
              {['Stripe', 'Shopify', 'Notion', 'Linear', 'Vercel', 'Figma'].map((brand) => (
                <span key={brand} className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                quote: 'Taskflow AI completely transformed how our team manages sprints. We ship 2x faster now.',
                author: 'Alex Rivera',
                role: 'Engineering Lead, TechCorp',
              },
              {
                quote: 'I used to spend hours organizing my to-do list. Now I just speak my goals and watch the magic happen.',
                author: 'Jordan Kim',
                role: 'Product Designer, Freelance',
              },
              {
                quote: 'The AI breakdown is scary accurate. It understands context and prioritizes like a real project manager.',
                author: 'Sam Patel',
                role: 'Founder, StartupXYZ',
              },
            ].map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{t.author}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              2,847+ <span className="text-indigo-600 dark:text-indigo-400">users</span>
            </p>
            <p className="text-gray-500 dark:text-gray-400">Join the community breaking down goals with AI</p>
          </div>
        </div>
      </section>

      {/* Demo section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-indigo-50 via-white to-violet-50/50 dark:from-indigo-950/50 dark:via-gray-950 dark:to-indigo-950/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              See it in action
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Watch how Taskflow AI transforms your ideas into organized tasks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-900 dark:bg-gray-900 rounded-2xl sm:rounded-3xl p-5 sm:p-10 text-white shadow-2xl"
          >
            <div className="bg-gray-800 rounded-xl sm:rounded-2xl p-5 sm:p-8 max-w-lg mx-auto">
              <div className="text-xs sm:text-sm text-indigo-300 mb-2">You say:</div>
              <div className="text-white mb-4 sm:mb-6 text-base sm:text-lg font-medium">
                "Plan a trip to Japan in April"
              </div>
              <div className="text-xs sm:text-sm text-indigo-300 mb-3">Taskflow AI returns:</div>
              <div className="space-y-2 sm:space-y-2.5">
                {[
                  'Research visa requirements for Japan',
                  'Book flights (ANA, JAL, Delta)',
                  'Book accommodation in Tokyo',
                  'Create packing list',
                  'Learn basic Japanese phrases',
                ].map((task, i) => (
                  <motion.div
                    key={task}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <span className="w-4 h-4 border-2 border-gray-600 rounded flex-shrink-0" />
                    <span className="text-xs sm:text-sm">{task}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl sm:rounded-3xl p-8 sm:p-12"
          >
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to get things done?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 sm:mb-8 max-w-xl mx-auto">
              Join thousands of professionals who use Taskflow AI to stay organized and productive.
            </p>
            <Link href="/signup">
              <motion.div
                className="btn-primary inline-flex items-center gap-2 text-base w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started for Free
                <ArrowRight size={18} />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
