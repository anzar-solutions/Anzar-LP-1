/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  ArrowRight, 
  Play,
  Calendar,
  AlertCircle,
  TrendingDown,
  Zap,
  Globe,
  HelpCircle,
  Quote,
  Star,
  Trophy,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Language = 'fr' | 'en';

const translations = {
  fr: {
    nav: {
      demo: "Réserver Démo",
    },
    hero: {
      badge: "Capture de Patients IA",
      title: "STOP AUX APPELS MANQUÉS ! RÉCEPTION DIGITALE 24/7.",
      subtitle: "Ne perdez plus jamais un patient potentiel parce que votre ligne est occupée.",
      cta: "DÉMO GRATUITE",
      hook: "VOIR COMMENT RÉCUPÉRER 5 PATIENTS/MOIS",
    },
    agitation: {
      title: "Le Scénario Classique du \"Patient Perdu\" à Marrakech",
      subtitle: "Votre secrétariat ne peut pas être partout. L'IA, si.",
      items: [
        {
          time: "10h30 - Le Rush",
          title: "La secrétaire est débordée",
          desc: "La secrétaire est en ligne. Le téléphone sonne. Pas de réponse. Le patient raccroche et appelle votre concurrent.",
        },
        {
          time: "21h15 - L'Impatience",
          title: "Cabinet fermé, patient perdu",
          desc: "Un patient WhatsApp pour un tarif. Votre cabinet est fermé. Il n'aura de réponse que demain. Il a déjà réservé ailleurs.",
        },
        {
          time: "No-Show Critique",
          title: "Le rendez-vous fantôme",
          desc: "Vous aviez un créneau de 1h bloqué. Le patient ne vient pas. Sans rappel efficace, vous avez perdu du temps et de l'argent.",
        }
      ]
    },
    solution: {
      title: "Voici \"Le Patient Capture System\"",
      items: [
        {
          title: "Réponse Instantanée",
          desc: "\"Désolé, nous sommes en ligne...\" (SMS de Call-Back automatique).",
        },
        {
          title: "Engagement 24/7",
          desc: "L'IA répond sur WhatsApp à 3h du matin pour qualifier et rassurer vos patients.",
        },
        {
          title: "Confirmation par WhatsApp",
          desc: "Rappels intelligents et personnalisés pour réduire l'absentéisme de 40%.",
        }
      ],
      benefitsTitle: "Bénéfices pour le Docteur",
      benefits: [
        { title: "Aucun appel manqué", desc: "Tout est géré ou renvoyé sur WhatsApp automatiquement." },
        { title: "Gain de temps massif", desc: "10h/semaine libérées pour votre équipe administrative." },
        { title: "Image de marque Prestige", desc: "Un accueil fluide, moderne et technologique." }
      ],
      testimonial: "\"Depuis l'installation, mon cabinet ne dort jamais. Nous capturons des patients même pendant le weekend.\"",
      testimonialAuthor: "Dr. Alami, Marrakech"
    },
    testimonials: {
      title: "Ils nous font confiance à Marrakech",
      subtitle: "Découvrez comment le Patient Capture System transforme le quotidien des praticiens.",
      items: [
        {
          name: "Dr. Youssef El Amrani",
          clinic: "Centre de Cardiologie Marrakech",
          quote: "Avant, on perdait au moins 3 à 4 nouveaux patients par soir. Depuis qu'on utilise le système, l'IA prend le relais dès 18h. On a récupéré 12 rendez-vous confirmés dès le premier mois.",
        },
        {
          name: "Dr. Amina Bensouda",
          clinic: "Cabinet de Pédiatrie Hivernage",
          quote: "Les parents adorent pouvoir poser des questions sur WhatsApp à n'importe quelle heure. L'IA qualifie l'urgence et nous transmet les dossiers. Un gain de sérénité incroyable pour mon équipe.",
        },
        {
          name: "Dr. Karim Mansouri",
          clinic: "Clinique de l'Atlas",
          quote: "Le ROI est indiscutable. On a réduit nos rendez-vous non honorés de 60% grâce aux rappels automatiques. C'est devenu l'outil central de notre accueil.",
        }
      ]
    },
    offer: {
      badge: "OFFRE IMBATTABLE",
      title: "LA GARANTIE EXTRÊME : 5 PATIENTS CONFIRMÉS AVANT TOUT PAIEMENT.",
      items: [
        {
          title: "Installation Express",
          desc: "Votre système est opérationnel et capture des patients en moins de 48 heures.",
        },
        {
          title: "Intégration Transparente",
          desc: "Nous configurons tout sur mesure. Votre équipe continue son travail habituel.",
        },
        {
          title: "Zéro Risque Financier",
          desc: "Vous ne payez absolument rien tant que nous n'avons pas généré 5 patients réels.",
        }
      ],
      guarantee: "\"Si nous ne vous apportons pas de résultats concrets, vous ne nous devez rien.\""
    },
    calculator: {
      title: "CALCULEZ VOTRE MANQUE À GAGNER",
      subtitle: "Combien d'argent perdez-vous chaque mois en ignorant vos appels manqués ?",
      labels: {
        calls: "Appels manqués / mois",
        value: "Valeur moyenne d'un patient (DH)",
        result: "Votre perte mensuelle estimée :"
      }
    },
    comparison: {
      title: "L'Ancienne Méthode vs. Le Patient Capture System",
      headers: ["Caractéristique", "Secrétariat Classique", "Patient Capture System"],
      rows: [
        ["Disponibilité", "8h - 18h (Lundi-Vendredi)", "24h/24, 7j/7, 365j/an"],
        ["Appels Simultanés", "1 à la fois", "Illimité"],
        ["Vitesse de Réponse", "Minutes / Heures", "Instantané (< 2 sec)"],
        ["Suivi WhatsApp", "Manuel / Oublié", "Automatique & Persistant"],
        ["Coût par Patient", "Élevé (Salaires + Charges)", "Zéro (Payez au résultat)"]
      ]
    },
    faq: {
      title: "Questions Fréquentes (Objections)",
      items: [
        {
          q: "Est-ce que cela va remplacer ma secrétaire ?",
          a: "Absolument pas. Cela lui donne des super-pouvoirs. Elle se concentre sur les patients en cabinet, l'IA gère le flux entrant invisible."
        },
        {
          q: "Est-ce difficile à installer ?",
          a: "Nous gérons tout. En 48h, votre système est prêt sans que vous n'ayez à toucher à une seule ligne de code."
        },
        {
          q: "Et si je n'aime pas le système ?",
          a: "Vous ne payez rien. Notre garantie est simple : 5 patients confirmés ou c'est gratuit."
        }
      ]
    },
    scarcity: {
      badge: "Attention : Places Limitées",
      title: "Offre Limitée : 2 Cabinets Seulement ce Mois-ci à Marrakech.",
      desc: "Pour garantir la performance de notre IA et calibrer les systèmes parfaitement, nous n'acceptons que deux nouveaux partenaires médicaux par mois dans la région."
    },
    form: {
      title: "Réservez votre Démonstration Gratuite (10 Min)",
      subtitle: "Découvrez votre manque à gagner estimé et voyez comment notre IA peut transformer votre accueil.",
      features: [
        "Audit de votre flux d'appels actuel",
        "Simulation de réponse IA en direct",
        "Plan d'implémentation sous 48h"
      ],
      labels: {
        name: "Nom Complet",
        clinic: "Nom de la Clinique / Cabinet",
        whatsapp: "Numéro WhatsApp (Professionnel)",
        location: "Ville / Quartier",
        cta: "DÉCOUVRIR MON MANQUE À GAGNER"
      },
      placeholders: {
        name: "Dr. Jean Dupont",
        clinic: "Clinique de l'Espoir",
        whatsapp: "+212 6...",
        location: "Marrakech, Guéliz"
      },
      success: "Merci ! Nous vous contacterons sous peu pour votre démo."
    },
    footer: {
      tagline: "Spécialiste en Automatisation pour le Secteur Médical au Maroc.",
      privacy: "Politique de Confidentialité",
      legal: "Mentions Légales",
      rights: "Tous droits réservés."
    }
  },
  en: {
    nav: {
      demo: "Book Demo",
    },
    hero: {
      badge: "AI Patient Capture",
      title: "STOP MISSED CALLS ! 24/7 DIGITAL RECEPTION.",
      subtitle: "Never lose a potential patient again because your line is busy.",
      cta: "FREE DEMO",
      hook: "SEE HOW TO RECLAIM 5 PATIENTS/MONTH",
    },
    agitation: {
      title: "The Classic \"Lost Patient\" Scenario in Marrakech",
      subtitle: "Your secretariat can’t be everywhere. AI can.",
      items: [
        {
          time: "10:30 AM - The Rush",
          title: "The secretary is overwhelmed",
          desc: "The secretary is on the line. The phone rings. No answer. The patient hangs up and calls your competitor.",
        },
        {
          time: "9:15 PM - Impatience",
          title: "Clinic closed, patient lost",
          desc: "A patient WhatsApps for a price. Your clinic is closed. They won't get an answer until tomorrow. They've already booked elsewhere.",
        },
        {
          time: "Critical No-Show",
          title: "The ghost appointment",
          desc: "You had a 1-hour slot blocked. The patient doesn't show up. Without effective reminders, you've lost time and money.",
        }
      ]
    },
    solution: {
      title: "Introducing \"The Patient Capture System\"",
      items: [
        {
          title: "Instant Response",
          desc: "\"Sorry, we are on the line...\" (Automatic Call-Back SMS).",
        },
        {
          title: "24/7 Engagement",
          desc: "AI responds on WhatsApp at 3 AM to qualify and reassure your patients.",
        },
        {
          title: "WhatsApp Confirmation",
          desc: "Smart and personalized reminders to reduce absenteeism by 40%.",
        }
      ],
      benefitsTitle: "Doctor Benefits",
      benefits: [
        { title: "No missed calls", desc: "Everything is managed or forwarded to WhatsApp automatically." },
        { title: "Massive time savings", desc: "10 hours/week freed up for your administrative team." },
        { title: "Prestige Brand Image", desc: "A fluid, modern, and technological reception." }
      ],
      testimonial: "\"Since installation, my clinic never sleeps. We capture patients even during the weekend.\"",
      testimonialAuthor: "Dr. Alami, Marrakech"
    },
    testimonials: {
      title: "They trust us in Marrakech",
      subtitle: "Discover how the Patient Capture System transforms the daily life of practitioners.",
      items: [
        {
          name: "Dr. Youssef El Amrani",
          clinic: "Marrakech Cardiology Center",
          quote: "We used to lose at least 3 to 4 new patients every evening. Since using the system, the AI takes over from 6 PM. We recovered 12 confirmed appointments in the first month alone.",
        },
        {
          name: "Dr. Amina Bensouda",
          clinic: "Hivernage Pediatric Practice",
          quote: "Parents love being able to ask questions on WhatsApp at any time. The AI qualifies the urgency and forwards the files to us. An incredible peace of mind for my team.",
        },
        {
          name: "Dr. Karim Mansouri",
          clinic: "Atlas Dental Clinic",
          quote: "The ROI is indisputable. We reduced our no-shows by 60% thanks to automatic reminders. It has become the central tool of our reception.",
        }
      ]
    },
    offer: {
      badge: "UNBEATABLE OFFER",
      title: "THE EXTREME GUARANTEE: 5 CONFIRMED PATIENTS BEFORE ANY PAYMENT.",
      items: [
        {
          title: "Express Installation",
          desc: "Your system is operational and capturing patients in less than 48 hours.",
        },
        {
          title: "Seamless Integration",
          desc: "We configure everything to measure. Your team continues its usual work.",
        },
        {
          title: "Zero Financial Risk",
          desc: "You pay absolutely nothing until we have generated 5 real patients.",
        }
      ],
      guarantee: "\"If we don't bring you concrete results, you owe us nothing.\""
    },
    calculator: {
      title: "CALCULATE YOUR REVENUE LOSS",
      subtitle: "How much money are you losing every month by ignoring missed calls?",
      labels: {
        calls: "Missed calls / month",
        value: "Average patient value (DH)",
        result: "Your estimated monthly loss:"
      }
    },
    comparison: {
      title: "The Old Way vs. The Patient Capture System",
      headers: ["Feature", "Classic Secretariat", "Patient Capture System"],
      rows: [
        ["Availability", "8 AM - 6 PM (Mon-Fri)", "24/7, 365 days/year"],
        ["Simultaneous Calls", "1 at a time", "Unlimited"],
        ["Response Speed", "Minutes / Hours", "Instant (< 2 sec)"],
        ["WhatsApp Follow-up", "Manual / Forgotten", "Automatic & Persistent"],
        ["Cost per Patient", "High (Salaries + Overhead)", "Zero (Pay for results)"]
      ]
    },
    faq: {
      title: "Frequently Asked Questions (Objections)",
      items: [
        {
          q: "Will this replace my secretary?",
          a: "Absolutely not. It gives her superpowers. She focuses on in-clinic patients, the AI handles the invisible incoming flow."
        },
        {
          q: "Is it hard to install?",
          a: "We handle everything. In 48 hours, your system is ready without you touching a single line of code."
        },
        {
          q: "What if I don't like the system?",
          a: "You pay nothing. Our guarantee is simple: 5 confirmed patients or it's free."
        }
      ]
    },
    scarcity: {
      badge: "Attention: Limited Spots",
      title: "Limited Offer: Only 2 Clinics This Month in Marrakech.",
      desc: "To guarantee the performance of our AI and calibrate systems perfectly, we only accept two new medical partners per month in the region."
    },
    form: {
      title: "Book your Free Demonstration (10 Mins)",
      subtitle: "Discover your estimated revenue loss and see how our AI can transform your reception.",
      features: [
        "Audit of your current call flow",
        "Live AI response simulation",
        "Implementation plan within 48h"
      ],
      labels: {
        name: "Full Name",
        clinic: "Clinic / Practice Name",
        whatsapp: "WhatsApp Number (Professional)",
        location: "City / District",
        cta: "DISCOVER MY REVENUE LOSS"
      },
      placeholders: {
        name: "Dr. John Doe",
        clinic: "Hope Clinic",
        whatsapp: "+212 6...",
        location: "Marrakech, Gueliz"
      },
      success: "Thank you! We will contact you shortly for your demo."
    },
    footer: {
      tagline: "Specialist in Automation for the Medical Sector in Morocco.",
      privacy: "Privacy Policy",
      legal: "Legal Notice",
      rights: "All rights reserved."
    }
  }
};

