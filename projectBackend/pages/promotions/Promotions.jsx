
// src/pages/promotions/Promotions.jsx
import React from 'react'
import { NavLink } from 'react-router-dom'

const categories = [
  { key:'Electronics', color:'from-indigo-500 to-blue-600', image:'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1200&auto=format&fit=crop', blurb:'Gadgets, accessories & more' },
  { key:'Travel',      color:'from-sky-500 to-cyan-600',    image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop', blurb:'Flights, hotels, cabs' },
  { key:'Cooking',     color:'from-emerald-500 to-mint-600',image:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop', blurb:'Cookware & kitchen tools' },
  { key:'Fashion',     color:'from-fuchsia-500 to-pink-600',image:'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop', blurb:'Apparel, shoes, accessories' },
  { key:'Grocery',     color:'from-lime-500 to-green-600',  image:'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop', blurb:'Daily essentials & pantry' },
  { key:'Books',       color:'from-orange-500 to-amber-600',image:'https://images.unsplash.com/photo-1519681393784-7f0b6d3f89f2?q=80&w=1200&auto=format&fit=crop', blurb:'Fiction, non-fiction, study' },
  { key:'Sports',      color:'from-red-500 to-rose-600',    image:'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop', blurb:'Gear, apparel & fitness' },
  { key:'Cabs',        color:'from-teal-500 to-emerald-600',image:'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1200&auto=format&fit=crop', blurb:'City & intercity rides' },
]

export default function Promotions(){
  return (
    <div className="container-responsive space-y-6">

      {/* Hero */}
      <section className="card overflow-hidden">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop"
            alt="Promotions"
            className="/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 py-6 text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-3 py-1 text-sm">
                <span>🎯</span><span>Promotions & Personalized Offers</span>
              </div>
              <h1 className="mt-3 text-3xl sm:text-4xl font-semibold">Grow engagement with targeted rewards</h1>
              <p className="mt-2 text-indigo-100 max-w-2xl">
                Create campaigns, segment audiences, set tier-based discounts, and track performance—
                all from one place.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <NavLink to="/promotions/campaign-builder" className="btn-primary btn-lg">Create Campaign</NavLink>
                <NavLink to="/promotions/audience" className="btn-outline btn-lg">Audience</NavLink>
                <NavLink to="/promotions/tiers" className="btn-outline btn-lg">Tiers</NavLink>
                <NavLink to="/promotions/discount-matrix" className="btn-outline btn-lg">Discount Matrix</NavLink>
                <NavLink to="/promotions/offer-preview" className="btn-outline btn-lg">Offer Preview</NavLink>
                <NavLink to="/promotions/performance" className="btn-outline btn-lg">Performance</NavLink>
                <NavLink to="/promotions/analytics" className="btn-outline btn-lg">Analytics</NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="grid sm:grid-cols-3 gap-4">
        <div className="card card-padding">
          <p className="text-sm text-gray-700 font-medium">Ready-to-Launch Actions</p>
          <p className="text-3xl font-bold text-indigo-700 mt-1">7</p>
          <p className="text-xs text-gray-500 mt-1">Builder · Audience · Tiers · Matrix · Preview · Performance · Analytics</p>
        </div>
        <div className="card card-padding">
          <p className="text-sm text-gray-700 font-medium">Popular Categories</p>
          <p className="text-3xl font-bold text-emerald-700 mt-1">8</p>
          <p className="text-xs text-gray-500 mt-1">Electronics · Travel · Cooking · Fashion · Grocery · Books · Sports · Cabs</p>
        </div>
        <div className="card card-padding">
          <p className="text-sm text-gray-700 font-medium">Create & Add to Offers</p>
          <p className="text-3xl font-bold text-amber-600 mt-1">1‑Click</p>
          <p className="text-xs text-gray-500 mt-1">Launch campaign → appears in Offers page</p>
        </div>
      </section>

      {/* Category highlights */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Highlight Categories</h2>
          <NavLink to="/offers" className="btn-outline btn-lg">View All Offers</NavLink>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categories.map((c) => (
            <div key={c.key} className="card overflow-hidden group">
              <div className="relative">
                <img src={c.image} alt={c.key} className="card-image h-40 sm:h-44" />
                <div className={`absolute inset-0 bg-gradient-to-t ${c.color} opacity-80`} />
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <div className="inline-flex items-center gap-2 bg-white/85 rounded-full px-3 py-1 text-xs text-gray-800 shadow-soft">
                    <span>🏷️</span><span>{c.key}</span>
                  </div>
                  <p className="mt-2 text-white/90 text-sm">{c.blurb}</p>
                </div>
              </div>
              <div className="card-padding flex items-center justify-between">
                <NavLink
                  to="/promotions/campaign-builder"
                  className="btn-primary btn-lg"
                  title={`Create ${c.key} offer`}
                >
                  Create Offer
                </NavLink>
                <NavLink
                  to="/promotions/offer-preview"
                  className="btn-outline btn-lg"
                  title={`Preview ${c.key} discounts`}
                >
                  Preview
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tool cards */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Tools & Workflows</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="card card-padding">
            <h3 className="text-lg font-semibold">Targeted Campaigns</h3>
            <p className="text-sm text-gray-600">Design promos and attach audience rules.</p>
            <div className="mt-4 flex gap-2">
              <NavLink to="/promotions/campaign-builder" className="btn-primary btn-lg">Builder</NavLink>
              <NavLink to="/promotions/audience" className="btn-outline btn-lg">Audience</NavLink>
              <NavLink to="/promotions/review" className="btn-outline btn-lg">Review</NavLink>
            </div>
          </div>

          <div className="card card-padding">
            <h3 className="text-lg font-semibold">Tier Discounts</h3>
            <p className="text-sm text-gray-600">Silver, Gold, Platinum matrices & previews.</p>
            <div className="mt-4 flex gap-2">
              <NavLink to="/promotions/tiers" className="btn-primary btn-lg">Manage Tiers</NavLink>
              <NavLink to="/promotions/discount-matrix" className="btn-outline btn-lg">Matrix</NavLink>
              <NavLink to="/promotions/offer-preview" className="btn-outline btn-lg">Preview</NavLink>
            </div>
          </div>

          <div className="card card-padding">
            <h3 className="text-lg font-semibold">Performance</h3>
            <p className="text-sm text-gray-600">Dashboards, analytics & campaign details.</p>
            <div className="mt-4 flex gap-2">
              <NavLink to="/promotions/performance" className="btn-primary btn-lg">Dashboard</NavLink>
              <NavLink to="/promotions/analytics" className="btn-outline btn-lg">Analytics</NavLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
``
