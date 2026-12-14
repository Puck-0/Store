"use client";
import {X} from "./extra";import {MotionConfig} from "motion/react";import {createContext,useContext,useEffect,useState,ReactNode} from "react";
export type L="en"|"fr"|"ar";
export const D:Record<L,Record<string,string>>={
en:{home:"Home",projects:"Projects",services:"Services",about:"About",testimonials:"Testimonials",contact:"Contact",start:"Start a project",explore:"Explore projects",
h1:"Digital products, shaped with precision.",hp:"An independent studio designing and building websites, applications and AI-powered tools.",
ih:"Quiet interfaces. Careful engineering.",ip:"One person, one standard. Every project is designed and built by the same hands, from first sketch to final deploy.",
fh:"Selected work",demo:"Demo content",sh:"What I build",ct:"Let’s talk about your project",
s1:"Web design & development",s2:"Web applications",s3:"Mobile apps",s4:"UI/UX design",s5:"Custom software",s6:"AI integration & automation",s7:"Maintenance & support",
d1:"Fast, considered websites built around your content.",d2:"Interactive products with solid architecture.",d3:"Apps for phones, designed for touch.",d4:"Interfaces shaped through iteration.",d5:"Tools built around the way you work.",d6:"Practical AI wired into your workflow.",d7:"Updates, fixes and monitoring after launch.",
tn:"Sample text to preview the layout. Not a real review.",abp:"I’m AbdElSalame Selimane, an independent designer and developer based in Algeria. I design and build websites, web and mobile applications, and practical AI tools for individuals and small businesses. Every project goes through my own hands, from the first sketch to the final launch, with care for the details people feel but rarely notice.",
name:"Name",email:"Email",msg:"Project description",send:"Preview send",need:"This field is required.",prev:"Preview only: this form does not send messages yet."},
fr:{home:"Accueil",projects:"Projets",services:"Services",about:"À propos",testimonials:"Témoignages",contact:"Contact",start:"Démarrer un projet",explore:"Voir les projets",
h1:"Des produits numériques, façonnés avec précision.",hp:"Un studio indépendant qui conçoit et réalise sites web, applications et outils dotés d’IA.",
ih:"Des interfaces discrètes. Une ingénierie soignée.",ip:"Une personne, une exigence. Chaque projet est conçu et réalisé par les mêmes mains, du premier croquis à la mise en ligne.",
fh:"Sélection",demo:"Contenu de démonstration",sh:"Ce que je construis",ct:"Parlons de votre projet",
s1:"Design et développement web",s2:"Applications web",s3:"Applications mobiles",s4:"Design UI/UX",s5:"Logiciels sur mesure",s6:"Intégration d’IA et automatisation",s7:"Maintenance et support",
d1:"Des sites rapides, pensés autour de votre contenu.",d2:"Des produits interactifs à l’architecture solide.",d3:"Des apps mobiles pensées pour le toucher.",d4:"Des interfaces affinées par itérations.",d5:"Des outils adaptés à votre façon de travailler.",d6:"Une IA concrète dans votre flux de travail.",d7:"Mises à jour, corrections et suivi après lancement.",
tn:"Texte d’exemple pour visualiser la mise en page. Ce n’est pas un vrai avis.",abp:"Je suis AbdElSalame Selimane, designer et développeur indépendant basé en Algérie. Je conçois et réalise des sites web, des applications web et mobiles, ainsi que des outils d’IA concrets pour les particuliers et les petites entreprises. Chaque projet passe entre mes propres mains, de la première esquisse à la mise en ligne, avec le souci des détails que l’on ressent sans les remarquer.",
name:"Nom",email:"E-mail",msg:"Description du projet",send:"Aperçu d’envoi",need:"Ce champ est obligatoire.",prev:"Aperçu seulement : ce formulaire n’envoie pas encore de message."},
ar:{home:"الرئيسية",projects:"المشاريع",services:"الخدمات",about:"من أنا",testimonials:"الآراء",contact:"تواصل",start:"ابدأ مشروعًا",explore:"استكشف المشاريع",
h1:"منتجات رقمية مصاغة بدقة.",hp:"استوديو مستقل يصمّم ويبني المواقع والتطبيقات وأدوات الذكاء الاصطناعي.",
ih:"واجهات هادئة. هندسة متقنة.",ip:"شخص واحد ومعيار واحد. كل مشروع يُصمَّم ويُبنى بالأيدي نفسها، من أول رسم إلى النشر.",
fh:"أعمال مختارة",demo:"محتوى تجريبي",sh:"ما أبنيه",ct:"لنتحدث عن مشروعك",
s1:"تصميم وتطوير المواقع",s2:"تطبيقات الويب",s3:"تطبيقات الجوال",s4:"تصميم الواجهات",s5:"حلول برمجية مخصصة",s6:"دمج الذكاء الاصطناعي والأتمتة",s7:"الصيانة والدعم",
d1:"مواقع سريعة مبنية حول محتواك.",d2:"منتجات تفاعلية ببنية متينة.",d3:"تطبيقات للهواتف مصممة للمس.",d4:"واجهات تتطور عبر التجريب.",d5:"أدوات تناسب طريقة عملك.",d6:"ذكاء اصطناعي عملي في سير عملك.",d7:"تحديثات وإصلاحات ومتابعة بعد الإطلاق.",
tn:"نص تجريبي لمعاينة التصميم. ليس رأيًا حقيقيًا.",abp:"أنا عبد السلام سليمان، مصمم ومطوّر مستقل من الجزائر. أصمّم وأبني المواقع وتطبيقات الويب والجوال وأدوات ذكاء اصطناعي عملية للأفراد والمشاريع الصغيرة. يمرّ كل مشروع بين يديّ من أول رسم حتى الإطلاق، مع عناية بالتفاصيل التي يشعر بها الناس دون أن يلحظوها.",
name:"الاسم",email:"البريد الإلكتروني",msg:"وصف المشروع",send:"معاينة الإرسال",need:"هذا الحقل مطلوب.",prev:"معاينة فقط: هذا النموذج لا يرسل رسائل بعد."}};
export const tr=(l:L,k:string)=>X[l][k]??D[l][k]??X.en[k]??D.en[k];
const C=createContext<{l:L;set:(l:L)=>void}>({l:"en",set:()=>{}});
export const useL=()=>useContext(C);
export function Providers({children}:{children:ReactNode}){const[l,setL]=useState<L>("en");
useEffect(()=>{try{const v=localStorage.getItem("lang");if(v==="en"||v==="fr"||v==="ar")setL(v)}catch{}},[]);
const set=(v:L)=>{setL(v);try{localStorage.setItem("lang",v)}catch{}};
useEffect(()=>{const h=document.documentElement;h.lang=l;h.dir="ltr";document.body.classList.toggle("ar",l==="ar")},[l]);
return <C.Provider value={{l,set}}><MotionConfig reducedMotion="user">{children}</MotionConfig></C.Provider>}
// Arabic is isolated and set RTL at text level only; the page layout is never mirrored.
export function T({k,className}:{k:string;className?:string}){const{l}=useL();const ar=l==="ar";
return <span className={(className?className+" ":"")+(ar?"ar-t":"")||undefined} dir={ar?"rtl":undefined} style={ar?{unicodeBidi:"isolate"}:undefined}>{tr(l,k)}</span>}
export const useTx=()=>{const{l}=useL();return (k:string)=>tr(l,k)};

