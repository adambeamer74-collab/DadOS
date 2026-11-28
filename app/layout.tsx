import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'DadOS | Not perfect, but present.',description:'Little moments. Better days. A dad’s operating system.',manifest:'/manifest.webmanifest',appleWebApp:{capable:true,title:'DadOS',statusBarStyle:'default'}};
export const viewport: Viewport = {themeColor:'#294a3e',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
