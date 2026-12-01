import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './global.css';
export const metadata:Metadata={icons:{icon:'/brand/logo.webp'},title:'Jandran Petroleum — Website Design Concepts',description:'Compare six proposals for the Jandran Petroleum Services corporate website in Pakistan.',robots:{index:false,follow:false},openGraph:{type:'website',title:'Jandran Petroleum — Website Design Concepts',description:'A management review of six website directions.'}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en-GB" dir="ltr"><body>{children}</body></html>}
