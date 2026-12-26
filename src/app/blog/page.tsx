'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight, Sparkles } from 'lucide-react'

const posts = [
  {
    title: 'How to break down any goal into actionable tasks with AI',
    excerpt: 'Learn the framework behind Taskflow AI\'s task breakdown engine and apply it to your own goals.',
    date: 'Dec 18, 2025',
    readTime: '6 min read',
    tag: 'Productivity',
  },
  {
    title: 'Voice-first task management: the future of getting things done',
    excerpt: 'Why speaking your goals is faster, clearer, and more effective than typing them into a traditional to-do app.',
    date: 'Dec 10, 2025',
    readTime: '4 min read',
    tag: 'Features',
  },
  {
    title: '5 productivity frameworks that pair perfectly with AI task agents',
    excerpt: 'From GTD to OKRs, here\'s how to combine proven methodologies with Taskflow AI for maximum output.',
    date: 'Nov 28, 2025',
    readTime: '7 min read',
    tag: 'Guides',
  },
  {
    title: 'Taskflow AI is now in public beta — here\'s what changed',
    excerpt: 'We rebuilt the core engine, added voice input, and improved accuracy by 40%. Here\'s everything new.',
    date: 'Nov 15, 2025',
    readTime: '3 min read',
    tag: 'Changelog',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 dark:from-indigo-950/20 dark:via-gray-950 dark:to-indigo-950/40">
      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700/50 rounded-full text-sm text-indigo-700 dark:text-indigo-300 mb-6">
              <Sparkles size={14} />
              Blog & Updates
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-[1.1]">
              The latest from <span className="gradient-text-animate">Taskflow AI</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Productivity tips, product updates, and stories from the team building the future of AI task management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
