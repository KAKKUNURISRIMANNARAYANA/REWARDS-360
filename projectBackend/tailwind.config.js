/** @type {import('tailwindcss').Config} */
export default {
 content: ['./index.html', './**/*.{js,jsx,ts,tsx}'],
 theme: {
 extend: {
 colors: {
 brand: { 50:'#eef2ff', 100:'#e0e7ff', 600:'#4f46e5', 700:'#4338ca' },
 mint: { 500:'#10b981', 600:'#0ea5a4' },
 },
 boxShadow: {
 soft: '0 1px 2px rgba(16,24,40,0.04), 0 4px 12px rgba(16,24,40,0.08)',
 elevated: '0 8px 20px rgba(16,24,40,0.12)',
 },
 borderRadius: { xl: '0.9rem' },
 },
 },
 darkMode: false,
 plugins: [],
}
