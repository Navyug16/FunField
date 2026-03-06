import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Heading from '../components/ui/Heading';
import Card from '../components/ui/Card';
import { blogPosts } from '../data/blogPosts';

const Blog = () => {
    return (
        <div className="section-container pt-32">
            <Helmet>
                <title>FunField | Blog - Tips & Insights for Sports Areas</title>
                <meta name="description" content="Read our latest blog posts about sports arena design, pickleball growth, and synthetic turf maintenance." />
                <meta name="keywords" content="sports arena blog, pickleball court design, synthetic turf maintenance, box cricket construction" />
            </Helmet>

            <div className="text-center mb-16">
                <Heading level={1} className="mb-4">Our Blog</Heading>
                <p className="text-xl text-arena-grey-light max-w-2xl mx-auto">
                    Stay updated with the latest trends, tips, and insights in the world of sports infrastructure.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                {blogPosts.map((post) => (
                    <Link key={post.id} to={`/blog/${post.slug}`}>
                        <Card className="group h-full overflow-hidden p-0">
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-arena-green text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {post.date}
                                </div>
                            </div>
                            <div className="p-8">
                                <Heading level={4} className="mb-3 group-hover:text-arena-orange transition-colors min-h-[3.5rem] line-clamp-2">
                                    {post.title}
                                </Heading>
                                <p className="text-arena-grey/70 leading-relaxed mb-6 line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                                    <span className="text-arena-green font-bold group-hover:text-arena-orange transition-colors flex items-center gap-2">
                                        Read More <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                                    </span>
                                    <span className="text-xs text-arena-grey-light italic">By {post.author}</span>
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Blog;
