import React,{useEffect,useState} from 'react';
import {Users,Award,Handshake} from 'lucide-react';
const API=import.meta.env.VITE_API_URL||'/api';
const founderDefaults={
 founderEyebrow:'FOUNDER',
 founderHeading:'Meet Our Founder',
 founderName:'A. Andrews Prabhu',
 founderDescription:'With a passion for design and a commitment to quality, A. Andrews Prabhu founded ZION Modern Interiors with a vision to transform spaces into beautiful, functional, and lasting experiences.',
 founderLeadershipTitle:'Visionary Leadership',
 founderLeadershipDescription:'Leading ZION with a clear vision to deliver innovative interior solutions that blend style with functionality.',
 founderQualityTitle:'Quality First',
 founderQualityDescription:'Committed to using premium materials and the highest standards in every project we deliver.',
 founderCommitmentTitle:'Customer Commitment',
 founderCommitmentDescription:'Building strong relationships and ensuring complete customer satisfaction is at the heart of what we do.',
 founderQuote:'Our goal is to make every space a reflection of your personality and a place where memories are made.',
 founderImage:'https://koeggbxvxtguuwantgxd.supabase.co/storage/v1/object/public/zion-media/ecf0e596-2e51-49c6-86a4-36c0163fb784/team-6f277e7b-5cc0-4c0c-84f9-8125d88be68f-zion-founder-portrait-4x5.webp'
};
export default function AboutPage(){
 const[content,setContent]=useState(founderDefaults);
 useEffect(()=>{fetch(API+'/site-content').then(r=>r.ok?r.json():{}).then(data=>setContent(v=>({...v,...data}))).catch(()=>{})},[]);
 const items=[
  {Icon:Users,title:content.founderLeadershipTitle,description:content.founderLeadershipDescription},
  {Icon:Award,title:content.founderQualityTitle,description:content.founderQualityDescription},
  {Icon:Handshake,title:content.founderCommitmentTitle,description:content.founderCommitmentDescription}
 ];
 return <main className="founder-about section">
  <div className="founder-about-photo"><img src={content.founderImage||founderDefaults.founderImage} alt={content.founderName||'A. Andrews Prabhu, Founder of ZION Modern Interiors'} loading="lazy"/></div>
  <div className="founder-about-copy">
   <div className="founder-about-eyebrow"><span>{content.founderEyebrow}</span><i/></div>
   <h1>{content.founderHeading}</h1>
   <h2>{content.founderName}</h2>
   <p className="founder-about-intro">{content.founderDescription}</p>
   <div className="founder-about-values">{items.map(({Icon,title,description})=><article key={title}><Icon aria-hidden="true"/><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
   <blockquote className="founder-about-quote"><p>“ {content.founderQuote} ”</p><cite>— {content.founderName}, Founder</cite></blockquote>
  </div>
 </main>
}
