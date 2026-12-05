'use client';

import { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  NEWS_CATEGORIES,
  NEWS_POSTS,
  NewsCategory,
  NewsPost,
} from '@/lib/site-data';
import { BreadcrumbBanner } from '@/components/BreadcrumbBanner';

export function NewsClient() {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('All');
  const [query, setQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<NewsPost | null>(null);

  const filteredPosts = NEWS_POSTS.filter((post) => {
    const matchesCat =
      activeCategory === 'All' || post.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-white">
      <BreadcrumbBanner
        subtitle="Dispatches"
        title="News & Official Statements"
        breadcrumbLabel="News & Speeches"
        bgSlotId="news-banner-bg"
      />

      {/* Filter Bar */}
      <section className="border-b border-[#E8E9EE] bg-[#F7F7F7] py-8">
        <div className="mx-auto flex max-w-[1170px] flex-col justify-between gap-4 px-6 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter news by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-[4px] border border-[#E8E9EE] bg-white p-1"
          >
            {NEWS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-[3px] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#71B850] text-white'
                    : 'text-[#74757f] hover:text-[#29293A]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#74757f]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dispatches..."
              aria-label="Search dispatches"
              className="w-full rounded-[4px] border border-stone-300 bg-white py-2 pl-9 pr-3 text-sm text-[#29293A] placeholder:text-[#74757f] focus:border-[#71B850] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Dispatches List */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1170px] px-6">
          {filteredPosts.length === 0 ? (
            <div className="rounded-[4px] border border-[#E8E9EE] bg-[#F7F7F7] p-10 text-center">
              <p className="font-sans text-lg font-medium text-[#29293A]">
                No matching dispatches found
              </p>
              <p className="mt-1 text-sm text-[#74757f]">
                Try clearing your search keyword or switching category filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setQuery('');
                }}
                className="mt-4 rounded-[4px] bg-[#71B850] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ee3036]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E8E9EE] border-y border-[#E8E9EE]">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#74757f]">
                      <span className="font-semibold text-[#71B850]">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{post.date}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#74757f] tabular-nums">
                      {post.readTime}
                    </p>
                  </div>

                  <div className="space-y-2 lg:col-span-7">
                    <h2 className="font-sans text-2xl font-medium text-[#29293A]">
                      {post.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#74757f]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="lg:col-span-2 lg:text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#71B850] hover:text-[#ee3036] transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded bg-white p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E8E9EE] pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#74757f]">
                  <span className="font-semibold text-[#71B850]">
                    {selectedPost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <h2
                  id="news-modal-title"
                  className="mt-2 font-sans text-2xl font-medium text-[#29293A]"
                >
                  {selectedPost.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article reader"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E8E9EE] bg-[#F7F7F7] text-[#29293A] hover:bg-stone-200 shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#74757f]">
              {selectedPost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-[#E8E9EE] pt-5">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="rounded-[4px] bg-[#71B850] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ee3036]"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
