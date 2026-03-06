import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Heading from '../components/ui/Heading';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogPost = () => {
    const { slug } = useParams();
    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="section-container pt-40 pb-20 text-center">
                <Heading level={2}>Post Not Found</Heading>
                <Link to="/blog" className="text-arena-green mt-8 inline-block hover:underline">
                    Back to Blog List
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-arena-navy min-h-screen text-white pt-32 pb-20">
            <Helmet>
                <title>{`${post.title} | FunField Blog`}</title>
                <meta name="description" content={post.excerpt} />
                <meta name="keywords" content={post.title.toLowerCase().split(' ').join(', ')} />
                <meta property="og:title" content={post.title} />
                <meta property="og:description" content={post.excerpt} />
                <meta property="og:image" content={post.image} />
                <meta name="twitter:card" content="summary_large_image" />
            </Helmet>

            <article className="max-w-4xl mx-auto px-6">
                <Link
                    to="/blog"
                    className="flex items-center gap-2 text-arena-green mb-10 hover:translate-x-[-4px] transition-transform w-fit"
                >
                    <ArrowLeft size={18} /> Back to Blog
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex flex-wrap items-center gap-6 text-arena-grey-light text-sm mb-8">
                        <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                        <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
                        <span className="flex items-center gap-2"><Clock size={16} /> 5 min read</span>
                    </div>

                    <Heading level={1} className="mb-10 text-4xl md:text-5xl lg:text-6xl !leading-tight tracking-tight">
                        {post.title}
                    </Heading>

                    <div className="rounded-2xl overflow-hidden mb-12 shadow-2xl border border-white/10 aspect-video">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div
                        className="prose prose-invert prose-lg max-w-none text-arena-grey-light leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </motion.div>
            </article>
        </div>
    );
};

export default BlogPost;
