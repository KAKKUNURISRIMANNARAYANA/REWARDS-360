import React from 'react'
const Pill = ({ children }) => (
 <div className="px-3 py-2 rounded-full bg-white/70 text-gray-800 text-sm inline-flex items-center gap-2 shadow-soft">{children}</div>
)
const Icon = ({ name, className }) => {
 const icons = {
 mail: (<svg className={className} viewBox="0 0 24 24" fill="none"><path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="2"/><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/></svg>),
 phone: (<svg className={className} viewBox="0 0 24 24" fill="none"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.05-.24 11.72 11.72 0 003.68.59 1 1 0 011 1v3.5a1 1 0 01-1 1A17.5 17.5 0 013 6a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.68 1 1 0 01-.24 1.05l-2.23 2.06z" stroke="currentColor" strokeWidth="2"/></svg>),
 instagram: (<svg className={className} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>),
 twitter: (<svg className={className} viewBox="0 0 24 24" fill="none"><path d="M22 5.98a7.7 7.7 0 01-2.19.6 3.8 3.8 0 001.67-2.1 7.6 7.6 0 01-2.41.93A3.8 3.8 0 0015.5 4a3.8 3.8 0 00-3.7 4.67 10.8 10.8 0 01-7.84-3.98 3.8 3.8 0 001.18 5.07 3.7 3.7 0 01-1.72-.48v.05a3.8 3.8 0 003.05 3.72 3.9 3.9 0 01-1 .14c-.25 0-.5-.02-.73-.07a3.8 3.8 0 003.55 2.64A7.7 7.7 0 013 19.55 10.8 10.8 0 009 21c7.02 0 10.86-5.81 10.86-10.85v-.5A7.6 7.6 0 0022 5.98z" stroke="currentColor" strokeWidth="1.5"/></svg>),
 facebook: (<svg className={className} viewBox="0 0 24 24" fill="none"><path d="M14 9h3V5h-3c-2.21 0-4 1.79-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9c0-.55.45-1 1-1z" fill="currentColor"/></svg>),
 }
 return icons[name] || null
}
export default function Footer(){
 return (
 <footer className="bg-gradient-to-r from-brand-50 to-white border-t border-gray-200 mt-12">
 <div className="container-responsive py-8 space-y-4 footer-center">
 <div className="flex flex-wrap items-center justify-center gap-3">
 <Pill><Icon name="mail" className="w-5 h-5"/> support@project360.example</Pill>
 <Pill><Icon name="phone" className="w-5 h-5"/> +91 90000 00000</Pill>
 </div>
 <div className="flex flex-wrap items-center justify-center gap-3">
 <Pill><Icon name="instagram" className="w-5 h-5"/> Instagram</Pill>
 <Pill><Icon name="twitter" className="w-5 h-5"/> Twitter</Pill>
 <Pill><Icon name="facebook" className="w-5 h-5"/> Facebook</Pill>
 </div>
 <div className="text-sm text-gray-500">© 2025 Project360 · Retail Loyalty Program</div>
 </div>
 </footer>
 )
}
