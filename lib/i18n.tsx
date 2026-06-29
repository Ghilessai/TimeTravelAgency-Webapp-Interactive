'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

export type Locale = 'en' | 'fr'

export const translations = {
  en: {
    // Nav
    nav_home: 'Home',
    nav_destinations: 'Destinations',
    nav_about: 'About',
    nav_how_it_works: 'How It Works',
    nav_sign_in: 'Sign In',
    nav_book_now: 'Book Now',
    nav_switch_lang: 'Switch to French',
    // Hero
    hero_badge: 'AI-Powered Temporal Journeys',
    hero_word_0: 'Travel',
    hero_word_1: 'Through',
    hero_word_2: 'Time',
    hero_subtitle:
      'Experience history like never before with immersive temporal journeys. Step into any era — from ancient empires to prehistoric wilderness.',
    hero_cta_explore: 'Explore Destinations',
    hero_cta_book: 'Book Your Journey',
    hero_stat_travelers: 'Travelers',
    hero_stat_eras: 'Eras Available',
    hero_stat_safe_return: 'Safe Return Rate',
    hero_scroll: 'Scroll',
    // About
    about_badge: 'About the Agency',
    about_title_1: "The World's First",
    about_title_2: 'Temporal Agency',
    about_p1:
      'TimeTravelAgency was born at the intersection of quantum physics and luxury travel. We harness breakthroughs in temporal mechanics to deliver what no other agency can — the ability to walk through history itself.',
    about_p2:
      'Our AI concierge learns your preferences and crafts a journey through time that no human guide could replicate. Every detail is curated — from period-accurate clothing to briefings on cultural customs of your chosen era.',
    about_feature_ai_title: 'AI-Curated Experiences',
    about_feature_ai_desc:
      'Our temporal intelligence system crafts a personalized journey based on your interests, risk tolerance, and era preferences.',
    about_feature_safe_title: 'Quantum-Safe Protocol',
    about_feature_safe_desc:
      'Every journey is protected by our patented Temporal Integrity Field, ensuring zero paradox contamination.',
    about_feature_instant_title: 'Instant Departure',
    about_feature_instant_desc:
      'From booking to temporal displacement in under 72 hours. Our CHRONO-1 engine achieves pinpoint era targeting.',
    about_feature_eras_title: '48 Verified Eras',
    about_feature_eras_desc:
      'Explore destinations from the Cretaceous to the 20th century, all pre-scouted for the ultimate immersive experience.',
    about_engine_title: 'CHRONO-1 ENGINE',
    about_engine_subtitle: 'Temporal Displacement Unit',
    // Destinations preview
    destinations_badge: 'Featured Destinations',
    destinations_title_1: 'Choose Your',
    destinations_title_2: 'Era',
    destinations_view_all: 'View all 48 eras',
    destinations_explore_era: 'Explore Era',
    // Destination cards (preview section)
    dest_paris_era: '19th Century',
    dest_paris_vibe: 'Romantic · Cultural · Elegant',
    dest_paris_desc:
      'Witness the Eiffel Tower rising from the ground during the Universal Exposition. Walk the Belle Époque boulevards as Impressionism sweeps through the salons.',
    dest_cretaceous_era: '65 Million Years Ago',
    dest_cretaceous_vibe: 'Wild · Prehistoric · Dangerous',
    dest_cretaceous_desc:
      'Trek through primordial jungle as T-Rex stalks the horizon. Witness volcanic eruptions that shaped the Earth. The ultimate prehistoric expedition.',
    dest_florence_era: 'Italian Renaissance',
    dest_florence_vibe: 'Artistic · Intellectual · Warm',
    dest_florence_desc:
      "Stand in Michelangelo's studio as he finishes David. Dine with the Medici. Walk the same streets as Botticelli, da Vinci, and Machiavelli.",
    dest_tag_low_risk: 'Low Risk',
    dest_tag_mild_climate: 'Mild Climate',
    dest_tag_extreme_risk: 'Extreme Risk',
    dest_tag_tropical: 'Tropical',
    dest_tag_mediterranean: 'Mediterranean',
    // How it works
    how_badge: 'How It Works',
    how_title_1: 'Your Journey Starts in',
    how_title_2: '4 Steps',
    how_step1_title: 'Choose Your Era',
    how_step1_desc:
      'Browse our curated catalogue of 48 verified historical destinations. Filter by period, risk level, climate, and cultural context.',
    how_step2_title: 'Customize Your Trip',
    how_step2_desc:
      'Set your trip duration, accommodation tier, activity preferences, and language pack. Every detail is tailored to your specifications.',
    how_step3_title: 'Talk with AI Assistant',
    how_step3_desc:
      'Our CHRONO AI briefs you on historical customs, dangers, and opportunities. It answers any question about your chosen era — in real time.',
    how_step4_title: 'Book Your Experience',
    how_step4_desc:
      'Confirm your temporal coordinates. Our CHRONO-1 engine is calibrated within 48 hours, and you depart within 72 hours of booking.',
    // AI Preview section
    ai_badge: 'CHRONO AI Assistant',
    ai_title_1: 'Your Personal',
    ai_title_2: 'Temporal Guide',
    ai_desc:
      'Our CHRONO AI has been trained on 2.4 million historical documents, first-hand accounts, and archaeological findings. Ask it anything — from cultural customs to optimal departure times — and receive expert, real-time guidance.',
    ai_bullet_1: 'Trained on 2.4M+ historical sources',
    ai_bullet_2: 'Real-time safety monitoring across all eras',
    ai_bullet_3: 'Neural language translation for 340 dialects',
    ai_online: 'Online',
    ai_online_monitoring: 'Online — Monitoring 48 eras',
    ai_quick_reply_1: 'Which era is safest?',
    ai_quick_reply_2: 'How long can I stay?',
    ai_quick_reply_3: 'What does it cost?',
    ai_quick_reply_4: 'Tell me about Paris 1889',
    ai_input_placeholder: 'Ask anything about time travel...',
    ai_initial_message:
      "Hello, Traveler! I'm CHRONO AI. Which era is calling to you today? I can help you choose the perfect temporal destination.",
    ai_preview_q1: 'Which era should I choose for my first journey?',
    ai_preview_a1:
      "For first-time travelers, I recommend **Paris 1889**. The Belle Époque is culturally rich, relatively safe, and the language barrier is manageable with our neural translator. You'll witness the Eiffel Tower under construction — a once-in-a-lifetime experience. Risk level: Low.",
    ai_preview_q2: 'What should I wear in Florence 1504?',
    ai_preview_a2:
      'For Florence 1504, we provide period-accurate doublet and hose for men, or a camora gown for women. Colors matter — bright red and gold signal wealth, while darker tones allow you to move discreetly. Your kit will be pre-packed by our wardrobe historians.',
    ai_preview_s1: 'Which era should I choose?',
    ai_preview_s2: 'Is it dangerous?',
    ai_preview_s3: 'What should I wear in Florence 1504?',
    ai_preview_s4: 'How long can I stay?',
    ai_preview_placeholder: 'Ask CHRONO AI anything...',
    // Testimonials
    testimonials_badge: 'Traveler Reviews',
    testimonials_title_1: 'Stories from the',
    testimonials_title_2: 'Past',
    testimonials_journey: 'Journey:',
    testimonials_stat1_value: '4.98',
    testimonials_stat1_label: 'Average Rating',
    testimonials_stat1_suffix: '/5',
    testimonials_stat2_value: '2,400+',
    testimonials_stat2_label: 'Verified Reviews',
    testimonials_stat3_value: '100%',
    testimonials_stat3_label: 'Safe Returns',
    // Testimonial content
    test1_name: 'Isabelle Fontaine',
    test1_role: 'Art Collector, Paris',
    test1_era: 'Florence 1504',
    test1_review:
      "Standing in Michelangelo's studio as he applied the final strokes to the David was indescribable. TimeTravelAgency delivered an experience that no museum, no book, no film could replicate. My perception of art history was permanently transformed.",
    test2_name: 'Dr. Marcus Webb',
    test2_role: 'Paleontologist, London',
    test2_era: 'Cretaceous Period',
    test2_review:
      "I've devoted my career to studying the Cretaceous. To actually be there — to hear the sound of a T-Rex, to smell the prehistoric air — exceeded every expectation. The safety protocols were flawless. I returned with footage that will redefine paleontology.",
    test3_name: 'Yuki Tanaka',
    test3_role: 'Architect, Tokyo',
    test3_era: 'Paris 1889',
    test3_review:
      "Watching Gustave Eiffel's engineers bolt together those iron girders was a masterclass in structural ingenuity. The CHRONO AI briefed me on every architectural detail beforehand. An absolute must for anyone who loves design, engineering, or history.",
    // Quiz (replaces CTA)
    quiz_badge: 'Find Your Era',
    quiz_title_1: 'Which Destination',
    quiz_title_2: 'is Right for You?',
    quiz_subtitle: 'Answer four quick questions and our AI will recommend your perfect temporal journey.',
    quiz_q1: 'What type of experience are you looking for?',
    quiz_q1_a: 'Cultural & Artistic',
    quiz_q1_b: 'Adventure & Nature',
    quiz_q1_c: 'Luxury & Elegance',
    quiz_q2: 'Which historical period interests you the most?',
    quiz_q2_a: 'Modern History (19th–20th century)',
    quiz_q2_b: 'Ancient Times & Origins',
    quiz_q2_c: 'Renaissance & Classical Era',
    quiz_q3: 'Which environment do you prefer?',
    quiz_q3_a: 'Vibrant Cities',
    quiz_q3_b: 'Wild Nature',
    quiz_q3_c: 'Art & Architecture',
    quiz_q4: 'What is your ideal activity?',
    quiz_q4_a: 'Visiting historical monuments',
    quiz_q4_b: 'Observing wildlife',
    quiz_q4_c: 'Exploring museums',
    quiz_question_of: 'of',
    quiz_next: 'Next',
    quiz_see_result: 'See My Destination',
    quiz_result_title: 'Your Perfect Destination',
    quiz_result_paris: 'Paris 1889',
    quiz_result_paris_desc:
      'Your refined taste for culture, history, and elegance makes you the ideal visitor to Belle Époque Paris. Witness the Eiffel Tower being completed, stroll the grand boulevards, and immerse yourself in the golden age of French art and gastronomy.',
    quiz_result_cretaceous: 'Cretaceous Period',
    quiz_result_cretaceous_desc:
      'Your thirst for adventure and awe of the natural world makes the Cretaceous your ultimate frontier. Trek through primordial jungle, observe dinosaurs at a safe distance, and witness a world 65 million years before civilization.',
    quiz_result_florence: 'Florence 1504',
    quiz_result_florence_desc:
      "Your passion for art, architecture, and intellectual discovery places you naturally in Renaissance Florence. Walk the same streets as Leonardo da Vinci, visit Michelangelo's workshop, and dine with the Medici at the height of the Renaissance.",
    quiz_book_dest: 'Book This Destination',
    quiz_try_again: 'Try Again',
    quiz_progress: 'Question',
    // Footer
    footer_tagline:
      "The world's first AI-powered temporal agency. Travel to any era, experience history firsthand.",
    footer_copyright: 'All temporal rights reserved.',
    footer_privacy: 'Privacy',
    footer_terms: 'Terms',
    footer_ethics: 'Temporal Ethics',
    footer_col_destinations: 'Destinations',
    footer_col_company: 'Company',
    footer_col_support: 'Support',
    footer_safety: 'Safety Protocol',
    footer_careers: 'Careers',
    footer_faq: 'FAQ',
    footer_contact: 'Contact',
    footer_guide: 'Traveler Guide',
    footer_emergency: 'Emergency Protocol',
    // Chat widget
    chat_header_name: 'CHRONO AI',
    chat_close: 'Close chat',
    chat_open: 'Open CHRONO AI chat',
    chat_input_placeholder: 'Ask anything about time travel...',
    chat_send: 'Send message',
    chat_typing: 'Typing...',
    // Destinations page
    page_destinations_badge: '48 Verified Eras',
    page_destinations_title_1: 'Choose Your',
    page_destinations_title_2: 'Destination',
    page_destinations_subtitle:
      'From prehistoric wilderness to Renaissance salons — every era has been pre-scouted, safety-certified, and is ready for your arrival.',
    page_destinations_filter: 'Filter:',
    page_destinations_showing: 'Showing',
    page_destinations_destinations: 'destinations',
    page_destinations_no_match: 'No destinations match your filters.',
    page_destinations_coming_soon: 'Coming Soon',
    page_destinations_coming_soon_title: '45 More Eras Unlocking in 2025',
    page_destinations_coming_soon_desc:
      'Ancient Rome 45 BC · Ming Dynasty 1420 · Moon Landing 1969 · and more…',
    filter_all_eras: 'All Eras',
    filter_modern: 'Modern History',
    filter_medieval: 'Medieval & Renaissance',
    filter_prehistoric: 'Prehistoric',
    filter_all_levels: 'All Levels',
    filter_beginner: 'Beginner',
    filter_expert: 'Expert',
    dest_page_explore: 'Explore Era',
    dest_page_paris_desc:
      'Witness the Eiffel Tower rising during the Universal Exposition. Walk the Belle Époque boulevards as Impressionism sweeps through the salons.',
    dest_page_cretaceous_desc:
      'Trek through primordial jungle as T-Rex stalks the horizon. Witness volcanic eruptions that shaped the planet. The ultimate prehistoric expedition.',
    dest_page_florence_desc:
      "Stand in Michelangelo's studio as he finishes David. Dine with the Medici. Walk the streets shared with Botticelli, da Vinci, and Machiavelli.",
    dest_page_paris_era: '19th Century',
    dest_page_cretaceous_era: '65 Million Years Ago',
    dest_page_florence_era: 'Italian Renaissance',
    dest_page_paris_vibe: 'Romantic · Cultural · Elegant',
    dest_page_cretaceous_vibe: 'Wild · Prehistoric · Dangerous',
    dest_page_florence_vibe: 'Artistic · Intellectual · Warm',
    dest_page_paris_tags: '1889 AD|Low Risk|Mild Climate',
    dest_page_cretaceous_tags: '-65M Years|Extreme Risk|Tropical',
    dest_page_florence_tags: '1504 AD|Low Risk|Mediterranean',
    dest_page_beginner: 'Beginner',
    dest_page_expert: 'Expert',
    // Detail page
    detail_about: 'About This Era',
    detail_book: 'Book This Timeline',
    detail_free_cancel: 'Free cancellation up to 7 days before departure',
    detail_ai_question: 'Have questions?',
    detail_ai_hint: 'Ask our CHRONO AI about this destination — use the chat button below.',
    detail_other_eras: 'Other Eras',
    detail_starting_from: 'Starting from',
    detail_per_traveler: 'per traveler · all-inclusive',
    detail_all_destinations: 'All Destinations',
    detail_gallery: 'Gallery',
    detail_activities: 'Immersive Activities',
    detail_what_to_wear: 'What to Wear',
    detail_safety_tips: 'Safety Tips',
    detail_duration: 'Duration',
    detail_difficulty: 'Difficulty',
    detail_year: 'Year',
    detail_climate: 'Climate',
    detail_risks: 'Risks',
    detail_historical_context: 'Historical Context',
    detail_back: 'All Destinations',
    detail_monitoring: 'Online — Monitoring 48 eras',
  },
  fr: {
    // Nav
    nav_home: 'Accueil',
    nav_destinations: 'Destinations',
    nav_about: 'À propos',
    nav_how_it_works: 'Comment ça marche',
    nav_sign_in: 'Se connecter',
    nav_book_now: 'Réserver',
    nav_switch_lang: 'Switch to English',
    // Hero
    hero_badge: 'Voyages Temporels par IA',
    hero_word_0: 'Voyagez',
    hero_word_1: 'Dans',
    hero_word_2: 'le Temps',
    hero_subtitle:
      "Vivez l'histoire comme jamais avec des voyages temporels immersifs. Explorez n'importe quelle époque — des empires anciens aux forêts préhistoriques.",
    hero_cta_explore: 'Explorer les destinations',
    hero_cta_book: 'Réserver votre voyage',
    hero_stat_travelers: 'Voyageurs',
    hero_stat_eras: 'Époques disponibles',
    hero_stat_safe_return: 'Taux de retour sûr',
    hero_scroll: 'Défiler',
    // About
    about_badge: "À propos de l'agence",
    about_title_1: 'La Première Agence',
    about_title_2: 'Temporelle au Monde',
    about_p1:
      "TimeTravelAgency est née à l'intersection de la physique quantique et du tourisme de luxe. Nous exploitons les avancées en mécanique temporelle pour offrir ce qu'aucune autre agence ne peut — la capacité de marcher à travers l'histoire.",
    about_p2:
      "Notre concierge IA apprend vos préférences et conçoit un voyage dans le temps qu'aucun guide humain ne pourrait reproduire. Chaque détail est soigné — des vêtements d'époque aux briefings sur les coutumes culturelles de votre ère choisie.",
    about_feature_ai_title: 'Expériences personnalisées par IA',
    about_feature_ai_desc:
      "Notre système d'intelligence temporelle conçoit un voyage personnalisé selon vos intérêts, votre tolérance au risque et vos préférences d'époque.",
    about_feature_safe_title: 'Protocole quantique sécurisé',
    about_feature_safe_desc:
      "Chaque voyage est protégé par notre Champ d'Intégrité Temporelle breveté, garantissant zéro contamination paradoxale.",
    about_feature_instant_title: 'Départ immédiat',
    about_feature_instant_desc:
      "De la réservation au déplacement temporel en moins de 72 heures. Notre moteur CHRONO-1 atteint un ciblage d'époque précis.",
    about_feature_eras_title: '48 Époques vérifiées',
    about_feature_eras_desc:
      "Explorez des destinations du Crétacé au XXe siècle, toutes préalablement inspectées pour une expérience immersive ultime.",
    about_engine_title: 'MOTEUR CHRONO-1',
    about_engine_subtitle: "Unité de Déplacement Temporel",
    // Destinations preview
    destinations_badge: 'Destinations en vedette',
    destinations_title_1: 'Choisissez votre',
    destinations_title_2: 'Époque',
    destinations_view_all: 'Voir les 48 époques',
    destinations_explore_era: "Explorer l'époque",
    // Destination cards
    dest_paris_era: 'XIXe siècle',
    dest_paris_vibe: 'Romantique · Culturel · Élégant',
    dest_paris_desc:
      "Assistez à la construction de la Tour Eiffel lors de l'Exposition Universelle. Parcourez les boulevards Belle Époque pendant que l'impressionnisme déferle dans les salons.",
    dest_cretaceous_era: 'Il y a 65 millions d'années',
    dest_cretaceous_vibe: 'Sauvage · Préhistorique · Dangereux',
    dest_cretaceous_desc:
      "Aventurez-vous dans une jungle primordiale alors que le T-Rex rôde à l'horizon. Témoignez d'éruptions volcaniques qui ont façonné la Terre. L'expédition préhistorique ultime.",
    dest_florence_era: 'Renaissance italienne',
    dest_florence_vibe: 'Artistique · Intellectuel · Chaleureux',
    dest_florence_desc:
      "Visitez l'atelier de Michel-Ange pendant qu'il finit le David. Dînez avec les Médicis. Arpentez les rues de Botticelli, de Vinci et de Machiavel.",
    dest_tag_low_risk: 'Risque faible',
    dest_tag_mild_climate: 'Climat tempéré',
    dest_tag_extreme_risk: 'Risque extrême',
    dest_tag_tropical: 'Tropical',
    dest_tag_mediterranean: 'Méditerranéen',
    // How it works
    how_badge: 'Comment ça marche',
    how_title_1: 'Votre voyage commence en',
    how_title_2: '4 étapes',
    how_step1_title: 'Choisissez votre époque',
    how_step1_desc:
      'Parcourez notre catalogue de 48 destinations historiques vérifiées. Filtrez par période, niveau de risque, climat et contexte culturel.',
    how_step2_title: 'Personnalisez votre voyage',
    how_step2_desc:
      "Définissez la durée du séjour, le niveau d'hébergement, vos préférences d'activités et le pack linguistique. Chaque détail est adapté à vos besoins.",
    how_step3_title: 'Parlez avec notre assistant IA',
    how_step3_desc:
      "Notre CHRONO IA vous informe des coutumes, des dangers et des opportunités historiques. Il répond à toutes vos questions sur l'époque choisie — en temps réel.",
    how_step4_title: 'Réservez votre expérience',
    how_step4_desc:
      "Confirmez vos coordonnées temporelles. Notre moteur CHRONO-1 est calibré sous 48 heures et vous partez dans les 72 heures suivant la réservation.",
    // AI Preview section
    ai_badge: 'CHRONO IA Assistant',
    ai_title_1: 'Votre guide',
    ai_title_2: 'temporel personnel',
    ai_desc:
      "Notre CHRONO IA a été formé sur 2,4 millions de documents historiques, témoignages directs et découvertes archéologiques. Posez-lui n'importe quelle question — des coutumes locales aux horaires de départ optimaux — et recevez des conseils d'experts en temps réel.",
    ai_bullet_1: 'Formé sur plus de 2,4 millions de sources historiques',
    ai_bullet_2: 'Surveillance de sécurité en temps réel sur toutes les époques',
    ai_bullet_3: 'Traduction neurale pour 340 dialectes',
    ai_online: 'En ligne',
    ai_online_monitoring: 'En ligne — Surveillance de 48 époques',
    ai_quick_reply_1: "Quelle époque est la plus sûre ?",
    ai_quick_reply_2: "Combien de temps puis-je rester ?",
    ai_quick_reply_3: "Quel est le tarif ?",
    ai_quick_reply_4: 'Parlez-moi de Paris 1889',
    ai_input_placeholder: 'Posez votre question sur le voyage dans le temps…',
    ai_initial_message:
      "Bonjour, Voyageur ! Je suis CHRONO IA. Quelle époque vous appelle aujourd'hui ? Je peux vous aider à choisir la destination temporelle parfaite.",
    ai_preview_q1: 'Quelle époque choisir pour mon premier voyage ?',
    ai_preview_a1:
      "Pour les primo-voyageurs, je recommande **Paris 1889**. La Belle Époque est culturellement riche, relativement sûre, et la barrière de la langue est gérable avec notre traducteur neuronal. Vous verrez la Tour Eiffel en construction — une expérience unique dans une vie. Niveau de risque : Faible.",
    ai_preview_q2: 'Que porter à Florence en 1504 ?',
    ai_preview_a2:
      "Pour Florence 1504, nous fournissons un pourpoint et des chausses pour les hommes, ou une robe camora pour les femmes. Les couleurs importent — le rouge vif et l'or signalent la richesse, tandis que les tons sombres permettent de se déplacer discrètement. Votre kit sera préparé par nos historiens du costume.",
    ai_preview_s1: 'Quelle époque choisir ?',
    ai_preview_s2: "Est-ce dangereux ?",
    ai_preview_s3: 'Que porter à Florence 1504 ?',
    ai_preview_s4: "Combien de temps puis-je rester ?",
    ai_preview_placeholder: 'Posez votre question à CHRONO IA…',
    // Testimonials
    testimonials_badge: 'Avis des voyageurs',
    testimonials_title_1: 'Histoires venues',
    testimonials_title_2: 'du Passé',
    testimonials_journey: 'Voyage :',
    testimonials_stat1_value: '4,98',
    testimonials_stat1_label: 'Note moyenne',
    testimonials_stat1_suffix: '/5',
    testimonials_stat2_value: '2 400+',
    testimonials_stat2_label: 'Avis vérifiés',
    testimonials_stat3_value: '100%',
    testimonials_stat3_label: 'Retours en sécurité',
    // Testimonial content
    test1_name: 'Isabelle Fontaine',
    test1_role: 'Collectionneuse d'art, Paris',
    test1_era: 'Florence 1504',
    test1_review:
      "Me retrouver dans l'atelier de Michel-Ange alors qu'il apposait les derniers coups de ciseau sur le David était indescriptible. TimeTravelAgency a offert une expérience qu'aucun musée, aucun livre, aucun film ne peut reproduire. Ma perception de l'histoire de l'art a été définitivement transformée.",
    test2_name: 'Dr. Marcus Webb',
    test2_role: 'Paléontologue, Londres',
    test2_era: 'Période Crétacée',
    test2_review:
      "J'ai consacré ma carrière à l'étude du Crétacé. Y être réellement — entendre le rugissement d'un T-Rex, sentir l'air préhistorique — a dépassé toutes mes attentes. Les protocoles de sécurité étaient irréprochables. Je suis revenu avec des images qui vont redéfinir la paléontologie.",
    test3_name: 'Yuki Tanaka',
    test3_role: 'Architecte, Tokyo',
    test3_era: 'Paris 1889',
    test3_review:
      "Regarder les ingénieurs de Gustave Eiffel assembler ces poutres métalliques était un cours magistral en ingénierie structurelle. CHRONO IA m'a briefé sur chaque détail architectural au préalable. Un incontournable pour quiconque aime le design, l'ingénierie ou l'histoire.",
    // Quiz (replaces CTA)
    quiz_badge: 'Trouvez votre époque',
    quiz_title_1: 'Quelle destination',
    quiz_title_2: 'vous correspond ?',
    quiz_subtitle: 'Répondez à quatre questions rapides et notre IA vous recommandera le voyage temporel parfait.',
    quiz_q1: 'Quel type d\'expérience recherchez-vous ?',
    quiz_q1_a: 'Culturelle & Artistique',
    quiz_q1_b: 'Aventure & Nature',
    quiz_q1_c: 'Luxe & Élégance',
    quiz_q2: 'Quelle période historique vous intéresse le plus ?',
    quiz_q2_a: 'Histoire moderne (XIXe–XXe siècle)',
    quiz_q2_b: 'Temps anciens & origines',
    quiz_q2_c: 'Renaissance & ère classique',
    quiz_q3: 'Quel environnement préférez-vous ?',
    quiz_q3_a: 'Villes animées',
    quiz_q3_b: 'Nature sauvage',
    quiz_q3_c: 'Art & Architecture',
    quiz_q4: 'Quelle est votre activité idéale ?',
    quiz_q4_a: 'Visiter des monuments historiques',
    quiz_q4_b: 'Observer la faune sauvage',
    quiz_q4_c: 'Explorer des musées',
    quiz_question_of: 'sur',
    quiz_next: 'Suivant',
    quiz_see_result: 'Voir ma destination',
    quiz_result_title: 'Votre destination idéale',
    quiz_result_paris: 'Paris 1889',
    quiz_result_paris_desc:
      "Votre goût raffiné pour la culture, l'histoire et l'élégance fait de vous le visiteur idéal de Paris Belle Époque. Assistez à l'achèvement de la Tour Eiffel, flânez sur les grands boulevards et imprégnez-vous de l'âge d'or de l'art et de la gastronomie français.",
    quiz_result_cretaceous: 'Période Crétacée',
    quiz_result_cretaceous_desc:
      "Votre soif d'aventure et votre émerveillement devant le monde naturel font du Crétacé votre ultime frontière. Explorez une jungle primordiale, observez des dinosaures à distance sécurisée et découvrez un monde d'il y a 65 millions d'années.",
    quiz_result_florence: 'Florence 1504',
    quiz_result_florence_desc:
      "Votre passion pour l'art, l'architecture et la découverte intellectuelle vous place naturellement dans la Florence de la Renaissance. Arpentez les rues de Léonard de Vinci, visitez l'atelier de Michel-Ange et dînez avec les Médicis au sommet de la Renaissance.",
    quiz_book_dest: 'Réserver cette destination',
    quiz_try_again: 'Recommencer',
    quiz_progress: 'Question',
    // Footer
    footer_tagline:
      "La première agence temporelle au monde pilotée par IA. Voyagez à n'importe quelle époque, vivez l'histoire de l'intérieur.",
    footer_copyright: 'Tous droits temporels réservés.',
    footer_privacy: 'Confidentialité',
    footer_terms: 'Conditions',
    footer_ethics: 'Éthique temporelle',
    footer_col_destinations: 'Destinations',
    footer_col_company: 'Entreprise',
    footer_col_support: 'Assistance',
    footer_safety: 'Protocole de sécurité',
    footer_careers: 'Carrières',
    footer_faq: 'FAQ',
    footer_contact: 'Contact',
    footer_guide: 'Guide du voyageur',
    footer_emergency: "Protocole d'urgence",
    // Chat widget
    chat_header_name: 'CHRONO IA',
    chat_close: 'Fermer le chat',
    chat_open: 'Ouvrir CHRONO IA',
    chat_input_placeholder: 'Posez votre question sur le voyage dans le temps…',
    chat_send: 'Envoyer',
    chat_typing: 'En train d\'écrire…',
    // Destinations page
    page_destinations_badge: '48 époques vérifiées',
    page_destinations_title_1: 'Choisissez votre',
    page_destinations_title_2: 'Destination',
    page_destinations_subtitle:
      "Des forêts préhistoriques aux salons de la Renaissance — chaque époque a été inspectée, certifiée et est prête pour votre arrivée.",
    page_destinations_filter: 'Filtrer :',
    page_destinations_showing: 'Affichage de',
    page_destinations_destinations: 'destinations',
    page_destinations_no_match: 'Aucune destination ne correspond à vos filtres.',
    page_destinations_coming_soon: 'Bientôt disponible',
    page_destinations_coming_soon_title: '45 autres époques débloquées en 2025',
    page_destinations_coming_soon_desc:
      'Rome antique 45 av. J.-C. · Dynastie Ming 1420 · Alunissage 1969 · et plus encore…',
    filter_all_eras: 'Toutes les époques',
    filter_modern: 'Histoire moderne',
    filter_medieval: 'Moyen Âge & Renaissance',
    filter_prehistoric: 'Préhistorique',
    filter_all_levels: 'Tous niveaux',
    filter_beginner: 'Débutant',
    filter_expert: 'Expert',
    dest_page_explore: "Explorer l'époque",
    dest_page_paris_desc:
      "Assistez à la construction de la Tour Eiffel lors de l'Exposition Universelle. Parcourez les boulevards Belle Époque.",
    dest_page_cretaceous_desc:
      "Explorez une jungle primordiale alors que le T-Rex rôde. Témoignez d'éruptions volcaniques. L'expédition préhistorique ultime.",
    dest_page_florence_desc:
      "Visitez l'atelier de Michel-Ange, dînez avec les Médicis et arpentez les rues de la Renaissance.",
    dest_page_paris_era: 'XIXe siècle',
    dest_page_cretaceous_era: 'Il y a 65 millions d'années',
    dest_page_florence_era: 'Renaissance italienne',
    dest_page_paris_vibe: 'Romantique · Culturel · Élégant',
    dest_page_cretaceous_vibe: 'Sauvage · Préhistorique · Dangereux',
    dest_page_florence_vibe: 'Artistique · Intellectuel · Chaleureux',
    dest_page_paris_tags: '1889 ap. J.-C.|Risque faible|Climat tempéré',
    dest_page_cretaceous_tags: '-65M ans|Risque extrême|Tropical',
    dest_page_florence_tags: '1504 ap. J.-C.|Risque faible|Méditerranéen',
    dest_page_beginner: 'Débutant',
    dest_page_expert: 'Expert',
    // Detail page
    detail_about: "À propos de cette époque",
    detail_book: 'Réserver cette ligne temporelle',
    detail_free_cancel: "Annulation gratuite jusqu'à 7 jours avant le départ",
    detail_ai_question: 'Des questions ?',
    detail_ai_hint: 'Interrogez notre CHRONO IA sur cette destination — utilisez le bouton de chat ci-dessous.',
    detail_other_eras: 'Autres époques',
    detail_starting_from: 'À partir de',
    detail_per_traveler: 'par voyageur · tout inclus',
    detail_all_destinations: 'Toutes les destinations',
    detail_gallery: 'Galerie',
    detail_activities: 'Activités immersives',
    detail_what_to_wear: 'Quoi porter',
    detail_safety_tips: 'Conseils de sécurité',
    detail_duration: 'Durée',
    detail_difficulty: 'Difficulté',
    detail_year: 'Année',
    detail_climate: 'Climat',
    detail_risks: 'Risques',
    detail_historical_context: 'Contexte historique',
    detail_back: 'Toutes les destinations',
    detail_monitoring: 'En ligne — Surveillance de 48 époques',
  },
} as const

export type TranslationKey = keyof typeof translations.en

type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'en',
  setLocale: () => {},
  t: (key) => translations.en[key],
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const stored = localStorage.getItem('tta_locale') as Locale | null
    if (stored === 'en' || stored === 'fr') setLocaleState(stored)
  }, [])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    localStorage.setItem('tta_locale', next)
  }, [])

  const t = useCallback(
    (key: TranslationKey) => translations[locale][key] as string,
    [locale]
  )

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
