import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

// --- INITIAL INVENTORY DATA (CLINICAL GRADE - FULL 50 CATALOG) ---
const INITIAL_PRODUCTS = [
  // --- CARDIOVASCULAR ---
  { 
    product_id: 1, brand_name: 'Aspirin 75mg', category: 'Cardiovascular', rating: 4.9, selling_price: 200.00, image_url: '/aspirin.jpg', requires_prescription: true, 
    description: "Acetylsalicylic acid acts as an antiplatelet agent by irreversibly inhibiting the COX-1 enzyme. Prevents thromboxane A2 formation, reducing the risk of myocardial infarction.", 
    dosage: "Prophylactic dose: 75mg once daily post-prandial. Do not crush or chew enteric-coated formulations.", 
    side_effects: "Common: Dyspepsia, mild gastrointestinal irritation. Severe: Peptic ulceration, gastrointestinal hemorrhage." 
  },
  { 
    product_id: 2, brand_name: 'Atorvastatin 20mg', category: 'Cardiovascular', rating: 4.8, selling_price: 1500.00, image_url: '/atorvastatin.jpg', requires_prescription: true, 
    description: "A selective, competitive inhibitor of HMG-CoA reductase. Used to reduce elevated total cholesterol, LDL-C, apo B, and triglycerides.", 
    dosage: "Initial clinical dose: 10mg to 20mg once daily. May be administered at any time of day, with or without food.", 
    side_effects: "Common: Nasopharyngitis, arthralgia. Severe: Myopathy, rhabdomyolysis, elevated hepatic transaminases." 
  },
  { 
    product_id: 3, brand_name: 'Amlodipine 5mg', category: 'Cardiovascular', rating: 4.7, selling_price: 600.00, image_url: '/amlodipine.jpg', requires_prescription: true, 
    description: "A long-acting dihydropyridine calcium channel blocker (CCB). Inhibits calcium ion influx into vascular smooth muscle, resulting in peripheral arterial vasodilation.", 
    dosage: "Standard adult dose: 5mg once daily, up to a maximum of 10mg daily based on clinical response.", 
    side_effects: "Common: Peripheral edema, palpitations, dizziness. Severe: Severe hypotension, worsening angina." 
  },
  { 
    product_id: 4, brand_name: 'Losartan 50mg', category: 'Cardiovascular', rating: 4.6, selling_price: 850.00, image_url: '/losartan.jpg', requires_prescription: true, 
    description: "An angiotensin II receptor blocker (ARB). Competitively blocks the binding of angiotensin II to the AT1 receptor, leading to vasodilation.", 
    dosage: "Starting dose: 50mg once daily. May be increased to 100mg once daily depending on blood pressure response.", 
    side_effects: "Common: Dizziness, fatigue. Severe: Hyperkalemia, renal impairment, angioedema." 
  },
  { 
    product_id: 5, brand_name: 'Metoprolol 50mg', category: 'Cardiovascular', rating: 4.7, selling_price: 1100.00, image_url: '/metoprolol.jpg', requires_prescription: true, 
    description: "A cardioselective beta-1-adrenergic receptor inhibitor. Decreases cardiac output, heart rate, and blood pressure.", 
    dosage: "Take 50mg once or twice daily, preferably with or immediately following meals.", 
    side_effects: "Common: Bradycardia, fatigue, cold extremities. Severe: Bronchospasm in asthmatic patients, heart block." 
  },

  // --- EYECARE ---
  { 
    product_id: 6, brand_name: 'Visine Classic', category: 'Eyecare', rating: 4.4, selling_price: 450.00, image_url: '/visine.jpg', requires_prescription: false, 
    description: "Contains Tetrahydrozoline hydrochloride, a sympathomimetic agent that constricts the superficial conjunctival blood vessels.", 
    dosage: "Instill 1 to 2 drops in the affected eye(s) up to 4 times daily. Do not use for more than 72 hours.", 
    side_effects: "Common: Transient stinging, blurred vision. Severe: Rebound hyperemia with prolonged use." 
  },
  { 
    product_id: 7, brand_name: 'Systane Ultra Drops', category: 'Eyecare', rating: 4.9, selling_price: 1800.00, image_url: '/systane.jpg', requires_prescription: false, 
    description: "A polymer-based artificial tear formulation providing extended lubrication and ocular surface protection.", 
    dosage: "Instill 1-2 drops into the affected eye(s) as needed throughout the day for dry eye relief.", 
    side_effects: "Common: Brief blurred vision immediately after instillation. Severe: Hypersensitivity reactions (very rare)." 
  },
  { 
    product_id: 8, brand_name: 'Gentamicin Eye Drops', category: 'Eyecare', rating: 4.5, selling_price: 250.00, image_url: '/gentamicin.jpg', requires_prescription: true, 
    description: "A broad-spectrum aminoglycoside antibiotic ophthalmic solution inhibiting bacterial protein synthesis.", 
    dosage: "Instill 1 to 2 drops into the conjunctival sac every 4 hours for 5-7 days.", 
    side_effects: "Common: Ocular burning, conjunctival erythema. Severe: Corneal ulcers, fungal overgrowth." 
  },
  { 
    product_id: 9, brand_name: 'Optrex Eye Wash', category: 'Eyecare', rating: 4.6, selling_price: 950.00, image_url: '/optrex.jpg', requires_prescription: false, 
    description: "A sterile, isotonic saline wash balanced to the natural pH of human tear fluid to cleanse the eye of irritants.", 
    dosage: "Fill the provided eye bath one-third full and rinse the eye as needed.", 
    side_effects: "Common: None expected. Safe for frequent use." 
  },
  { 
    product_id: 10, brand_name: 'Latanoprost Drops', category: 'Eyecare', rating: 4.8, selling_price: 2200.00, image_url: '/latanoprost.jpg', requires_prescription: true, 
    description: "A prostaglandin F2-alpha analogue that reduces intraocular pressure by increasing the outflow of aqueous humor.", 
    dosage: "Instill 1 drop in the affected eye(s) once daily in the evening.", 
    side_effects: "Common: Gradual change in eye color (increased brown pigmentation), eyelash growth. Severe: Macular edema." 
  },

  // --- GASTROINTESTINAL ---
  { 
    product_id: 11, brand_name: 'Omeprazole 20mg', category: 'Gastrointestinal', rating: 4.7, selling_price: 550.00, image_url: '/omeprazole.jpg', requires_prescription: false, 
    description: "A proton pump inhibitor (PPI) that suppresses gastric acid secretion by specific inhibition of the H+/K+-ATPase enzyme.", 
    dosage: "Take 20mg once daily, 30 to 60 minutes before the first meal of the day. Swallow whole.", 
    side_effects: "Common: Headache, abdominal pain, diarrhea. Severe: C. difficile-associated diarrhea, hypomagnesemia." 
  },
  { 
    product_id: 13, brand_name: 'Gaviscon Advance', category: 'Gastrointestinal', rating: 4.9, selling_price: 1200.00, image_url: '/gaviscon.jpg', requires_prescription: false, 
    description: "Sodium alginate and potassium bicarbonate formulation that forms a viscous gel raft over stomach contents.", 
    dosage: "Take 5-10ml orally after meals and at bedtime. Shake well before use.", 
    side_effects: "Common: Very well tolerated. Mild bloating in rare cases." 
  },
  { 
    product_id: 14, brand_name: 'Loperamide (Imodium)', category: 'Gastrointestinal', rating: 4.5, selling_price: 150.00, image_url: '/loperamide.jpg', requires_prescription: false, 
    description: "A synthetic opioid-receptor agonist that decreases gut motility and prolongs intestinal transit time.", 
    dosage: "Initial dose of 4mg (2 caps), then 2mg (1 cap) after each subsequent loose stool. Max 16mg/day.", 
    side_effects: "Common: Constipation, abdominal cramping, dizziness. Severe: Toxic megacolon, QT prolongation at high doses." 
  },
  { 
    product_id: 15, brand_name: 'Dulcolax Tablets', category: 'Gastrointestinal', rating: 4.4, selling_price: 300.00, image_url: '/dulcolax.jpg', requires_prescription: false, 
    description: "Bisacodyl acts as a stimulant laxative by directly acting on the colonic mucosa to produce peristalsis.", 
    dosage: "Adults: Take 1 to 3 tablets (5-15mg) as a single daily dose before bedtime for morning relief.", 
    side_effects: "Common: Abdominal cramps, diarrhea, nausea. Severe: Electrolyte imbalance with chronic overuse." 
  },

  // --- PAIN RELIEF ---
  { 
    product_id: 16, brand_name: 'Panadol Advance', category: 'Pain Relief', rating: 4.9, selling_price: 120.00, image_url: '/panadol.jpg', requires_prescription: false, 
    description: "Paracetamol (Acetaminophen) utilizing an Optizorb delivery system for rapid disintegration and CNS analgesic action.", 
    dosage: "Adults: 500mg to 1000mg every 4 to 6 hours as needed. Absolute maximum daily dose is 4000mg.", 
    side_effects: "Common: Extremely well-tolerated. Severe: Hepatotoxicity in cases of overdose or chronic alcohol use." 
  },
  { 
    product_id: 17, brand_name: 'Mara Moja', category: 'Pain Relief', rating: 4.5, selling_price: 30.00, image_url: '/maramoja.jpg', requires_prescription: false, 
    description: "A synergistic combination of paracetamol, aspirin, and caffeine for enhanced analgesic efficacy against severe headaches.", 
    dosage: "Take 1-2 tablets with a full glass of water after meals to minimize gastric distress.", 
    side_effects: "Common: Insomnia (due to caffeine), mild dyspepsia. Severe: Gastric irritation due to aspirin content." 
  },
  { 
    product_id: 18, brand_name: 'Deep Heat Spray', category: 'Pain Relief', rating: 4.6, selling_price: 850.00, image_url: '/deepheat.jpg', requires_prescription: false, 
    description: "A topical counter-irritant containing methyl salicylate and menthol. Generates localized vasodilation and warmth.", 
    dosage: "Spray directly onto the affected muscular area 2-3 times a day. Do not apply to broken skin.", 
    side_effects: "Common: Localized erythema (redness), warming sensation. Severe: Chemical burns if applied under tight bandages." 
  },
  { 
    product_id: 19, brand_name: 'Diclofenac Gel', category: 'Pain Relief', rating: 4.7, selling_price: 400.00, image_url: '/diclofenac.jpg', requires_prescription: false, 
    description: "Topical NSAID that penetrates the stratum corneum to deliver high localized concentrations of diclofenac to inflamed joints.", 
    dosage: "Apply 2-4 grams of gel to the affected area 3-4 times daily. Wash hands after application.", 
    side_effects: "Common: Application site dermatitis, pruritus (itching). Severe: Systemic NSAID side effects (very rare via topical route)." 
  },
  { 
    product_id: 20, brand_name: 'Neurofen 200mg', category: 'Pain Relief', rating: 4.8, selling_price: 500.00, image_url: '/neurofen.jpg', requires_prescription: false, 
    description: "Ibuprofen, a nonsteroidal anti-inflammatory drug (NSAID) that reversibly inhibits COX-1 and COX-2 enzymes.", 
    dosage: "Adults: 200mg to 400mg every 4 to 6 hours as needed. Must be taken with food to reduce gastric irritation.", 
    side_effects: "Common: Dyspepsia, nausea. Severe: Peptic ulceration, increased risk of cardiovascular thrombotic events." 
  },

  // --- RESPIRATORY & ALLERGY ---
  { 
    product_id: 21, brand_name: 'Cetrizine 10mg', category: 'Allergy', rating: 4.6, selling_price: 50.00, image_url: '/cetrizine.jpg', requires_prescription: false, 
    description: "A highly selective inverse agonist of the peripheral histamine H1-receptor for long-acting allergy suppression.", 
    dosage: "Adults and children over 6 years: 10mg once daily.", 
    side_effects: "Common: Mild somnolence, fatigue, dry mouth. Severe: Urinary retention (rare)." 
  },
  { 
    product_id: 22, brand_name: 'Ventolin Inhaler', category: 'Respiratory', rating: 4.9, selling_price: 1200.00, image_url: '/ventolin.jpg', requires_prescription: true, 
    description: "Salbutamol (Albuterol), a short-acting, selective beta2-adrenergic receptor agonist causing rapid bronchodilation.", 
    dosage: "Inhale 1 to 2 puffs (100-200 mcg) every 4 to 6 hours for acute bronchospasm.", 
    side_effects: "Common: Fine tremor, tachycardia, palpitations. Severe: Paradoxical bronchospasm." 
  },
  { 
    product_id: 23, brand_name: 'Flugone Tablets', category: 'Cold', rating: 4.6, selling_price: 160.00, image_url: '/flugone.jpg', requires_prescription: false, 
    description: "A multi-active formulation containing an analgesic, a decongestant (pseudoephedrine), and an antihistamine.", 
    dosage: "Adults: Take 1 tablet every 6 to 8 hours. Avoid taking near bedtime to prevent insomnia.", 
    side_effects: "Common: Excitability, elevated heart rate, dry mouth. Severe: Hypertension in sensitive individuals." 
  },
  { 
    product_id: 24, brand_name: 'Vicks VapoRub', category: 'Cold', rating: 4.8, selling_price: 350.00, image_url: '/vicks.jpg', requires_prescription: false, 
    description: "Menthol, camphor, and eucalyptus oil ointment that acts as a topical analgesic and antitussive (cough suppressant).", 
    dosage: "Rub a thick layer on the chest and throat. Keep clothing loose to allow vapors to reach the nose and mouth.", 
    side_effects: "Common: Mild cutaneous irritation. Severe: Toxic if ingested internally." 
  },
  { 
    product_id: 25, brand_name: 'Piriton Syrup', category: 'Allergy', rating: 4.4, selling_price: 250.00, image_url: '/piriton.jpg', requires_prescription: false, 
    description: "Chlorpheniramine maleate, a first-generation alkylamine antihistamine. Effective but highly lipophilic, crossing the blood-brain barrier.", 
    dosage: "Adults: 10ml every 4-6 hours. Highly sedating; do not drive or operate machinery after use.", 
    side_effects: "Common: Profound drowsiness, dry mouth, blurred vision. Severe: CNS depression." 
  },

  // --- PEDIATRIC ---
  { 
    product_id: 26, brand_name: 'Calpol Suspension', category: 'Pediatric', rating: 4.9, selling_price: 650.00, image_url: '/calpol.jpg', requires_prescription: false, 
    description: "Strawberry-flavored pediatric paracetamol suspension formulated for accurate, gentle antipyretic and analgesic action in infants.", 
    dosage: "Dose strictly by child's weight (typically 10-15mg/kg per dose) every 4-6 hours. Use provided oral syringe.", 
    side_effects: "Common: None at recommended doses. Severe: Hepatotoxicity if adult doses are accidentally administered." 
  },
  { 
    product_id: 27, brand_name: 'Bonjela Teething Gel', category: 'Pediatric', rating: 4.7, selling_price: 700.00, image_url: '/bonjela.jpg', requires_prescription: false, 
    description: "Contains choline salicylate (analgesic) and cetalkonium chloride (antiseptic) for targeted relief of teething pain and mouth ulcers.", 
    dosage: "Massage a pea-sized amount onto the sore area. Do not apply more frequently than every 3 hours.", 
    side_effects: "Common: Transient tingling upon application. Severe: Reye's syndrome risk if misused (do not exceed dosage)." 
  },
  { 
    product_id: 28, brand_name: 'Gripe Water', category: 'Pediatric', rating: 4.6, selling_price: 350.00, image_url: '/gripewater.jpg', requires_prescription: false, 
    description: "An herbal supplement traditionally combining dill seed oil and sodium bicarbonate to relieve infant colic and gastrointestinal flatulence.", 
    dosage: "Give 2.5ml to 5ml orally during or after a feed, up to 6 times in 24 hours.", 
    side_effects: "Common: Generally safe. Severe: Allergic reaction to herbal components (very rare)." 
  },
  { 
    product_id: 29, brand_name: 'Abidec Multivitamin', category: 'Pediatric', rating: 4.8, selling_price: 900.00, image_url: '/abidec.jpg', requires_prescription: false, 
    description: "Aqueous multivitamin drops providing 7 essential vitamins to prevent deficiencies and support healthy growth in infants.", 
    dosage: "Children under 1 year: 0.3ml daily on the tongue. Children 1-12 years: 0.6ml daily.", 
    side_effects: "Common: Darkened stool. Severe: Hypervitaminosis (only with massive overdose)." 
  },
  { 
    product_id: 30, brand_name: 'Zinc Sulfate Syrup', category: 'Pediatric', rating: 4.5, selling_price: 200.00, image_url: '/zinc.jpg', requires_prescription: false, 
    description: "An essential trace element supplement critically utilized in pediatric care as an adjunct therapy to reduce the duration of acute diarrhea.", 
    dosage: "Infants under 6 months: 10mg daily for 10-14 days. Children over 6 months: 20mg daily for 10-14 days.", 
    side_effects: "Common: Metallic taste, mild nausea. Severe: Copper deficiency with prolonged, inappropriate use." 
  },

  // --- SKINCARE & ANTISEPTICS ---
  { 
    product_id: 31, brand_name: 'Dettol Liquid 500ml', category: 'First Aid', rating: 4.9, selling_price: 750.00, image_url: '/dettol.jpg', requires_prescription: false, 
    description: "Contains Chloroxylenol, a broad-spectrum bactericidal agent used for topical antisepsis and environmental disinfection.", 
    dosage: "Must be diluted before topical use (e.g., 1 tablespoon to half a pint of water for wound cleansing).", 
    side_effects: "Common: None when diluted properly. Severe: Contact dermatitis or chemical burns if used undiluted." 
  },
  { 
    product_id: 32, brand_name: 'Garnier Vitamin C Serum', category: 'Skincare', rating: 4.6, selling_price: 3870.00, image_url: '/garnier.jpg', requires_prescription: false, 
    description: "A potent dermatological serum utilizing stabilized ascorbic acid to inhibit melanin production and reduce oxidative dermal stress.", 
    dosage: "Apply 1 full dropper to clean, dry skin on the face and neck daily before applying moisturizer.", 
    side_effects: "Common: Mild tingling on initial use. Severe: Photosensitivity (use SPF daily)." 
  },
  { 
    product_id: 33, brand_name: 'Bio-Oil 60ml', category: 'Skincare', rating: 4.7, selling_price: 1400.00, image_url: '/biooil.jpg', requires_prescription: false, 
    description: "A specialized skincare oil containing PurCellin Oil, Vitamin A, and plant extracts. Clinically proven to improve the appearance of scars and striae (stretch marks).", 
    dosage: "Massage circularly into the scar or stretch mark twice daily for a minimum of 3 months.", 
    side_effects: "Common: None. Non-comedogenic formulation." 
  },
  { 
    product_id: 34, brand_name: 'Savlon Antiseptic', category: 'First Aid', rating: 4.8, selling_price: 300.00, image_url: '/savlon.jpg', requires_prescription: false, 
    description: "Contains Cetrimide and Chlorhexidine Gluconate, providing rapid bactericidal action to prevent infection in minor dermal abrasions.", 
    dosage: "Apply directly to minor cuts, grazes, and burns using clean cotton wool or gauze.", 
    side_effects: "Common: None. Severe: Anaphylaxis to chlorhexidine (extremely rare)." 
  },
  { 
    product_id: 35, brand_name: 'Aqueous Cream', category: 'Skincare', rating: 4.5, selling_price: 500.00, image_url: '/aqueous.jpg', requires_prescription: false, 
    description: "A non-greasy emollient formulation used to restore the skin's barrier function and lock in moisture for patients with eczema and dermatitis.", 
    dosage: "Apply liberally to affected areas as often as required. Can also be used as a soap substitute.", 
    side_effects: "Common: Localized stinging if the skin barrier is severely compromised." 
  },

  // --- SUPPLEMENTS ---
  { 
    product_id: 36, brand_name: 'Seven Seas Cod Liver Oil', category: 'Supplements', rating: 4.9, selling_price: 1600.00, image_url: '/sevenseas.jpg', requires_prescription: false, 
    description: "A rich natural source of Omega-3 fatty acids (EPA and DHA), Vitamin D, and Vitamin A to support cardiac function, vision, and immunity.", 
    dosage: "Adults: Take 10ml (2 teaspoons) daily. Children over 15 years: 5ml daily.", 
    side_effects: "Common: Fishy aftertaste or eructation (burping). Severe: Increased bleeding time at massive doses." 
  },
  { 
    product_id: 37, brand_name: 'Wellwoman Capsules', category: 'Supplements', rating: 4.8, selling_price: 2500.00, image_url: '/wellwoman.jpg', requires_prescription: false, 
    description: "A comprehensive formulation of 24 nutrients including Evening Primrose Oil and Starflower Oil, tailored for female physiological needs.", 
    dosage: "Take one capsule daily with your main meal. Swallow with water or a cold drink. Do not chew.", 
    side_effects: "Common: Mild nausea if taken on an empty stomach. Highly visible yellow urine (due to Vitamin B2)." 
  },
  { 
    product_id: 38, brand_name: 'Wellman Capsules', category: 'Supplements', rating: 4.8, selling_price: 2500.00, image_url: '/wellman.jpg', requires_prescription: false, 
    description: "Contains Siberian Ginseng, Co-Q10, and L-Carnitine, alongside essential vitamins and minerals designed to support male energy release and reproductive health.", 
    dosage: "Take one capsule per day with your main meal.", 
    side_effects: "Common: Harmless discoloration of urine. Take with food to avoid gastric upset." 
  },
  { 
    product_id: 39, brand_name: 'Calcium + Vitamin D3', category: 'Supplements', rating: 4.7, selling_price: 1200.00, image_url: '/calcium.jpg', requires_prescription: false, 
    description: "Calcium carbonate combined with cholecalciferol (Vitamin D3) to maximize intestinal calcium absorption for the prevention and treatment of osteoporosis.", 
    dosage: "Take 1 to 2 tablets daily with meals to optimize calcium absorption.", 
    side_effects: "Common: Constipation, flatulence. Severe: Hypercalcemia leading to renal calculi (kidney stones) with chronic overdose." 
  },
  { 
    product_id: 40, brand_name: 'Feroglobin Syrup', category: 'Supplements', rating: 4.6, selling_price: 1100.00, image_url: '/feroglobin.jpg', requires_prescription: false, 
    description: "A gentle liquid iron supplement with zinc and B-vitamins, formulated to deliver an ideal amount of iron while remaining gentle on the stomach.", 
    dosage: "Adults: 1 teaspoon (5ml) twice daily. Children 3-12 years: 1/2 teaspoon twice daily.", 
    side_effects: "Common: Darkened or black stools (normal clinical finding), mild constipation or nausea." 
  },

  // --- ANTIBIOTICS ---
  { 
    product_id: 41, brand_name: 'Augmentin 625mg', category: 'Antibiotics', rating: 5.0, selling_price: 1200.00, image_url: '/augmentin.jpg', requires_prescription: true, 
    description: "Combination of Amoxicillin and Clavulanate Potassium. Clavulanate protects amoxicillin from degradation by beta-lactamase enzymes, extending its antimicrobial spectrum.", 
    dosage: "Take one 625mg tablet every 12 hours at the start of a meal. Complete the full 7-10 day course.", 
    side_effects: "Common: Diarrhea, nausea, oral/vaginal thrush. Severe: Hepatic dysfunction, anaphylaxis." 
  },
  { 
    product_id: 42, brand_name: 'Azithromycin 500mg', category: 'Antibiotics', rating: 4.8, selling_price: 950.00, image_url: '/azithro.jpg', requires_prescription: true, 
    description: "A macrolide antibiotic that inhibits bacterial protein synthesis by binding to the 50S ribosomal subunit. Known for its extensive tissue distribution.", 
    dosage: "Standard 'Z-Pak': 500mg taken as a single dose on Day 1, followed by 250mg once daily on Days 2-5.", 
    side_effects: "Common: Loose stools, abdominal pain. Severe: QT interval prolongation, hepatotoxicity." 
  },
  { 
    product_id: 43, brand_name: 'Ciprofloxacin 500mg', category: 'Antibiotics', rating: 4.7, selling_price: 700.00, image_url: '/cipro.jpg', requires_prescription: true, 
    description: "A second-generation fluoroquinolone that inhibits bacterial DNA gyrase and topoisomerase IV, preventing DNA replication and transcription.", 
    dosage: "Take 500mg every 12 hours. Do not take simultaneously with dairy products or calcium-fortified juices.", 
    side_effects: "Common: Nausea, dizziness. Severe: Tendon rupture (especially Achilles), peripheral neuropathy." 
  },
  { 
    product_id: 44, brand_name: 'Metronidazole 400mg', category: 'Antibiotics', rating: 4.5, selling_price: 350.00, image_url: '/metro.jpg', requires_prescription: true, 
    description: "A nitroimidazole antimicrobial effective against anaerobic bacteria and protozoa. It works by causing a loss of helical DNA structure and strand breakage.", 
    dosage: "Take 400mg every 8 hours with food. Strictly avoid all alcohol consumption during and 48 hours after therapy.", 
    side_effects: "Common: Metallic taste in the mouth, dark urine, nausea. Severe: Disulfiram-like reaction if mixed with alcohol." 
  },
  { 
    product_id: 45, brand_name: 'Doxycycline 100mg', category: 'Antibiotics', rating: 4.6, selling_price: 450.00, image_url: '/doxy.jpg', requires_prescription: true, 
    description: "A broad-spectrum tetracycline class antibiotic that inhibits protein synthesis by binding to the 30S ribosomal subunit. Effective against atypical pathogens.", 
    dosage: "Take 100mg every 12 hours. Must be swallowed upright with plenty of water. Avoid taking before lying down.", 
    side_effects: "Common: Photosensitivity (severe sunburn risk), esophageal irritation. Severe: Tooth discoloration in children under 8." 
  },

  // --- PERSONAL CARE ---
  { 
    product_id: 46, brand_name: 'Sensodyne Repair & Protect', category: 'Oral Care', rating: 4.5, selling_price: 900.00, image_url: '/sensodyne.jpg', requires_prescription: false, 
    description: "Contains NovaMin (calcium sodium phosphosilicate) technology which builds a hydroxyapatite-like layer over exposed dentin tubules to relieve dentinal hypersensitivity.", 
    dosage: "Brush twice daily using approximately 1 inch of paste. Spit out after brushing and do not swallow.", 
    side_effects: "Common: None. If irritation occurs, discontinue use." 
  },
  { 
    product_id: 47, brand_name: 'Listerine Mouthwash', category: 'Oral Care', rating: 4.8, selling_price: 850.00, image_url: '/listerine.jpg', requires_prescription: false, 
    description: "An antiseptic oral rinse containing essential oils (thymol, eucalyptol, menthol) that penetrate the plaque biofilm to kill bacteria causing gingivitis and halitosis.", 
    dosage: "Rinse full strength with 20ml for 30 seconds twice a day after brushing. Do not swallow.", 
    side_effects: "Common: Temporary burning sensation of the oral mucosa." 
  },
  { 
    product_id: 48, brand_name: 'Always Platinum Pads', category: 'Hygiene', rating: 4.9, selling_price: 450.00, image_url: '/always.jpg', requires_prescription: false, 
    description: "Sanitary protective pads featuring an advanced super-absorbent core and micro-cushion technology for maximum fluid retention and dermatological comfort.", 
    dosage: "Change pad every 4-8 hours or as required depending on flow.", 
    side_effects: "Common: Hypoallergenic. Discontinue if contact dermatitis occurs." 
  },
  { 
    product_id: 49, brand_name: 'Durex Condoms 3s', category: 'Hygiene', rating: 4.7, selling_price: 300.00, image_url: '/durex.jpg', requires_prescription: false, 
    description: "Natural rubber latex barrier devices lubricated with non-spermicidal silicone oil. Highly effective against STI transmission and unintended pregnancy.", 
    dosage: "Use a new device for every act of intercourse. Ensure correct application before any genital contact.", 
    side_effects: "Common: None. Severe: Localized allergic reaction in patients with severe latex allergy." 
  },
  { 
    product_id: 50, brand_name: 'Hand Sanitizer 500ml', category: 'Hygiene', rating: 4.6, selling_price: 600.00, image_url: '/sanitizer.jpg', requires_prescription: false, 
    description: "A 70% ethyl alcohol hydroalcoholic gel formulation that denatures the proteins of transient flora and pathogenic microorganisms on the skin.", 
    dosage: "Apply 3ml to the palm and rub hands together briskly until fully dry.", 
    side_effects: "Common: Skin dryness with repeated use. Severe: Flammable; keep away from open flames." 
  }
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null); 

  // --- THE EXPANDED MAGIC BRIDGE ---
  // Now we load EVERYTHING from local storage so the tabs stay perfectly in sync

  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('wonderhealth_chats');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('wonderhealth_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [prescriptions, setPrescriptions] = useState(() => {
    const saved = localStorage.getItem('wonderhealth_rx');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('wonderhealth_products');
    // If no saved inventory, load the 50 items and give them 50 stock each
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS.map(product => ({ ...product, stock: 50 }));
  }); 

  // 2. Save to local storage whenever ANY of these change
  useEffect(() => { localStorage.setItem('wonderhealth_chats', JSON.stringify(chats)); }, [chats]);
  useEffect(() => { localStorage.setItem('wonderhealth_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('wonderhealth_rx', JSON.stringify(prescriptions)); }, [prescriptions]);
  useEffect(() => { localStorage.setItem('wonderhealth_products', JSON.stringify(products)); }, [products]);

  // 3. Listen for changes from OTHER tabs to sync instantly!
  useEffect(() => {
    const syncTabs = (event) => {
      if (event.key === 'wonderhealth_chats') setChats(JSON.parse(event.newValue) || []);
      if (event.key === 'wonderhealth_orders') setOrders(JSON.parse(event.newValue) || []);
      if (event.key === 'wonderhealth_rx') setPrescriptions(JSON.parse(event.newValue) || []);
      if (event.key === 'wonderhealth_products') setProducts(JSON.parse(event.newValue) || []);
    };
    window.addEventListener('storage', syncTabs);
    return () => window.removeEventListener('storage', syncTabs);
  }, []);

  // 2. CHECK MEMORY ON LOAD
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ... (Keep your login, register, logout, addPrescription, etc. exactly the same below here!)

  // 3. LOGIN FUNCTION
  const login = async (email, password) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        return { success: true };
      } else {
        return { success: false, message: data.msg };
      }
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, message: "Could not connect to server." };
    }
  };

  // 4. REGISTER FUNCTION
  const register = async (name, email, password, role = 'customer') => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }) 
      });
      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        return { success: true };
      } else {
        return { success: false, message: data.msg };
      }
    } catch (error) {
      console.error("Registration error:", error);
      return { success: false, message: "Could not connect to server." };
    }
  };

  // 5. LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // 6. ADD PRESCRIPTION
  const addPrescription = (prescriptionData) => {
    const newRx = {
      id: Date.now(),
      fileName: prescriptionData.fileName,
      patientName: prescriptionData.patientName,
      date: prescriptionData.date,
    };
    setPrescriptions([newRx, ...prescriptions]);
  };

  // 7. SEND CHAT (Live 2-Way Communication)
  const sendMessage = (text, sender) => {
    const newMsg = {
      id: Date.now(),
      sender,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    // Using 'prevChats' guarantees no messages are lost if both type at the same time
    setChats(prevChats => [...prevChats, newMsg]); 
  };

  // 8. PLACE ORDER
  const placeOrder = (cartItems, total, userDetails) => {
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-4)}`,
      user: `${userDetails.firstName} ${userDetails.lastName}`,
      items: cartItems.map(item => `${item.brand_name} (x${item.quantity})`).join(', '),
      total: total,
      date: new Date().toLocaleDateString(),
      status: 'Pending'
    };
    setOrders([newOrder, ...orders]);

    const updatedProducts = products.map(p => {
      const purchased = cartItems.find(item => item.product_id === p.product_id);
      if (purchased) {
        return { ...p, stock: p.stock - purchased.quantity };
      }
      return p;
    });
    setProducts(updatedProducts);
  };

  return (
    <AppContext.Provider value={{ 
      user, login, logout, register,
      prescriptions, addPrescription, setPrescriptions,
      chats, sendMessage, 
      orders, placeOrder, setOrders, 
      products, setProducts
    }}>
      {children}
    </AppContext.Provider>
  );
};