Object.assign(X.en,{phone:"Phone (optional)",sendlive:"Send message",sending:"Sending…",sent:"Thank you. Your message was sent.",failed:"The message could not be sent. Please try again.",privacy:"Privacy",privnote:"Your details are used only to reply to your request.",skip:"Skip to content",
pv1:"This site has a contact form. What you type in it (name, email, phone and project details) is used only to reply to you.",pv2:"Messages are delivered by email through the Web3Forms service.",pv3:"Your language choice is saved in your browser. This site adds no advertising or tracking cookies.",pv4:"To ask for your message to be deleted, use the contact details on the contact page."});
Object.assign(X.fr,{phone:"Téléphone (facultatif)",sendlive:"Envoyer le message",sending:"Envoi…",sent:"Merci. Votre message a été envoyé.",failed:"Le message n’a pas pu être envoyé. Veuillez réessayer.",privacy:"Confidentialité",privnote:"Vos informations servent uniquement à répondre à votre demande.",skip:"Aller au contenu",
pv1:"Ce site propose un formulaire de contact. Ce que vous y saisissez (nom, e-mail, téléphone et détails du projet) sert uniquement à vous répondre.",pv2:"Les messages sont transmis par e-mail via le service Web3Forms.",pv3:"Votre choix de langue est enregistré dans votre navigateur. Ce site n’ajoute aucun cookie publicitaire ou de suivi.",pv4:"Pour demander la suppression de votre message, utilisez les coordonnées de la page contact."});
Object.assign(X.ar,{phone:"الهاتف (اختياري)",sendlive:"إرسال الرسالة",sending:"جارٍ الإرسال…",sent:"شكرًا لك. تم إرسال رسالتك.",failed:"تعذّر إرسال الرسالة. حاول مرة أخرى.",privacy:"الخصوصية",privnote:"تُستخدم بياناتك للرد على طلبك فقط.",skip:"انتقل إلى المحتوى",
pv1:"يحتوي هذا الموقع على نموذج تواصل. ما تكتبه فيه (الاسم والبريد والهاتف وتفاصيل المشروع) يُستخدم للرد عليك فقط.",pv2:"تصل الرسائل بالبريد الإلكتروني عبر خدمة Web3Forms.",pv3:"يُحفظ اختيارك للغة في متصفحك. لا يضيف هذا الموقع ملفات تعريف ارتباط للإعلانات أو التتبع.",pv4:"لطلب حذف رسالتك، استخدم وسائل التواصل في صفحة التواصل."});