import { generateBackground } from './services/imageService';

const LandingPage = () => {
  const [lang, setLang] = useState<Language>('fr');
  const [isDark, setIsDark] = useState(true);
  const [bgImage, setBgImage] = useState<string | null>(null);

  useEffect(() => {
    const loadBg = async () => {
      try {
        const img = await generateBackground();
        setBgImage(img);
      } catch (error) {
        console.error("Failed to generate background:", error);
      }
    };
    loadBg();
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    clinicName: '',
    whatsapp: '',
    location: ''
  });

  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert(t.form.success);
  };

  const toggleLang = () => {
    setLang(prev => prev === 'fr' ? 'en' : 'fr');
  };

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Sub-components moved inside for easier state access
  const RevenueCalculator = () => {
    const [calls, setCalls] = useState(50);
    const [value, setValue] = useState(500);
    const loss = calls * value * 0.25;

    return (
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto bg-white/40 dark:bg-slate-900/40 rounded-[3rem] border border-slate-200/50 dark:border-slate-700/50 p-12 md:p-20 shadow-2xl backdrop-blur-md">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-8">
                  <TrendingDown size={14} className="text-orange-600" />
                  <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
                    {lang === 'fr' ? 'CALCULATEUR DE PERTE' : 'LOSS CALCULATOR'}
                  </span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-slate-900 dark:text-slate-100 mb-10">
                  {t.calculator.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-xl font-light leading-relaxed mb-12">
                  {t.calculator.subtitle}
                </p>
                
                <div className="space-y-12">
                  <div>
                    <div className="flex justify-between items-end mb-6">
                      <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                        {t.calculator.labels.calls}
                      </label>
                      <span className="text-4xl font-black tracking-tighter text-slate-900 dark:text-slate-100">{calls}</span>
                    </div>
                    <input 
                      type="range" min="5" max="200" step="5"
                      value={calls} onChange={(e) => setCalls(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-orange-600"
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-end mb-6">
                      <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                        {t.calculator.labels.value}
                      </label>
                      <span className="text-4xl font-black tracking-tighter text-slate-900 dark:text-slate-100">
                        {value.toLocaleString()} <span className="text-sm text-slate-400 ml-1">DH</span>
                      </span>
                    </div>
                    <input 
                      type="range" min="100" max="5000" step="100"
                      value={value} onChange={(e) => setValue(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-orange-600"
                    />
                  </div>
                </div>
              </div>

              <div className="relative lg:pl-12">
                <div className="relative">
                  <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em] mb-4 block">
                    {t.calculator.labels.result}
                  </span>
                  <motion.div 
                    key={loss}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-7xl md:text-9xl font-black text-slate-900 dark:text-slate-100 tracking-tighter leading-none"
                  >
                    <span className="text-orange-600">-{loss.toLocaleString()}</span>
                    <span className="text-2xl md:text-4xl ml-4 text-slate-400 dark:text-slate-500 font-light">DH</span>
                  </motion.div>
                  
                  <div className="mt-12 flex items-start gap-4 p-6 bg-white/40 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 max-w-md shadow-sm">
                    <AlertCircle className="text-orange-600 shrink-0 mt-0.5" size={18} />
                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed font-light">
                      {lang === 'fr' 
                        ? "Cette estimation est basée sur un taux de conversion conservateur de 25% des appels manqués. Le manque à gagner réel peut être nettement supérieur."
                        : "This estimation is based on a conservative 25% conversion rate of missed calls. The actual revenue loss may be significantly higher."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const ComparisonTable = () => (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 mb-6 shadow-sm">
            <CheckCircle2 size={14} className="text-orange-600" />
            <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">
              {t.comparison.headers[0]}
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-slate-900 dark:text-slate-100">
            {t.comparison.title}
          </h2>
        </div>
        
        <div className="max-w-5xl mx-auto bg-white/40 dark:bg-slate-900/40 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-200/50 dark:border-slate-700/50">
                  <th className="py-8 px-8 text-left font-black uppercase tracking-[0.2em] text-[10px] text-slate-400 dark:text-slate-500">
                    {t.comparison.headers[0]}
                  </th>
                  <th className="py-8 px-8 text-left font-black uppercase tracking-[0.2em] text-[10px] text-slate-400 dark:text-slate-500">
                    {t.comparison.headers[1]}
                  </th>
                  <th className="py-8 px-8 text-left font-black uppercase tracking-[0.2em] text-[10px] text-orange-600 bg-orange-600/5 dark:bg-orange-600/10">
                    {t.comparison.headers[2]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {t.comparison.rows.map((row: string[], i: number) => (
                  <tr key={i} className="group hover:bg-white/40 dark:hover:bg-slate-800/40 transition-colors duration-300">
                    <td className="py-8 px-8 font-black text-slate-900 dark:text-slate-100 tracking-tight uppercase text-sm">{row[0]}</td>
                    <td className="py-8 px-8 text-slate-500 dark:text-slate-400 font-light text-sm">{row[1]}</td>
                    <td className="py-8 px-8 font-black text-slate-900 dark:text-slate-100 bg-orange-600/5 dark:bg-orange-600/10 text-sm tracking-tight uppercase">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-orange-600/20 flex items-center justify-center">
                          <CheckCircle2 size={12} className="text-orange-600" />
                        </div>
                        {row[2]}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );

  const FAQ = () => (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 mb-6 shadow-sm">
            <HelpCircle size={14} className="text-orange-600" />
            <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">
              {lang === 'fr' ? 'QUESTIONS FRÉQUENTES' : 'FREQUENTLY ASKED QUESTIONS'}
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-slate-900 dark:text-slate-100">
            {t.faq.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {t.faq.items.map((item: any, i: number) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2rem] border border-slate-200/50 dark:border-slate-700/50 bg-white/40 dark:bg-slate-900/40 hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all duration-500 group shadow-sm backdrop-blur-sm"
            >
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-orange-600 transition-all duration-500 shrink-0 shadow-sm">
                  <HelpCircle size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-lg font-black mb-3 tracking-tight uppercase text-slate-900 dark:text-slate-100 group-hover:text-orange-600 transition-colors">
                    {item.q}
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed text-sm">
                    {item.a}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div 
        className="min-h-screen bg-medical-pattern font-sans text-slate-900 dark:text-slate-100 selection:bg-orange-600/30 selection:text-slate-900 dark:selection:text-slate-100 relative transition-colors duration-500"
        style={bgImage ? { 
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        } : {}}
      >
        {/* Floating Controls */}
        <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 items-end">
          <div className="hidden md:flex items-center gap-2 p-1.5 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm mb-2">
            {[
              { id: 'agitation', label: lang === 'fr' ? 'Problème' : 'Problem' },
              { id: 'solution', label: 'Solution' },
              { id: 'calculator', label: 'ROI' },
              { id: 'testimonials', label: 'Avis' },
              { id: 'offer', label: 'Offre' },
              { id: 'faq', label: 'FAQ' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:text-orange-600 hover:bg-white/50 dark:hover:bg-slate-700/50 transition-all"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-4 py-2 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full text-slate-900 dark:text-slate-100 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all shadow-sm"
            >
              <Globe size={12} className="text-orange-600" />
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>

            <button 
              onClick={toggleTheme}
              className="flex items-center justify-center w-10 h-10 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full text-slate-900 dark:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all shadow-sm"
            >
              {isDark ? <Sun size={16} className="text-orange-400" /> : <Moon size={16} className="text-slate-600" />}
            </button>
          </div>
        </div>

      {/* Section 1: Hero */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Hero Background Glow */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-medical-teal/10 dark:bg-orange-600/5 blur-[120px] rounded-full opacity-30" />
          <div className="absolute inset-0 bg-white/60 dark:bg-slate-950/80 backdrop-blur-2xl" />
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2070" 
            alt="Clinic" 
            className="w-full h-full object-cover opacity-20 dark:opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Floating Visual Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <motion.div 
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 10, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[25%] left-[10%] md:left-[15%] p-8 bg-white/20 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/30 dark:border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] hidden md:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-orange-600/20 rounded-full blur-xl animate-pulse" />
              <PhoneCall size={48} className="text-orange-600 relative z-10" strokeWidth={1.5} />
            </div>
          </motion.div>

          <motion.div 
            animate={{ 
              y: [0, 30, 0],
              rotate: [0, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[25%] right-[10%] md:right-[15%] p-8 bg-white/20 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/30 dark:border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] hidden md:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
              <MessageSquare size={48} className="text-emerald-500 relative z-10" strokeWidth={1.5} />
            </div>
          </motion.div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            key={lang}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center max-w-5xl mx-auto"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 backdrop-blur-md mb-12 group cursor-pointer hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all shadow-sm">
              <div className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
              <span className="text-[10px] font-black text-slate-600 dark:text-slate-400 uppercase tracking-[0.2em]">
                {lang === 'fr' ? 'NOUVEAU : WORKFLOWS IA 2.0' : 'NEW: AI WORKFLOWS 2.0'}
              </span>
              <ArrowRight size={12} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </div>

            <h1 className="text-5xl md:text-8xl font-black leading-[1.1] mb-10 tracking-tighter uppercase text-slate-900 dark:text-slate-100">
              {t.hero.title.split('!')[0].trim()}! <br />
              <span className="text-orange-600 inline-block mt-2">{t.hero.title.split('!')[1].trim()}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-16 max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
              {t.hero.subtitle}
            </p>
 
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 w-full sm:w-auto">
              <button 
                onClick={() => scrollToSection('lead-form')}
                className="group relative px-12 py-6 bg-orange-600 hover:bg-orange-500 text-white rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-orange-600/30 flex items-center gap-4 uppercase tracking-widest w-full sm:w-auto justify-center"
              >
                {t.hero.cta}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                className="group px-12 py-6 bg-white/40 dark:bg-slate-800/40 hover:bg-white/60 dark:hover:bg-slate-800/60 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-2xl font-black text-lg transition-all flex items-center gap-4 uppercase tracking-widest w-full sm:w-auto justify-center shadow-sm"
              >
                <Play size={20} className="fill-slate-900 dark:fill-slate-100" />
                {lang === 'fr' ? 'VOIR DÉMO' : 'WATCH DEMO'}
              </button>
            </div>

            {/* Social Proof / Avatars */}
            <div className="flex flex-col items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-tr from-orange-600 to-blue-500 rounded-full blur-[1px] opacity-30" />
                    <img 
                      src={`https://picsum.photos/seed/doc${i + 20}/100/100`} 
                      alt="Doctor" 
                      className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-800 relative object-cover shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em]">
                {lang === 'fr' 
                  ? 'REJOIGNEZ +500 CABINETS MÉDICAUX AU MAROC' 
                  : 'JOIN +500 MEDICAL CLINICS IN MOROCCO'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Agitation */}
      <section id="agitation" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-6">
              <AlertCircle size={14} className="text-orange-600" />
              <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
                {lang === 'fr' ? 'ANALYSE DES PERTES' : 'LOSS ANALYSIS'}
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-slate-900 dark:text-slate-100 mb-6">
              {t.agitation.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
              {t.agitation.subtitle}
            </p>
          </div>
 
          <div className="grid md:grid-cols-3 gap-8">
            {t.agitation.items.map((item, idx) => (
              <motion.div 
                key={`${lang}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 flex flex-col bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-700/50 rounded-[2.5rem] group hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all duration-500 shadow-sm backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-12">
                  <div className="font-mono text-[10px] font-black text-slate-400 dark:text-slate-500 tracking-widest uppercase">
                    {item.time}
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 group-hover:text-orange-600 group-hover:border-orange-600/20 transition-all duration-500 shadow-sm">
                    {idx === 0 ? <PhoneCall size={20} strokeWidth={2} /> : 
                     idx === 1 ? <MessageSquare size={20} strokeWidth={2} /> : 
                     <Clock size={20} strokeWidth={2} />}
                  </div>
                </div>
                
                <h3 className="text-2xl font-black mb-4 tracking-tighter uppercase text-slate-900 dark:text-slate-100">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light text-sm mb-12">
                  {item.desc}
                </p>
                
                <div className="mt-auto">
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Impact</span>
                    <span className={`text-[10px] font-black ${idx === 0 ? 'text-red-500' : idx === 1 ? 'text-orange-600' : 'text-slate-500 dark:text-slate-400'}`}>
                      {idx === 0 ? 'CRITIQUE' : idx === 1 ? 'ÉLEVÉ' : 'MODÉRÉ'}
                    </span>
                  </div>
                  <div className="h-1 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: idx === 0 ? "100%" : idx === 1 ? "75%" : "40%" }}
                      transition={{ duration: 1.5, delay: 0.5 + idx * 0.2, ease: "circOut" }}
                      className={`h-full ${idx === 0 ? 'bg-red-500' : idx === 1 ? 'bg-orange-600' : 'bg-slate-400'}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Solution */}
      <section id="solution" className="py-32 overflow-hidden relative border-y border-slate-200/50 dark:border-slate-700/50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-6">
                <Zap size={14} className="text-orange-600" />
                <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
                  {lang === 'fr' ? 'NOTRE SOLUTION' : 'OUR SOLUTION'}
                </span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-12 text-slate-900 dark:text-slate-100">
                {t.solution.title}
              </h2>
              
              <div className="space-y-10">
                {t.solution.items.map((item, idx) => (
                  <motion.div 
                    key={`${lang}-${idx}`}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 group"
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-white/40 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-sm">
                      {idx === 0 ? <Zap size={24} strokeWidth={1.5} /> : idx === 1 ? <MessageSquare size={24} strokeWidth={1.5} /> : <Calendar size={24} strokeWidth={1.5} />}
                    </div>
                    <div>
                      <h4 className="text-xl font-black mb-2 tracking-tight uppercase text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 font-light leading-relaxed max-w-md text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="bg-white/40 dark:bg-slate-900/40 rounded-[2.5rem] p-10 md:p-12 border border-slate-200/50 dark:border-slate-700/50 shadow-2xl relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,_rgba(129,230,217,0.1)_0%,transparent_50%)] pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em] mb-10 block">
                    {t.solution.benefitsTitle}
                  </div>

                  <div className="space-y-8 mb-16">
                    {t.solution.benefits.map((benefit, idx) => (
                      <div key={`${lang}-${idx}`} className="flex items-start gap-4">
                        <div className="mt-1 w-5 h-5 rounded-full bg-orange-600/20 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={12} className="text-orange-600" />
                        </div>
                        <div>
                          <span className="font-black block text-lg tracking-tight uppercase text-slate-900 dark:text-slate-100 mb-1">{benefit.title}</span>
                          <span className="text-slate-500 dark:text-slate-400 font-light text-sm leading-relaxed">{benefit.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-8 bg-white/40 dark:bg-slate-800/40 rounded-2xl border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm shadow-sm">
                    <p className="text-base italic text-slate-700 dark:text-slate-300 font-light leading-relaxed mb-6">
                      "{t.solution.testimonial}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-white font-black text-[10px]">
                        {t.solution.testimonialAuthor.charAt(4)}
                      </div>
                      <span className="font-black text-slate-900 dark:text-slate-100 uppercase tracking-widest text-[10px]">{t.solution.testimonialAuthor}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Revenue Calculator */}
      <div id="calculator">
        <RevenueCalculator />
      </div>

      {/* NEW: Comparison Table */}
      <div id="comparison">
        <ComparisonTable />
      </div>

      {/* Section: Testimonials */}
      <section id="testimonials" className="py-32 overflow-hidden relative border-y border-slate-200/50 dark:border-slate-700/50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-6">
              <MessageSquare size={14} className="text-orange-600" />
              <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
                {lang === 'fr' ? 'RETOURS D\'EXPÉRIENCE' : 'CLIENT TESTIMONIALS'}
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8 text-slate-900 dark:text-slate-100">
              {t.testimonials.title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-light max-w-2xl mx-auto">
              {t.testimonials.subtitle}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {t.testimonials.items.map((testimonial, idx) => (
              <motion.div 
                key={`${lang}-${idx}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="p-10 bg-white/40 dark:bg-slate-900/40 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-700/50 flex flex-col group hover:bg-white/60 dark:hover:bg-slate-900/60 transition-all duration-500 shadow-sm backdrop-blur-sm"
              >
                <div className="flex items-center gap-4 mb-10">
                  <img 
                    src={`https://picsum.photos/seed/doctor${idx + 10}/200/200`} 
                    alt={testimonial.name} 
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-100 dark:border-slate-800 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight text-base leading-none mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-[10px] text-orange-600 font-black uppercase tracking-[0.2em]">
                      {testimonial.clinic}
                    </p>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-400 font-light leading-relaxed italic text-base mb-10 flex-grow">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-orange-600 text-orange-600" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Grand Slam Offer */}
      <section id="offer" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto bg-white/40 dark:bg-slate-900/40 rounded-[3rem] border border-slate-200/50 dark:border-slate-700/50 overflow-hidden shadow-2xl backdrop-blur-md">
            <div className="grid md:grid-cols-2">
              <div className="p-12 md:p-16 border-b md:border-b-0 md:border-r border-slate-200/50 dark:border-slate-700/50">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-8">
                  <Trophy size={14} className="text-orange-600" />
                  <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
                    {lang === 'fr' ? 'OFFRE LIMITÉE' : 'LIMITED OFFER'}
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9] mb-8 text-slate-900 dark:text-slate-100">
                  {t.offer.title.split(':')[0]}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-lg font-light leading-relaxed mb-12">
                  {t.offer.guarantee}
                </p>
                
                <div className="space-y-6">
                  {t.offer.items.map((item, idx) => (
                    <div key={`${lang}-${idx}`} className="flex items-start gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-orange-600/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={14} className="text-orange-600" />
                      </div>
                      <div>
                        <span className="text-slate-900 dark:text-slate-100 font-black uppercase tracking-tight text-sm block mb-1">{item.title}</span>
                        <span className="text-slate-500 dark:text-slate-400 text-xs font-light leading-relaxed">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-12 md:p-16 bg-white/40 dark:bg-slate-800/40 flex flex-col justify-center text-center">
                <div className="mb-10">
                  <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] block mb-4">
                    {lang === 'fr' ? 'VALEUR TOTALE' : 'TOTAL VALUE'}
                  </span>
                  <div className="text-4xl font-black text-slate-300 dark:text-slate-600 line-through tracking-tighter mb-2">
                    24.997 DH
                  </div>
                  <div className="text-7xl md:text-8xl font-black text-slate-900 dark:text-slate-100 tracking-tighter mb-4">
                    0 DH
                  </div>
                  <p className="text-orange-600 font-black uppercase tracking-widest text-xs">
                    {lang === 'fr' ? 'PAIEMENT À LA PERFORMANCE' : 'PAY ON PERFORMANCE'}
                  </p>
                </div>

                <button 
                  onClick={() => scrollToSection('lead-form')}
                  className="w-full py-6 bg-orange-600 hover:bg-orange-500 text-white font-black uppercase tracking-[0.2em] rounded-2xl transition-all duration-300 shadow-xl shadow-orange-600/20 active:scale-95"
                >
                  {lang === 'fr' ? 'RÉSERVER MON AUDIT' : 'BOOK MY AUDIT'}
                </button>
                <p className="mt-6 text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest">
                  {lang === 'fr' ? 'PLACES LIMITÉES CE MOIS-CI' : 'LIMITED SLOTS THIS MONTH'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: FAQ Section */}
      <div id="faq">
        <FAQ />
      </div>

      {/* Section 5: Scarcity */}
      <section id="scarcity" className="py-24 relative overflow-hidden border-y border-slate-200/50 dark:border-slate-700/50">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-8">
            <AlertCircle size={14} className="text-orange-600" />
            <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
              {t.scarcity.badge}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.9] mb-8 text-slate-900 dark:text-slate-100">
            {t.scarcity.title}
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg font-light leading-relaxed">
            {t.scarcity.desc}
          </p>
        </div>
      </section>

      {/* Section 6: Lead Form */}
      <section id="lead-form" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/20 mb-8">
                  <Calendar size={14} className="text-orange-600" />
                  <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">
                    {lang === 'fr' ? 'RÉSERVATION DE SESSION' : 'SESSION BOOKING'}
                  </span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-slate-900 dark:text-slate-100 mb-10">
                  {t.form.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-xl font-light leading-relaxed mb-12 max-w-md">
                  {t.form.subtitle}
                </p>
                
                <div className="space-y-6">
                  {t.form.features.map((feature, idx) => (
                    <div key={`${lang}-${idx}`} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full bg-orange-600/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={14} className="text-orange-600" />
                      </div>
                      <span className="text-slate-900 dark:text-slate-100 font-black uppercase tracking-tight text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="p-10 md:p-12 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] border border-slate-200/50 dark:border-slate-700/50 shadow-2xl">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">{t.form.labels.name}</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-5 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 outline-none focus:border-orange-600 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600 font-light text-sm shadow-sm"
                          placeholder={t.form.placeholders.name}
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">{t.form.labels.clinic}</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-5 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 outline-none focus:border-orange-600 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600 font-light text-sm shadow-sm"
                          placeholder={t.form.placeholders.clinic}
                          value={formData.clinicName}
                          onChange={(e) => setFormData({...formData, clinicName: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">{t.form.labels.whatsapp}</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-5 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 outline-none focus:border-orange-600 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600 font-light text-sm shadow-sm"
                        placeholder={t.form.placeholders.whatsapp}
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">{t.form.labels.location}</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-5 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 outline-none focus:border-orange-600 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600 font-light text-sm shadow-sm"
                        placeholder={t.form.placeholders.location}
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full py-5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-black text-lg transition-all shadow-xl shadow-orange-600/20 uppercase tracking-tight active:scale-95"
                    >
                      {t.form.labels.cta}
                    </button>

                    <p className="text-center text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest">
                      🔒 {lang === 'fr' ? 'VOS DONNÉES SONT SÉCURISÉES' : 'YOUR DATA IS SECURE'}
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Footer */}
      <footer className="py-20 border-t border-slate-200/50 dark:border-slate-700/50 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-center md:text-left">
              <div className="text-2xl font-black tracking-tighter text-slate-900 dark:text-slate-100 mb-3">
                PATIENT<span className="text-orange-600">CAPTURE</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs max-w-xs font-light leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-3 text-xs text-slate-500 dark:text-slate-400">
              <p className="font-mono tracking-tighter">info@anzarsolutions.ma | +212 706611506</p>
              <div className="flex gap-6 mt-1 font-black uppercase text-[10px] tracking-widest">
                <a href="#" className="hover:text-orange-600 transition-colors">{t.footer.privacy}</a>
                <a href="#" className="hover:text-orange-600 transition-colors">{t.footer.legal}</a>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-slate-200/50 dark:border-slate-700/50 text-center text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} Patient Capture. {t.footer.rights}
          </div>
        </div>
      </footer>
    </div>
  </div>
  );
};

export default LandingPage;
