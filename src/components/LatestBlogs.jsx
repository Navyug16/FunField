import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/blogPosts';
import Heading from './ui/Heading';
import { ArrowRight, Calendar, User } from 'lucide-react';

const LatestBlogs = () => {
    // Get the 3 most recent posts
    const recentPosts = [...blogPosts]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 3);

    return (
        <section className="bg-white py-16 border-t border-arena-navy/5 relative overflow-hidden">
            <div className="section-container relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-arena-navy">
                    <div>
                        <p className="text-arena-green font-bold uppercase tracking-[0.3em] text-xs mb-4">The Arena Feed</p>
                        <Heading level={2} className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                            Latest from <br />
                            <span className="text-arena-green">Funfield Insight</span>
                        </Heading>
                    </div>
                    <Link
                        to="/blog"
                        className="group flex items-center gap-3 bg-arena-navy/5 border border-arena-navy/10 px-6 py-3 rounded-full hover:bg-arena-green hover:border-arena-green transition-all duration-300"
                    >
                        <span className="text-sm font-bold uppercase tracking-widest text-arena-navy/70 group-hover:text-white">View All Insights</span>
                        <ArrowRight className="w-4 h-4 text-arena-green group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-arena-navy">
                    {recentPosts.map((post, idx) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white border border-arena-navy/5 rounded-3xl overflow-hidden group hover:border-arena-green/30 transition-all duration-500 shadow-xl shadow-arena-navy/5 flex flex-col"
                        >
                            <Link to={`/blog/${post.slug}`} className="block relative h-64 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </Link>

                            <div className="p-8">
                                <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-arena-navy/30 mb-6">
                                    <span className="flex items-center gap-2">
                                        <Calendar className="w-3 h-3 text-arena-green" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <User className="w-3 h-3 text-arena-green" />
                                        {post.author}
                                    </span>
                                </div>

                                <Heading level={4} className="mb-4 text-xl group-hover:text-arena-green transition-colors leading-tight line-clamp-2">
                                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                                </Heading>

                                <p className="text-arena-navy/60 text-sm mb-8 line-clamp-2 leading-relaxed">
                                    {post.excerpt}
                                </p>

                                <Link
                                    to={`/blog/${post.slug}`}
                                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-arena-orange hover:text-white transition-colors group/link"
                                >
                                    Read Analysis
                                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestBlogs;
