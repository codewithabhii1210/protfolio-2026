import 'dotenv/config';import mongoose from 'mongoose';import User from '../models/User.js';import Project from '../models/Project.js';
await mongoose.connect(process.env.MONGO_URI);
if(!(await User.findOne({email:process.env.ADMIN_EMAIL.toLowerCase()})))await User.create({email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD});
// The three canonical cards, in the order the site should show them (newest createdAt first
// after the controller's -year -createdAt sort => insert the LAST card first).
const PROJECTS=[
 {title:'SehatSaarthi',slug:'sehatsaarthi',product:'SIH 2026 · Healthcare',tag:'Featured Project',year:2026,kind:'Full-Stack Healthcare',
  description:'A full-stack healthcare platform connecting citizens, ASHA health workers, doctors and district administration — teleconsultation, digital triage, referrals, immunisation tracking, lab orders and AI-assisted support.',
  highlights:['Role-based dashboards for patient, health worker, doctor and district admin.','RESTful services with Node.js, Express and MongoDB.','Real-time queue and referral updates over Socket.io.','Multilingual interface with i18next for rural reach.'],
  technologies:['React','Vite','Tailwind CSS','Node.js','Express.js','MongoDB','Socket.io','JWT','i18next'],
  githubUrl:'https://github.com/codewithabhii1210/SehatSaarthi',liveUrl:'https://sehatsaarthi-app.vercel.app',image:'/projects/sehatsaarthi.webp',featured:true},
 {title:'SevenHeaven',slug:'sevenheaven',product:'Seven Heaven Cosmetics',tag:'E-commerce',year:2026,kind:'Full-Stack Storefront',
  description:'A complete black-and-gold luxury redesign of sevenheaven.co.in — a production e-commerce platform for a cosmetics brand, rebuilt from the ground up with a new architecture and design system.',
  highlights:['Cart, wishlist, auth and language state managed with Context API.','Razorpay online payments plus cash-on-delivery checkout flow.','JWT authentication with an admin panel for products and orders.'],
  technologies:['React 19','Vite','React Router','Context API','Node.js','Express','MongoDB','Razorpay'],
  githubUrl:'https://github.com/codewithabhii1210/sevenheaven.',liveUrl:'https://sevenheaven-plum.vercel.app',image:'/projects/sevenheaven.webp',featured:false},
 {title:'NexHeal',slug:'neuralx',product:'NeuralX · HackWave 3.0',tag:'Featured Project',year:2026,kind:'AI · Developer Tools',
  description:'NexHeal is an intent-aware, self-healing end-to-end testing engine. Instead of brittle CSS selectors, tests are written as high-level user outcomes — when the UI changes, an AI reasoning engine finds the replacement element mid-flight and resumes the run.',
  highlights:['Live Chaos Mode mutates the UI mid-run and auto-heals selectors in milliseconds.','Intent Graph renders every test as a live node state machine with healing states.','Smart Triage separates harmless UI edits from genuine regressions.'],
  technologies:['React','Node.js','Playwright','MongoDB','Socket.io','AI Reasoning'],
  githubUrl:'https://github.com/codewithabhii1210/HackWave-neuralx',liveUrl:'https://hackwave-neuralx.vercel.app',image:'/projects/neuralx.webp',featured:true}];
for(const p of PROJECTS)await Project.updateOne({slug:{$in:[p.slug,p.title.toLowerCase()]}},{$set:p},{upsert:true});
console.log('Seeded admin + '+PROJECTS.length+' projects');await mongoose.disconnect();
