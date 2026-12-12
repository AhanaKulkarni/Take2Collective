// Take2 Collective - Interactive Scripts
// Supports Marathi / English language toggle, article reading modals,
// hero space switcher, video preview modal, lightbox, newsletter signup,
// and the Interactive Regulation Toolkit.

(function () {
  'use strict';

  // --- Translation Dictionary (Aligned with Notion Copy) ---
  const translations = {
    mr: {
      // Navigation
      'nav.home': 'मुख्यपृष्ठ',
      'nav.about': 'संस्थापकाबद्दल',
      'nav.offerings': 'सेवा व अनुभव',
      'nav.therapy': 'थेरपी',
      'nav.aspirants': 'अ‍ॅस्परंट्स',
      'nav.projects': 'प्रकल्प',
      'nav.resources': 'संसाधने',
      'nav.testimonials': 'प्रतिक्रिया',
      'nav.contact': 'संपर्क',
      'nav.cta': 'संवाद साधा',
      'lang.toggle': 'English',

      // Hero
      'hero.briefline': 'प्रौढ आयुष्याचा प्रवास अधिक जाणीवपूर्वक करण्यासाठी थेरपी, सामायिक जागा आणि विचारपूर्वक केलेले उपक्रम.',
      'hero.script': 'जाणीवपूर्वक जगण्यासाठी',
      'hero.support': 'जाणीव, स्वायत्तता आणि सर्वांगीण कल्याणावर आधारित मानसशास्त्रीय आधार.',
      'hero.explore': 'आमच्या सेवा पहा &rarr;',
      'hero.touch': 'संवाद साधा',
      'hero.kicker': 'टेक २ कलेक्टिव्ह • दैनंदिन जीवनासाठी मानसशास्त्र',
      'hero.title': 'जाणीवपूर्वक जगण्यासाठी, <em>सामायिक जागा.</em>',
      'hero.premise': 'प्रौढत्वाचे (Adulting) कोणतेही मॅन्युअल नसते.',
      'hero.collective': 'टेक २ कलेक्टिव्ह हे विचार, पद्धती, लोक आणि प्रकल्पांना एकत्र आणून एक परिपूर्ण प्रौढ जीवन कसे जगावे याचा शोध घेणारे व्यासपीठ आहे.',
      'hero.btn.spaces': 'आमच्या जागा जाणून घ्या ↓',
      'hero.btn.connect': 'संवाद सुरू करा ↗',
      'hero.tag.therapy': 'वैयक्तिक थेरपी',
      'hero.tag.workshops': 'सामूहिक कार्यशाळा',
      'hero.tag.dance': 'भरतनाट्यम व सोमाटिक्स',
      'hero.tag.aspirants': 'स्पर्धा परीक्षा व मेंदूचे आरोग्य',
      'hero.tag.newsletter': 'मराठी व इंग्रजी वृत्तपत्रिका',

      // Philosophy
      'manifesto.title': 'टेक २ दृष्टिकोन (तत्त्वज्ञान)',
      'manifesto.lead': 'आयुष्य समजून घेणे ही एका वेळेची प्रक्रिया नाही. आपण वाढतो, परिस्थिती बदलते. <em>टेक २ म्हणजे शून्यातून सुरुवात करणे नव्हे, तर अधिक जाणीवेने पुढे चालू ठेवणे.</em>',
      'manifesto.desc': 'हे आपोआप (automatically) जगणे आणि जाणीवपूर्वक (intentionally) जगणे यामधील अंतर आहे: विचार करण्यासाठी, शिकण्यासाठी, जोडण्यासाठी आणि निवडण्यासाठी एक हक्काची जागा.',

      // Offers
      'offers.eyebrow': 'टेक २ काय ऑफर करते',
      'offers.title': 'प्रौढ आयुष्यातील विविध पैलू समजून घेण्यासाठी जागा, अनुभव आणि संसाधने.',
      'offers.lead': 'थांबण्यासाठी, जोडले जाण्यासाठी आणि वाढण्यासाठी चार मार्ग.',
      'offers.caption': 'टेक २ ही नव्याने सुरुवात करण्याची जागा आहे.',
      'home.offer.eyebrow': 'आमच्या सेवा',
      'home.offer.title': 'शोधण्यासाठी,<br>समजून घेण्यासाठी आणि प्रक्रिया करण्यासाठीची जागा.',
      'home.offer.lead': 'एखादी समस्या, प्रश्न, आयुष्यातील बदल किंवा काहीतरी ठीक नसल्याची भावना—यांपासून थेरपीची सुरुवात होऊ शकते.',
      'home.offer.book': 'प्रारंभिक सत्रासाठी नोंदणी करा',
      'home.offer.how': 'हे कसे कार्य करते',
      'offers.01.title': 'थेरपी',
      'offers.01.desc': 'चिंतन, मानसिक आधार आणि विकासासाठी वैयक्तिक जागा.',
      'offers.02.title': 'कार्यशाळा व सामूहिक जागा',
      'offers.02.desc': 'इतरांसोबत शिकण्यासाठी, व्यक्त होण्यासाठी आणि संवाद साधण्यासाठी सामायिक जागा.',
      'offers.03.title': 'प्रकल्प व सहकार्य',
      'offers.03.desc': 'मानसशास्त्र, संशोधन, कलात्मक सराव आणि सहकार्याद्वारे अर्थपूर्ण प्रश्नांचा शोध.',
      'offers.04.title': 'संवाद व संसाधने',
      'offers.04.desc': 'थांबून पुन्हा नव्याने पाहण्यासाठी विचार, कथा आणि दृष्टिकोन.',

      // 5 Segments of Adulting
      'adulting.eyebrow': 'आपण एकत्र काय शोधू शकतो',
      'adulting.title': 'प्रौढत्वाचे पाच पैलू',
      'adulting.note': 'हे कोणतेही साचे (boxes) नाहीत ज्यात तुम्हाला बसायचे आहे. आपले आयुष्य सहसा अशा कप्प्यांमध्ये येत नाही. आपण तुमच्या संपूर्ण संदर्भात याचा शोध घेतो.',
      'adulting.01.name': 'मानसिक स्वास्थ्य व विश्रांती',
      'adulting.01.q': 'मी खरं तर कसा/कशी आहे?',
      'adulting.01.desc': 'तणाव, चिंता, बर्नआउट, भावनांचा अतिरेक, आणि अपराधीपणाशिवाय विश्रांती घेणे.',
      'adulting.02.name': 'स्व-ओळख व मूल्ये',
      'adulting.02.q': 'मी कोण आहे, आणि मी काय बनत आहे?',
      'adulting.02.desc': 'आत्मसन्मान, आत्मविश्वास, समाजाच्या अपेक्षा आणि स्वतःची मूल्ये समजून घेणे.',
      'adulting.03.name': 'नातेसंबंध व संवाद',
      'adulting.03.q': 'माझे स्वतःशी आणि इतरांशी नाते कसे आहे?',
      'adulting.03.desc': 'कौटुंबिक व वैयक्तिक सीमा (boundaries), संवादशैली, मतभेद आणि आपलेपणा.',
      'adulting.04.name': 'जीवनातील स्थित्यंतरे',
      'adulting.04.q': 'जेव्हा आयुष्य बदलते तेव्हा काय होते?',
      'adulting.04.desc': 'कॉलेज ते नोकरी, स्पर्धा परीक्षांचा प्रवास, करिअर बदल, अनिश्चितता आणि आव्हाने.',
      'adulting.05.name': 'आंतरिक विकास व फुलणे',
      'adulting.05.q': 'माझे वाटेल असे आयुष्य घडवणे म्हणजे काय?',
      'adulting.05.desc': 'जीवनाला अर्थ देणे, लवचिकता (resilience), वर्तनातील बदल आणि फुलणे.',

      // Toolkit
      'toolkit.eyebrow': 'सोपे आणि व्यावहारिक मानसशास्त्र',
      'toolkit.title': 'टेक २ रेग्युलेशन टूलकिट',
      'toolkit.lead': 'शरीर आणि मनाला शांत करण्यासाठी काही सोपे, पुरावा-आधारित उपाय जे तुम्ही आत्ताच वापरून पाहू शकता.',

      // Founder
      'founder.eyebrow': 'संस्थापकाबद्दल',
      'founder.title': 'नमस्कार, मी प्रचिती.',
      'founder.lead': 'मी एक समुपदेशन मानसशास्त्रज्ञ (Counselling Psychologist) आहे. मी सेंट झेवियर्स कॉलेज, मुंबई येथून लाइफस्पॅन काउन्सिलिंगमध्ये पदव्युत्तर शिक्षण पूर्ण केले आहे.',
      'founder.q': 'प्रौढ जीवन आपण अधिक जाणीव, स्वायत्तता आणि स्वास्थ्याने कसे जगू शकतो?',
      'founder.threads': 'मानसशास्त्र, यूपीएससी (UPSC) परीक्षेची तयारी, आणि वैयक्तिक वित्त (Personal Finance) या माझ्या स्वतःच्या प्रवासाने या कामातील माझे प्रश्न घडवले आहेत. कामाव्यतिरिक्त: पॉडकास्ट, रोपे आणि कॉफीसोबत शांत सकाळ.',
      'founder.link': 'प्रचितीशी संपर्क साधा →',

      // Newsletter
      'newsletter.eyebrow': 'मासिक संवाद',
      'newsletter.title': 'या महिन्याचे टेक २',
      'newsletter.lead': 'तुमच्या इनबॉक्समध्ये येणारा एक शांत, विचारप्रवर्तक मासिक संवाद. तुमची भाषा आणि आवडीचे विषय निवडा.',
      'newsletter.btn': 'सदस्य व्हा',
      'newsletter.submit': 'सदस्यता घ्या &rarr;'
    },
    en: {
      // Navigation
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.offerings': 'Offerings',
      'nav.therapy': 'Therapy',
      'nav.aspirants': 'Aspirants',
      'nav.projects': 'Projects',
      'nav.resources': 'Resources',
      'nav.testimonials': 'Testimonials',
      'nav.contact': 'Contact',
      'nav.cta': 'Connect',
      'lang.toggle': 'मराठी',

      // Hero
      'hero.briefline': 'Therapy, shared spaces and thoughtful projects for navigating adult life with more awareness.',
      'hero.script': 'Enabling Intentional Living',
      'hero.support': 'Psychological support rooted in awareness, agency and overall wellbeing.',
      'hero.explore': 'Explore Our Offerings &rarr;',
      'hero.touch': 'Get in Touch',
      'hero.kicker': 'TAKE2 COLLECTIVE • PSYCHOLOGY FOR EVERYDAY LIFE',
      'hero.title': 'Creating spaces for <em>intentional living.</em>',
      'hero.premise': 'Adulting doesn’t come with a manual.',
      'hero.collective': 'Take2 Collective brings together ideas, practices, people and projects exploring what it means to navigate, understand and build a wholesome adult life.',
      'hero.btn.spaces': 'Discover our spaces ↓',
      'hero.btn.connect': 'Start a conversation ↗',
      'hero.tag.therapy': 'Personal Therapy',
      'hero.tag.workshops': 'Group Circles',
      'hero.tag.dance': 'Movement & Somatics',
      'hero.tag.aspirants': 'Aspirants & Brain Health',
      'hero.tag.newsletter': 'Bilingual Newsletters',

      // Philosophy
      'manifesto.title': 'The Take Two Approach (Philosophy)',
      'manifesto.lead': 'Figuring life out isn’t a one-time process. We grow. Life changes around us. <em>A Take Two isn’t about starting over. It’s about continuing with greater awareness.</em>',
      'manifesto.desc': 'It’s the space between living automatically and living intentionally: a space to reflect, learn, connect, experiment and choose how we want to live.',

      // Offers
      'offers.eyebrow': 'What Take2 Offers',
      'offers.title': 'Spaces, experiences and resources for navigating the many dimensions of adult life.',
      'offers.lead': 'Four ways to pause, connect and grow.',
      'offers.caption': 'Take2 is a space to begin.',
      'home.offer.eyebrow': 'WHAT WE OFFER',
      'home.offer.title': 'A space to explore,<br>understand &amp; process.',
      'home.offer.lead': 'Therapy can begin with a problem, a question, a transition or simply a feeling that something isn&rsquo;t quite right.',
      'home.offer.book': 'Book your introductory session',
      'home.offer.how': 'How it works',
      'offers.01.title': 'Therapy',
      'offers.01.desc': 'Personal spaces for reflection, psychological support and growth.',
      'offers.02.title': 'Workshops & Group Spaces',
      'offers.02.desc': 'Shared spaces to learn, reflect, connect and explore.',
      'offers.03.title': 'Projects & Collaborations',
      'offers.03.desc': 'Exploring meaningful questions through psychology, research, creative practice and collaboration.',
      'offers.04.title': 'Conversations & Resources',
      'offers.04.desc': 'Ideas, stories and perspectives to pause, think and look again.',

      // 5 Segments of Adulting
      'adulting.eyebrow': 'What We Can Explore Together',
      'adulting.title': '5 Segments of Adulting',
      'adulting.note': 'These aren’t boxes you need to fit into. Our lives rarely come with neatly separated concerns. We explore what is happening for you in the context of your whole experience.',
      'adulting.01.name': 'Wellbeing',
      'adulting.01.q': 'How am I actually doing?',
      'adulting.01.desc': 'Stress · Anxiety · Burnout · Emotional overwhelm · Self-care · Motivation · Performance · Rest.',
      'adulting.02.name': 'Identity',
      'adulting.02.q': 'Who am I, and who am I becoming?',
      'adulting.02.desc': 'Self-worth · Confidence · Values · Beliefs · Purpose · Changing identities · Expectations.',
      'adulting.03.name': 'Relationships',
      'adulting.03.q': 'How do I relate to myself and others?',
      'adulting.03.desc': 'Family · Friendships · Romantic relationships · Boundaries · Communication · Conflict · Belonging.',
      'adulting.04.name': 'Transitions',
      'adulting.04.q': 'What happens when life changes?',
      'adulting.04.desc': 'College → Work · Exams → Uncertainty · Career changes · Breakups · Setbacks · Relocation · Adult roles.',
      'adulting.05.name': 'Growth',
      'adulting.05.q': 'What does it mean to build a life that feels like mine?',
      'adulting.05.desc': 'Meaning · Intentionality · Resilience · Achievement · Choices · Behaviour change · Flourishing.',

      // Toolkit
      'toolkit.eyebrow': 'Practical Psychology',
      'toolkit.title': 'Take2 Regulation Toolkit',
      'toolkit.lead': 'Gentle, somatic and psychological micro-practices you can experience right here in this cozy corner.',

      // Founder
      'founder.eyebrow': 'About the Founder',
      'founder.title': 'Hi, I’m Prachiti.',
      'founder.lead': 'I’m a Counselling Psychologist with a Master’s in Lifespan Counselling from St. Xavier’s College, Mumbai.',
      'founder.q': 'How can we navigate adult life with greater awareness, agency and wellbeing?',
      'founder.threads': 'My own experiences across psychology, UPSC preparation and personal finance have shaped the questions I bring to this work. And outside of work: podcasts, plants and slow mornings with coffee.',
      'founder.link': 'Connect with Prachiti →',

      // Newsletter
      'newsletter.eyebrow': 'Monthly Dialogue',
      'newsletter.title': 'This Month at Take2',
      'newsletter.lead': 'A gentle pause delivered directly to your inbox. Choose your preferred language edition and areas of interest.',
      'newsletter.btn': 'Subscribe',
      'newsletter.submit': 'Subscribe &rarr;'
    }
  };

  // Text that is not already covered by data-i18n keys is translated from
  // the exact English copy that is present in the page source.
  const pageTextTranslations = {
    'Skip to content': 'मुख्य मजकुरी जा',
    'Menu': 'मेनू',
    'Individual Counselling': 'वैयक्तिक समुपदेशन',
    'Groups & Workshops': 'गट व कार्यशाळा',
    'Movement & Wellbeing': 'हालचाल व मानसिक आरोग्य',
    'Community Projects': 'समुदाय प्रकल्प',
    'Resources & Reflections': 'संसाधने व चिंतन',
    'Therapy with Prachiti': 'प्रचितींसोबत थेरपी',
    'A space to explore, understand & process.': 'शोध घेण्यासाठी, समजून घेण्यासाठी आणि प्रक्रिया करण्यासाठीची जागा.',
    "Therapy can begin with a problem, a question, a transition or simply a feeling that something isn't quite right.":
      'थेरपीची सुरुवात समस्येने, प्रश्नाने, बदलाने किंवा काहीतरी बरोबर न वाटणाऱ्या भावना असू शकते.',
    "It can be a space to slow down, make sense of what you're experiencing, understand yourself better, and explore what you want to do next. You don't need to have everything figured out before you begin.":
      'ही मंदावण्याची, तुम्ही काय अनुभवत आहात ते समजून घेण्याची, स्वतःला अधिक चांगल्या प्रकारे ओळखण्याची आणि पुढे काय करू इच्छिता हे शोधण्याची जागा असू शकते. सुरुवात करण्यापूर्वी सर्व काही आधीच ठरवणे गरजेचे नाही.',
    'Book your introductory session': 'पारिचयिक सत्रासाठी नोंदणी करा',
    'How it works': 'हे कसे कार्य करते',
    'In-person (Mumbai)': 'प्रत्यक्ष बैठक (मुंबई)',
    'Online (Pan India + Global NRI / Indian Diaspora)': 'ऑनलाइन (पान इंडिया + जागतिक एनआरआय / भारतीय प्रवासी)',
    'Concerns we can work with.': 'आपण ज्या विषयांवर काम करू शकतो.',
    'Therapeutic Focus': 'थेरपीचा दृष्टीक्षेप',
    'Wellbeing': 'मानसिक आरोग्य',
    'Anxiety & overthinking': 'चिंता आणि अतिचिंतन',
    'Burnout & exhaustion': 'मानसिक थकवा आणि दमणे',
    'Emotional overwhelm': 'भावनिक भार',
    'Self-care & rest': 'स्वयं-जतन आणि विश्रांती',
    'Identity': 'स्व-ओळख',
    'Relationships': 'नातेसंबंध',
    'Transitions': 'आयुष्यातील बदल',
    'Growth': 'विकास',
    'How it works': 'हे कसे कार्य करते',
    'What to expect': 'काय अपेक्षित असू शकते',
    'Fees & session format': 'फी आणि सत्राचा स्वरूप',
    'Common questions': 'वारंवार विचारले जाणारे प्रश्न',
    'Client reflections': 'क्लायंटची अनुभववाणी',
    'Explore our offerings': 'आमच्या सेवा पहा',
    'Start a conversation': 'संवाद सुरू करा',
    'Take2 Projects & Collaborations': 'टेक २ प्रकल्प व सहकार्य',
    'Some questions need more than a therapy room.': 'काही प्रश्नांसाठी थेरपीच्या खोलीपेक्षा अधिक जागा आवश्यक असते.',
    'Explore Initiatives': 'उपक्रम पहा',
    'Propose a Collaboration': 'सहकार्याची सूचना करा',
    'Brain Health × Mental Health': 'मेंदूचे आरोग्य × मानसिक आरोग्य',
    'Bharatanatyam for Mental Health': 'मानसिक आरोग्यासाठी भरतनाट्यम',
    'Beyond the Boards': 'परीक्षांच्या पलीकडे',
    'Know More': 'अधिक जाणून घ्या',
    'Ways we explore': 'आपण ज्या मार्गांनी शोध घेतो',
    'The Bharatanatyam-Mind Link': 'भरतनाट्यम-मनाचे नाते',
    'Flow State': 'वाहण्याची अवस्था',
    'Attention': 'लक्ष',
    'Focus': 'एकाग्रता',
    'Emotional Awareness': 'भावनिक जागरूकता',
    'Expression': 'अभिव्यक्ती',
    'Emotion Regulation': 'भावनिक नियमन',
    'Self-Understanding': 'स्व-समज',
    'Resilience': 'स्थिरता',
    'Resources & Reflections': 'संसाधने व चिंतन',
    'Support when you need it.': 'तुम्हाला गरज असताना आधार.',
    'Emergency / Crisis Support': 'आणीबाणी / संकटकालीन सहाय्य',
    'Emergency Helplines': 'आणीबाणी हेल्पलाइन',
    'Emotion Wheel': 'भावना चक्र',
    'Resources List': 'संसाधनांची यादी',
    'Anxiety Kit': 'चिंता व्यवस्थापन किट',
    'The Take2 Emotion Wheel': 'टेक २ भावना चक्र',
    'Curated Resources': 'निवडक संसाधने',
    'Your Anxiety Regulation Toolkit': 'तुमची चिंता नियमन किट',
    'Connect with Take2': 'टेक २ सोबत संवाद साधा',
    'Start with a conversation.': 'संवादापासून सुरुवात करा.',
    'Looking for therapy?': 'थेरपीची आवश्यकता आहे का?',
    'Want to connect?': 'संवाद साधायचा आहे का?',
    'Want to know what’s coming up?': 'पुढे काय येत आहे ते जाणून घ्यायचे आहे का?',
    'Therapy Inquiry Form': 'थेरपी चौकशी अर्ज',
    'Write to us': 'आम्हाला लिहा',
    'Connect with Prachiti on LinkedIn': 'प्रचितीशी लिंक्डइनवर संपर्क साधा',
    'Follow on Instagram': 'इन्स्टाग्रामवर फॉलो करा',
    'Send a Message': 'संदेश पाठवा',
    'Drop a Note to Take2': 'टेक २ ला संदेश पाठवा',
    'Your Name': 'तुमचे नाव',
    'Email Address': 'ई-मेल पत्ता',
    'What brings you here?': 'तुम्ही येथे का आलात?',
    'Your Message': 'तुमचा संदेश',
    'Send Message': 'संदेश पाठवा',
    'Community & Social Spaces': 'समुदाय व सामाजिक जागा',
    'Our Community Channels': 'आमच्या समुदाय चॅनेल्स',
    'English Channel': 'इंग्रजी चॅनेल',
    'Primarily English': 'प्रामुख्याने इंग्रजी',
    'Professional': 'व्यावसायिक',
    'Explore Channel': 'चॅनेल पहा',
    'Follow on IG': 'इन्स्टाग्रामवर फॉलो करा',
    'Connect on LinkedIn': 'लिंक्डइनवर संपर्क साधा',
    'Stay in the Loop': 'जुळले रहा',
    'The Take2 Newsletter / या महिन्याचे टेक २': 'टेक २ वृत्तपत्रिका / या महिन्याचे टेक २',
    'English Monthly': 'इंग्रजी मासिक',
    'मराठी मासिक आवृत्ती': 'मराठी मासिक आवृत्ती',
    'Both Editions (दोन्ही)': 'दोन्ही आवृत्त्या (दोन्ही)',
    'Subscribe': 'सदस्यता घ्या',
    'Take2 & Aspirants': 'टेक २ व अ‍ॅस्परंट्स',
    'Take2 × Aspirants': 'टेक २ × अ‍ॅस्परंट्स',
    'Aspirants Space': 'अ‍ॅस्परंट्स जागा',
    'Projects & Collaborations': 'प्रकल्प व सहकार्य',
    'Resources & Crisis Support': 'संसाधने व संकटकालीन सहाय्य',
    'A space to explore, understand &': 'शोधण्यासाठी, समजून घेण्यासाठी आणि प्रक्रिया करण्यासाठीची जागा',
    'process.': 'अभिव्यक्त करण्यासाठीची जागा.',
    "You don't need to have everything figured out before you begin.":
      'सुरुवात करण्यापूर्वी सर्व काही आधीच ठरवणे गरजेचे नाही.',
    'My Therapeutic Stance': 'माझी थेरपीची भूमिका',
    'I believe healing and growth are collaborative processes.': 'उपचार आणि वाढ हे सहकार्यात्मक प्रक्रिया आहेत असे माझे मत आहे.',
    'My Practice Core Tenets:': 'माझ्या प्रॅक्टिसचे मूलभूत तत्व:',
    'Trauma-informed': 'आघात-सजग',
    'Queer-affirmative': 'क्विअर-अनुकूल',
    'Strengths-based': 'क्षमता-केंद्रित',
    'Collaborative': 'सहकार्यात्मक',
    'Culturally responsive': 'सांस्कृतिक दृष्टिकोनातून संवेदनशील',
    'Lifespan-informed': 'आयुर्मान-केंद्रित',
    'Your First Steps': 'तुमची पहिली पावले',
    'How it works.': 'हे कसे कार्य करते.',
    'Tell me a little about what brings you here': 'तुम्हाला येथे काय घेऊन आले आहे ते थोडक्यात सांगा',
    'Let’s have a 15-minute introductory call': 'चला, १५-मिनिटांचा परिचयात्मक संवाद करूया',
    'Begin with an initial session': 'प्रारंभिक सत्रापासून सुरुवात करा',
    'Find a rhythm that works for you': 'तुम्हाला जुळणारी नियमितता शोधा',
    'Check in as we go': 'प्रवासात वेळोवेळी पाहणी करा',
    'Good to Know': 'जाणून घेणे उपयुक्त',
    'Frequently Asked Questions': 'वारंवार विचारले जाणारे प्रश्न',
    'Begin a Conversation': 'संवाद सुरू करा',
    'Therapy inquiry form': 'थेरपी चौकशी अर्ज',
    'Perspectives & Reflections': 'दृष्टीकोन व चिंतन',
    'Thoughts of the Therapist': 'थेरपिस्टचे विचार',
    'Client Testimonials': 'क्लायंटची अनुभववाणी',
    'Read Essay': 'लेख वाचा',
    'Navigating the high stakes, gap-year ambiguity, exam burnout, and transitions of civil services, entrance tests, and competitive prep.':
      'स्पर्धा परीक्षांची उच्च धडपड, गॅप वर्षातील अनिश्चितता, परीक्षा थकवा आणि नागरी सेवा, प्रवेश परीक्षा व इतर स्पर्धात्मक तयारीतील बदल यांचा प्रवास.',
    'My own journey through UPSC preparation taught me what it means to live in prolonged uncertainty, deal with mock test despair, and rebuild sustainable daily agency. You are far more than a percentile.':
      'UPSC तयारीतील माझ्या स्वतःच्या प्रवासाने दीर्घकालीन अनिश्चितता, मोक्स्परिक्षांच्या निराशा आणि टिकाऊ दैनंदिन स्वायत्तता पुन्हा कशी उभारायची हे शिकवले. तुम्ही परीक्षेच्या टक्केवारीपेक्षा खूप अधिक आहात.',
    'Reduced Fee Tier:': 'कमी फीची सुविधा:',
    '₹800–₹1000 per session is held specifically for non-working competitive exam aspirants to make mental health support accessible during preparation.':
      'तयारीच्या काळात मानसिक आरोग्याचा आधार उपलब्ध व्हावा म्हणून नोकरी नसलेल्या स्पर्धा परीक्षा अ‍ॅस्परंट्ससाठी प्रति सत्र ₹800–₹1000 शुल्क राखीव आहे.',
    'Mindset in a Competitive World': 'स्पर्धात्मक जगातील मानसिकता',
    'Sustainable Preparation': 'टिकाऊ परीक्षा तयारी',
    'The Basics that Matter': 'महत्त्वाच्या मूलभूत गोष्टी',
    'Managing Environment': 'परिस्थिती व्यवस्थापन',
    'Self-Awareness & Agency': 'स्व-जाणीव व स्वायत्तता',
    'What Next? Life Beyond': 'पुढे काय? परीक्षांच्या पलीकडचे जीवन',
    'Aspirant Journal': 'अ‍ॅस्परंट्सांची नोंद',
    'Writings for the Exam Journey': 'परीक्षा प्रवासासाठी लेख',
    'Aspirant Story': 'अ‍ॅस्परंट्सची कथा',
    'Green zone': 'हरित क्षेत्र',
    'Amber zone': 'पिवळे क्षेत्र',
    'Red zone': 'लाल क्षेत्र',
    '(Score: 0 to 3)': '(गुण: ० ते ३)',
    '(Score: 4 to 8)': '(गुण: ४ ते ८)',
    '(Score: 9 to 10)': '(गुण: ९ ते १०)',
    "I'm relatively okay. I have the capacity to engage.":
      'मी तुलनेने ठीक आहे. मला सहभागासाठी क्षमता आहे.',
    'Your anxiety is increasing. A pause may help before you engage further.':
      'तुमची चिंता वाढत आहे. पुढे सहभागी होण्यापूर्वी थोडा विराम उपयुक्त ठरू शकतो.',
    "I'm extremely overwhelmed. Regulation comes first.":
      'मी अत्यंत भारावलेला/भारावलेली आहे. आधी शांतता व नियमन आवश्यक आहे.',
    'Hide Helplines': 'हेल्पलाइन लपवा',
    'Show Helplines': 'हेल्पलाइन दाखवा',
    'Read Essay': 'लेख वाचा',
    'Psychological Support for Competitive Exam Aspirants.': 'स्पर्धा परीक्षा देणाऱ्या अ‍ॅस्परंट्ससाठी मानसशास्त्रीय आधार.',
    'Book an Aspirant Session': 'अ‍ॅस्परंट सत्रासाठी नोंदणी करा',
    'Explore What We Work With': 'आपण कशावर काम करतो ते पाहा',
    'Preparation Psychology': 'परीक्षा तयारीचे मानसशास्त्र',
    'What We Explore Together': 'आपण एकत्र काय शोधू शकतो',
    'Sustainable Preparation': 'टिकाऊ परीक्षा तयारी',
    'Mindset in a Competitive World': 'स्पर्धात्मक जगातील मानसिकता',
    'The Basics that Matter': 'महत्त्वाच्या मूलभूत गोष्टी',
    'Navigation': 'दालन',
    'Social Hub': 'सामाजिक दालन',
    'Explore': 'पहा',
    'Connect': 'संपर्क',
    'Get in touch': 'संपर्क साधा',
    'Prachiti on LinkedIn': 'प्रचितीचे लिंक्डइन',
    'Psychological support rooted in awareness, agency and wellbeing.': 'जागरूकता, स्वायत्तता आणि मानसिक आरोग्यावर आधारित मानसशास्त्रीय आधार.',
    'Creating spaces for intentional living, with psychology at heart.': 'मानसशास्त्राला मध्यस्थानी ठेवून जाणीवपूर्वक जीवनासाठी जागा निर्माण करणे.',
    '© 2026 Take2 Collective': '© २०२६ टेक २ कलेक्टिव्ह',
    'Home': 'मुख्यपृष्ठ',
    'Therapy': 'थेरपी',
    'Projects': 'प्रकल्प',
    'Resources': 'संसाधने',
    'Testimonials': 'अनुभव',
    'WHAT WE OFFER': 'आमच्या सेवा',
    'What Take2 Offers': 'टेक २च्या सेवा',
    'Spaces, experiences and resources for navigating the many dimensions of adult life.': 'प्रौढ जीवनातील विविध पैलूंचा प्रवास करण्यासाठी जागा, अनुभव आणि संसाधने.',
    'Five ways to pause, connect and grow: tailored for personal, community, and reflective needs.': 'थांबण्यासाठी, जोडले जाण्यासाठी आणि वाढण्यासाठी पाच मार्ग—वैयक्तिक, सामुदायिक आणि चिंतनशील गरजांसाठी.',
    'Personal spaces for reflection, psychological support and self-understanding.': 'चिंतन, मानसशास्त्रीय आधार आणि आत्मसमजासाठी वैयक्तिक जागा.',
    'Learn More': 'अधिक जाणून घ्या',
    'Shared spaces to learn, reflect, connect and explore alongside others.': 'इतरांसोबत शिकण्यासाठी, चिंतन करण्यासाठी, जोडले जाण्यासाठी आणि शोध घेण्यासाठी सामायिक जागा.',
    'Connecting classical dance, rhythm and affective somatics for everyday regulation.': 'दैनंदिन भावनिक नियमनासाठी शास्त्रीय नृत्य, लय आणि भावनिक सोमॅटिक्स यांची सांगड.',
    'Beyond the Boards, exam transitions and community dialogues grounded in lived reality.': 'परीक्षांपलीकडील प्रवास, परीक्षांतील स्थित्यंतरे आणि प्रत्यक्ष अनुभवांवर आधारित सामुदायिक संवाद.',
    'Verified crisis helplines, the Emotion Wheel, and thoughtful essays to pause and return to.': 'पडताळलेल्या संकटकालीन हेल्पलाइन, भावना चक्र आणि थांबून पुन्हा पाहण्यासाठी विचारपूर्वक लिहिलेले लेख.',
    'About the Founder': 'संस्थापकाबद्दल',
    'Hi, I\'m Prachiti.': 'नमस्कार, मी प्रचिती.',
    'I\'m a Counselling Psychologist with a Master\'s in Lifespan Counselling from St. Xavier\'s College, Mumbai.': 'मी समुपदेशन मानसशास्त्रज्ञ असून सेंट झेवियर्स कॉलेज, मुंबई येथून आयुष्यभराच्या समुपदेशन विषयात पदव्युत्तर शिक्षण घेतले आहे.',
    'My work sits at the intersection of': 'माझे काम या विषयांच्या संगमावर आहे:',
    'psychology, everyday life and the questions that come with growing up': 'मानसशास्त्र, दैनंदिन जीवन आणि मोठे होताना निर्माण होणारे प्रश्न',
    ': around identity, relationships, ambition, uncertainty, transitions and the choices we make along the way.': ': स्व-ओळख, नातेसंबंध, आकांक्षा, अनिश्चितता, स्थित्यंतरे आणि या प्रवासात आपण करत असलेल्या निवडी.',
    'Take2 grew from a question I keep returning to:': 'मी वारंवार विचार करत असलेल्या एका प्रश्नातून टेक २ची सुरुवात झाली:',
    '"How can we navigate adult life with greater awareness, agency and wellbeing?"': '“आपण अधिक जाणीव, स्वायत्तता आणि स्वास्थ्याने प्रौढ जीवनाचा प्रवास कसा करू शकतो?”',
    'My own experiences across': 'या क्षेत्रांतील माझे स्वतःचे अनुभव:',
    'psychology, UPSC preparation and personal finance': 'मानसशास्त्र, UPSCची तयारी आणि वैयक्तिक आर्थिक नियोजन',
    'have shaped the questions I bring to this work. Different worlds, but all of them have taught me something about how people make choices, deal with uncertainty, define success and figure out what comes next. Take2 is where these threads come together:': 'यांनी या कामात मी उपस्थित करत असलेल्या प्रश्नांना आकार दिला आहे. ही वेगवेगळी क्षेत्रे असली तरी, माणसे निवडी कशा करतात, अनिश्चिततेला कसे सामोरे जातात, यश कसे ठरवतात आणि पुढे काय हे कसे शोधतात याबद्दल प्रत्येकाने मला काहीतरी शिकवले. या सर्व धाग्यांची टेक २मध्ये सांगड घातली जाते:',
    'with psychology at its heart.': 'ज्याच्या केंद्रस्थानी मानसशास्त्र आहे.',
    'I\'m interested in making psychological ideas and support more accessible, understandable and relevant to everyday life through therapy, workshops, conversations, projects and collaborations.': 'थेरपी, कार्यशाळा, संवाद, प्रकल्प आणि सहकार्याद्वारे मानसशास्त्रीय विचार व आधार अधिक सुलभ, समजण्यास सोपा आणि दैनंदिन जीवनाशी संबंधित करण्याची मला इच्छा आहे.',
    'Outside of work:': 'कामाव्यतिरिक्त:',
    'Beyond work, I\'m usually catching up on podcasts, spending time around plants or enjoying slow mornings with coffee. Always up for a conversation about interesting ideas and new possibilities!': 'कामाव्यतिरिक्त मी सहसा पॉडकास्ट ऐकते, झाडांमध्ये वेळ घालवते किंवा कॉफीसोबत निवांत सकाळचा आनंद घेते. रंजक कल्पना आणि नव्या शक्यतांबद्दल संवाद साधायला मला नेहमी आवडेल!',
    'Connect with Prachiti →': 'प्रचितीशी संवाद साधा →',
    'Explore Therapy Approach': 'थेरपीचा दृष्टिकोन जाणून घ्या',
    'The Take Two Philosophy': 'टेक टूचे तत्त्वज्ञान',
    'Figuring life out isn\'t a one-time process.': 'आयुष्य समजून घेणे ही एकदाच होणारी प्रक्रिया नाही.',
    'We grow. Life changes around us. New experiences ask us to reconsider what we want, what we need, and who we\'re becoming.': 'आपण वाढतो. आपल्या आजूबाजूचे आयुष्य बदलते. नवे अनुभव आपल्याला काय हवे आहे, कशाची गरज आहे आणि आपण कोण बनत आहोत याचा पुन्हा विचार करायला लावतात.',
    'A Take Two isn\'t about starting over. It\'s about continuing with greater awareness.': 'टेक टू म्हणजे पुन्हा सुरुवात करणे नव्हे. अधिक जाणीवेने पुढे चालू ठेवणे होय.',
    'It\'s the space between living automatically and living intentionally: a space to reflect, learn, connect, experiment and choose how we want to live.': 'आपोआप जगणे आणि जाणीवपूर्वक जगणे यांमधली ही जागा आहे—चिंतन, शिकणे, जोडले जाणे, प्रयोग करणे आणि कसे जगायचे हे निवडण्यासाठीची जागा.',
    '"We pause to reconsider what we want, what we need, and who we are becoming."': '“आपल्याला काय हवे आहे, कशाची गरज आहे आणि आपण कोण बनत आहोत याचा पुन्हा विचार करण्यासाठी आपण थांबतो.”',
    'REFLECT': 'चिंतन',
    'LEARN': 'शिका',
    'CONNECT': 'जोडा',
    'EXPERIMENT': 'प्रयोग करा',
    'CHOOSE': 'निवडा',
    'Community Initiatives': 'सामुदायिक उपक्रम',
    'Projects Grounded in Lived Realities': 'प्रत्यक्ष अनुभवांवर आधारित प्रकल्प',
    'Bringing psychology into active dialogue with classical arts, student transitions, cognitive health, and language.': 'मानसशास्त्राचा शास्त्रीय कला, विद्यार्थ्यांची स्थित्यंतरे, संज्ञानात्मक आरोग्य आणि भाषा यांच्याशी सक्रिय संवाद घडवणे.',
    'Brain Health × Mental Health': 'मेंदूचे आरोग्य × मानसिक आरोग्य',
    'Know More →': 'अधिक जाणून घ्या →',
    'Bharatanatyam for Mental Health': 'मानसिक आरोग्यासाठी भरतनाट्यम',
    'Beyond the Boards': 'परीक्षांपलीकडे',
    'View All Projects & Collaborations →': 'सर्व प्रकल्प व सहकार्य पहा →',
    'Tools, Readings & Immediate Support': 'साधने, वाचन आणि तातडीचा आधार',
    'Evidence-based emotional frameworks, 24/7 helplines, and short reflective essays to pause and return to.': 'पुराव्यावर आधारित भावनिक चौकट, २४/७ हेल्पलाइन आणि थांबून पुन्हा पाहण्यासाठी छोटे चिंतनपर लेख.',
    'Emergency Support': 'आणीबाणी सहाय्य',
    'Crisis & Immediate Helplines': 'संकटकालीन व तातडीच्या हेल्पलाइन',
    'Verified, free, 24/7 support lines across India including Tele-MANAS (14416), KIRAN (1800-599-0019), and AASRA.': 'टेली-मानस (१४४१६), किरण (१८००-५९९-००१९) आणि आसरा यांसह भारतभरातील पडताळलेल्या, मोफत, २४/७ सहाय्य सेवा.',
    'Access Verified Helplines →': 'पडताळलेल्या हेल्पलाइन वापरा →',
    'Interactive Tool': 'परस्परसंवादी साधन',
    'The Emotion Wheel': 'भावना चक्र',
    'Move beyond vague distress by pinpointing secondary and tertiary emotional states with granular clarity.': 'दुय्यम आणि तृतीय भावनिक अवस्था स्पष्टपणे ओळखून अस्पष्ट अस्वस्थतेच्या पलीकडे जा.',
    'Explore & Download Wheel →': 'भावना चक्र पहा व डाउनलोड करा →',
    'Reflection Essay • 4 min': 'चिंतनपर लेख • ४ मिनिटे',
    'De-stigmatizing the Pause: Why Rest Precedes Action': 'थांबण्याचा स्वीकार: कृतीपूर्वी विश्रांती का आवश्यक आहे',
    'Why constantly pushing through exhaustion shuts down the prefrontal cortex, and how somatic deceleration restores agency.': 'थकवा असूनही सतत पुढे ढकलल्याने प्रीफ्रंटल कॉर्टेक्सची कार्यक्षमता कशी कमी होते आणि शरीराधारित गती कमी केल्याने स्वायत्तता कशी परत मिळते.',
    'Read Essay →': 'लेख वाचा →',
    'Reflection Essay • 5 min': 'चिंतनपर लेख • ५ मिनिटे',
    'The Silent Grief of the Exam Gap Year': 'परीक्षांच्या गॅप वर्षातील निःशब्द दुःख',
    'Addressing ambiguous loss, study isolation, and decoupling your fundamental worth from exam marksheets.': 'अनिश्चित हानी आणि अभ्यासातील एकटेपणाला सामोरे जाणे, तसेच परीक्षेच्या गुणपत्रिकेपासून स्वतःचे मूलभूत मूल्य वेगळे ओळखणे.',
    'Visit Full Resource Library →': 'संपूर्ण संसाधन संग्रह पहा →',
    'Client Testimonials': 'क्लायंटचे अनुभव',
    '27 F, Freelancer, Canada': '२७ वर्षे, महिला, स्वतंत्र व्यावसायिक, कॅनडा',
    'This was my first time doing therapy consistently and I had a really positive experience. She created a safe space where I felt I could talk about anything. She\'s very easy and fun to talk to, while also being thoughtful, focused and very organised, something I really appreciate.': 'नियमित थेरपी घेण्याची ही माझी पहिलीच वेळ होती आणि अनुभव खूप सकारात्मक होता. तिने अशी सुरक्षित जागा निर्माण केली जिथे मला कोणत्याही विषयावर बोलता येत होते. तिच्याशी बोलणे सहज आणि आनंददायी आहे; त्याचबरोबर ती विचारशील, लक्ष केंद्रित करणारी आणि अतिशय व्यवस्थित आहे—ज्याची मला खूप कदर आहे.',
    'She was open to exploring different therapy approaches based on individual preferences. The 15-minute introductory call before starting was especially helpful in building trust without any commitment.': 'व्यक्तीच्या पसंतीनुसार वेगवेगळे थेरपी दृष्टिकोन शोधण्याची तिची तयारी होती. सुरुवात करण्यापूर्वीचा १५ मिनिटांचा परिचयात्मक कॉल कोणतीही बांधिलकी न ठेवता विश्वास निर्माण करण्यासाठी विशेष उपयुक्त ठरला.',
    'Highly recommend her, she\'s genuinely great at what she does!': 'मी तिची मनापासून शिफारस करते; ती तिच्या कामात खरोखर उत्तम आहे!',
    '22 F, Creative Professional, Mumbai': '२२ वर्षे, महिला, सर्जनशील क्षेत्रातील व्यावसायिक, मुंबई',
    'Felt seen and held after a long time in a way that I really needed. Needed someone who understood the world of competitive exams. She has facilitated my progress in getting out of the slump, navigating the challenges and working my way towards productivity.': 'खूप काळानंतर मला आवश्यक असलेल्या पद्धतीने समजून घेतले गेले आणि आधार मिळाला असे वाटले. स्पर्धा परीक्षांचे जग समजून घेणारी व्यक्ती हवी होती. निराशेतून बाहेर पडणे, आव्हानांचा सामना करणे आणि उत्पादकतेकडे वाटचाल करणे यात तिने मला मदत केली.',
    '25 M, Competitive Exam Aspirant, Mumbai': '२५ वर्षे, पुरुष, स्पर्धा परीक्षा परीक्षार्थी, मुंबई',
    'Work burnout and relationship issues were at their peak when I started my journey with Prachiti. I feel like I am slowly back to finally feeling like myself. The accountability mechanisms, the genuineness with which Prachiti shows up and how collaboratively we work together towards the goals we set have been the game changer.': 'प्रचितीसोबतचा प्रवास सुरू केला तेव्हा कामाचा थकवा आणि नातेसंबंधातील अडचणी शिगेला होत्या. आता हळूहळू पुन्हा स्वतःसारखे वाटू लागले आहे. जबाबदारीची जाणीव करून देणाऱ्या पद्धती, प्रचितीचा प्रामाणिक सहभाग आणि ठरवलेल्या उद्दिष्टांसाठी आम्ही एकत्रितपणे केलेले काम—यांनी मोठा बदल घडवला.',
    '31 F, Fintech Professional, Bangalore': '३१ वर्षे, महिला, फिनटेक व्यावसायिक, बेंगळुरू',
    'From feeling purposeless and lost, dealing with massive anxiety around my identity to actually figuring out both personal and professional things, last 7 months of working with Prachiti has been critical to how I am showing up now. Her non-clinical and empathetic approach, emphasis on sustainable habits, creating safe space to bring up most vulnerable thoughts and feelings has been super helpful.': 'उद्देशहीन आणि हरवल्यासारखे वाटण्यापासून, स्वतःच्या ओळखीबद्दल तीव्र चिंता अनुभवण्यापर्यंत आणि वैयक्तिक व व्यावसायिक बाबी समजून घेण्यापर्यंत—प्रचितीसोबतचे मागील सात महिने आज मी ज्या पद्धतीने आयुष्याला सामोरी जाते त्यासाठी महत्त्वाचे ठरले. तिचा गैर-नैदानिक आणि सहानुभूतीपूर्ण दृष्टिकोन, टिकाऊ सवयींवर भर आणि अतिशय नाजूक विचार व भावना मांडण्यासाठी सुरक्षित जागा निर्माण करणे खूप उपयुक्त ठरले.',
    '24 F, Mental Health Professional, Jaipur': '२४ वर्षे, महिला, मानसिक आरोग्य क्षेत्रातील व्यावसायिक, जयपूर',
    'Monthly Dialogue': 'मासिक संवाद',
    'This Month at Take2 / या महिन्याचे टेक २': 'या महिन्यात टेक २मध्ये',
    'A gentle pause delivered directly to your inbox. Choose your preferred language edition and areas of interest.': 'तुमच्या इनबॉक्समध्ये थेट येणारा एक शांत विराम. तुमची आवडती भाषा आवृत्ती आणि आवडीचे विषय निवडा.',
    '1. Choose your language edition:': '१. वृत्तपत्रिकेची भाषा आवृत्ती निवडा:',
    'English Edition': 'इंग्रजी आवृत्ती',
    'मराठी आवृत्ती (Marathi Edition)': 'मराठी आवृत्ती',
    'Both / दोन्ही': 'दोन्ही',
    '2. Select the themes you care about:': '२. तुमच्या आवडीचे विषय निवडा:',
    'Therapy & Self-reflection': 'थेरपी व आत्मचिंतन',
    'Aspirants & Exam Transitions': 'परीक्षार्थी व परीक्षांतील स्थित्यंतरे',
    'Movement & Bharatanatyam': 'हालचाल व भरतनाट्यम',
    'Upcoming Workshops': 'आगामी कार्यशाळा',
    'Subscribe →': 'सदस्यता घ्या →',
    'We send 1 thoughtful email a month. No spam, ever. Unsubscribe anytime.': 'आम्ही महिन्यातून एक विचारपूर्वक ईमेल पाठवतो. अनावश्यक संदेश नाहीत. तुम्ही कधीही सदस्यता रद्द करू शकता.',
    'Begin Your Take Two': 'तुमची टेक टू सुरू करा',
    'Your next chapter can begin with a conversation.': 'संवादातून तुमच्या आयुष्याचा पुढचा अध्याय सुरू होऊ शकतो.',
    '"Sometimes, all it takes is a little space to begin again."': '“कधीकधी पुन्हा सुरुवात करण्यासाठी थोडीशी जागा पुरेशी असते.”',
    'Whether you are looking for individual therapy, curious about our group workshops, or exploring a collaboration: we would love to hear from you.': 'तुम्ही वैयक्तिक थेरपी शोधत असाल, आमच्या सामूहिक कार्यशाळांबद्दल उत्सुक असाल किंवा सहकार्याचा विचार करत असाल—आम्हाला तुमच्याशी संवाद साधायला आवडेल.',
    'Get in Touch →': 'संवाद साधा →',
    'Book an Introductory Call': 'परिचयात्मक कॉलसाठी वेळ घ्या',
    'Email:': 'ई-मेल:',
    'In-person:': 'प्रत्यक्ष भेट:',
    'Mumbai (Bandra / Dadar)': 'मुंबई (बांद्रा / दादर)',
    'Online:': 'ऑनलाइन:',
    'Pan-India & Global Diaspora': 'संपूर्ण भारत व जागतिक भारतीय समुदाय',
    'Offerings': 'सेवा',
    'Aspirants': 'स्पर्धा परीक्षार्थी',
    'Therapy Inquiry Form': 'थेरपी चौकशी अर्ज',
    'Community & Editions': 'समुदाय व आवृत्त्या',
    'English Monthly Newsletter': 'इंग्रजी मासिक वृत्तपत्रिका',
    'YouTube (Eng + मराठी)': 'YouTube (इंग्रजी + मराठी)',
    'Category': 'विभाग',
    'Read Time': 'वाचन वेळ',
    'Article Title': 'लेखाचे शीर्षक',
    'You don’t need to have everything figured out before you begin.': 'सुरुवात करण्यापूर्वी सर्व काही ठरलेले असणे आवश्यक नाही.',
    'Support for a range of emotional, relational and life concerns in the context of who you are, what you\'re experiencing, and what you\'re moving towards.': 'तुमची ओळख, सध्याचे अनुभव आणि तुम्हाला ज्या दिशेने जायचे आहे त्या संदर्भात भावनिक, नातेसंबंधातील आणि आयुष्यातील विविध प्रश्नांसाठी आधार.',
    'Self-worth & confidence': 'स्वतःचे मूल्य व आत्मविश्वास',
    'Values & purpose': 'मूल्ये व जीवनाचा उद्देश',
    'Changing identities & life roles': 'बदलती ओळख व आयुष्यातील भूमिका',
    'Self-acceptance': 'स्वीकार',
    'Relationship issues': 'नातेसंबंधातील अडचणी',
    'Romantic relationships': 'प्रेमसंबंध',
    'Family dynamics': 'कौटुंबिक नातेसंबंध',
    'Boundaries & communication': 'मर्यादा व संवाद',
    'Academic & career stress': 'शैक्षणिक व करिअरचा ताण',
    'Life changes (e.g. relocation)': 'आयुष्यातील बदल (उदा. स्थलांतर)',
    'Uncertainty & decisions': 'अनिश्चितता व निर्णय',
    'Adjusting to adulthood': 'प्रौढ जीवनाशी जुळवून घेणे',
    'Performance & exams': 'कामगिरी व परीक्षा',
    'Goal clarity & focus': 'उद्दिष्टांची स्पष्टता व एकाग्रता',
    'Resilience & adaptability': 'लवचिकता व जुळवून घेण्याची क्षमता',
    'Meaning & flourishing': 'अर्थपूर्णता व भरभराट',
    'Explore Therapy with Us →': 'आमच्यासोबत थेरपीचा अनुभव घ्या →',
    'Together, we make sense of what is happening, understand the patterns underneath it, and explore ways forward that build on your strengths and values.': 'एकत्रितपणे आपण सध्या काय घडत आहे हे समजून घेतो, त्यामागील पद्धती ओळखतो आणि तुमच्या क्षमता व मूल्यांवर आधारित पुढील मार्ग शोधतो.',
    '(safety, choice & agency)': '(सुरक्षितता, निवड व स्वायत्तता)',
    '(affirming diverse identities)': '(विविध ओळखींचा स्वीकार)',
    '(building on existing resources)': '(उपलब्ध सामर्थ्यांचा आधार)',
    '(working together, not prescribing)': '(एकत्र काम करणे, आदेश न देणे)',
    '(honouring context & identity)': '(संदर्भ व ओळखीचा सन्मान)',
    '(understanding life-stage transitions)': '(आयुष्याच्या टप्प्यांतील बदल समजून घेणे)',
    'A gentle, collaborative rhythm from our first conversation to regular sessions.': 'पहिल्या संवादापासून नियमित सत्रांपर्यंतचा सौम्य, सहकार्यात्मक प्रवास.',
    'Fill out the therapy inquiry form and share whatever feels relevant to your current moment.': 'थेरपी चौकशी अर्ज भरा आणि सध्याच्या परिस्थितीशी संबंधित वाटणारी माहिती सांगा.',
    'A short video call to understand what you’re looking for, feel our communication style, and see if we might be a good fit.': 'तुम्हाला काय हवे आहे हे समजून घेण्यासाठी, संवादाची पद्धत जाणून घेण्यासाठी आणि आपले जुळते का हे पाहण्यासाठी एक छोटा व्हिडिओ कॉल.',
    'We’ll explore what’s happening, what you’d like support with, and what you hope therapy can offer in an unhurried, safe room.': 'काय घडत आहे, कोणत्या बाबतीत आधार हवा आहे आणि थेरपीकडून काय अपेक्षा आहेत याचा आपण निवांत, सुरक्षित जागेत शोध घेऊ.',
    'Sessions are usually 50-60 minutes. Frequency can vary depending on your needs, pacing, and what we’re working on.': 'सत्रे साधारणपणे ५०–६० मिनिटांची असतात. तुमच्या गरजा, गती आणि आपण ज्या विषयांवर काम करत आहोत त्यानुसार सत्रांची वारंवारता बदलू शकते.',
    'Therapy isn’t a fixed path. We’ll pause periodically to reflect on what’s changing and what feels useful next.': 'थेरपीचा मार्ग ठरलेला नसतो. काय बदलत आहे आणि पुढे काय उपयुक्त ठरेल यावर चिंतन करण्यासाठी आपण वेळोवेळी थांबू.',
    'Short essays to demystify therapy, nervous system regulation, boundaries, and lifespan development.': 'थेरपी, मज्जासंस्थेचे नियमन, वैयक्तिक मर्यादा आणि आयुष्यभरातील विकास समजून घेण्यासाठी छोटे लेख.',
    '4 min read': '४ मिनिटे वाचन',
    '3 min read': '३ मिनिटे वाचन',
    '5 min read': '५ मिनिटे वाचन',
    'Why we treat rest as an earned reward rather than a biological requirement, and how polyvagal grounding restores perspective.': 'विश्रांतीला जैविक गरज न मानता कमावलेले बक्षीस का समजले जाते आणि पॉलीव्हेगल ग्राउंडिंगमुळे व्यापक दृष्टी कशी परत मिळते.',
    'From the initial 15-minute introductory call to mapping what feels heavy without pressure or interrogation.': 'सुरुवातीच्या १५ मिनिटांच्या परिचयात्मक कॉलपासून ते कोणताही दबाव किंवा चौकशी न करता मनावरचे ओझे समजून घेण्यापर्यंत.',
    'How collectivistic family conditioning turns boundaries into perceived cruelty, and how to set gentle doors instead of walls.': 'सामूहिकतावादी कौटुंबिक संस्कारांमुळे वैयक्तिक मर्यादा क्रूरपणा वाटू शकतात; भिंतीऐवजी सौम्य दारे कशी ठेवावीत हे यातून समजते.',
    'Lifespan Perspective': 'आयुष्यभराच्या विकासाचा दृष्टिकोन',
    'Navigating Emerging Adulthood, career experimentation, and the dense foundational middle of becoming.': 'उदयोन्मुख प्रौढत्व, करिअरमधील प्रयोग आणि घडत जाण्याच्या महत्त्वाच्या मधल्या टप्प्यातून मार्ग काढणे.',
    'Here you\'ll find answers to common questions about therapy and how we can work together.': 'थेरपी आणि आपण एकत्र कसे काम करू शकतो याबद्दलच्या सामान्य प्रश्नांची उत्तरे येथे मिळतील.',
    '1. What can I expect in the first session?': '१. पहिल्या सत्रात काय अपेक्षित असू शकते?',
    'The first session is about understanding your concerns, history, and goals for therapy. It’s a space for you to share as much as you feel comfortable with, and together, we will outline a therapeutic plan that suits your needs.': 'पहिल्या सत्रात तुमच्या अडचणी, पार्श्वभूमी आणि थेरपीची उद्दिष्टे समजून घेतली जातात. तुम्हाला सोयीचे वाटेल तेवढे सांगण्यासाठी ही जागा आहे; त्यानंतर आपण मिळून तुमच्या गरजांनुसार थेरपीची योजना ठरवू.',
    '2. How do I know if therapy is right for me?': '२. थेरपी माझ्यासाठी योग्य आहे की नाही हे कसे समजेल?',
    'If you’ve been feeling overwhelmed, stuck, or finding it difficult to navigate your thoughts or emotions, therapy can offer a supportive space to work through it. You don’t need to have a diagnosis to seek support. Therapy is for anyone who wants to better understand themselves and improve their overall well-being.': 'तुम्हाला भारावल्यासारखे किंवा अडकून पडल्यासारखे वाटत असेल, किंवा विचार व भावना हाताळणे कठीण जात असेल, तर त्यातून मार्ग काढण्यासाठी थेरपी आधाराची जागा देऊ शकते. आधार घेण्यासाठी निदान असणे आवश्यक नाही. स्वतःला अधिक चांगल्या प्रकारे समजून घेऊन एकंदर स्वास्थ्य सुधारू इच्छिणाऱ्या कोणासाठीही थेरपी आहे.',
    '3. Do you offer online therapy?': '३. तुम्ही ऑनलाइन थेरपी देता का?',
    'Yes, I offer online sessions. This allows flexibility and accessibility, especially if you have a busy schedule or prefer therapy from the comfort of your home.': 'हो, मी ऑनलाइन सत्रे देते. यामुळे वेळेची लवचिकता आणि सहज उपलब्धता मिळते—विशेषतः तुमचे वेळापत्रक व्यस्त असल्यास किंवा घरच्या सोयीने थेरपी घेणे पसंत असल्यास.',
    '4. How long is a session, and how often should I come?': '४. सत्र किती वेळाचे असते आणि किती वेळा यावे?',
    'Sessions typically last': 'सत्रे साधारणपणे',
    '50 to 60 minutes': '५० ते ६० मिनिटांची असतात',
    '. The frequency depends on your needs: some people prefer 1 or 2 sessions weekly, while others may space them out more as they progress.': 'तुमच्या गरजांनुसार सत्रांची वारंवारता ठरते: काही जण आठवड्यातून एक किंवा दोन सत्रे पसंत करतात, तर काही जण प्रगतीनुसार सत्रांमधील अंतर वाढवतात.',
    '5. What are your fees, and do you offer sliding-scale pricing?': '५. तुमची फी किती आहे? आर्थिक परिस्थितीनुसार फीमध्ये बदल करता का?',
    'Individual therapy sessions are typically in the': 'वैयक्तिक थेरपी सत्रांची फी साधारणपणे',
    '₹1200 to ₹1500': '₹१२०० ते ₹१५००',
    'range per session, depending on availability and current capacity.': 'प्रति सत्र इतकी असते; उपलब्धता आणि सध्याच्या क्षमतेनुसार ती बदलू शकते.',
    'A reduced fee of': 'कमी फी',
    '₹800 to ₹1000': '₹८०० ते ₹१०००',
    'is available for competitive exam aspirants who are currently not working.': 'सध्या नोकरी करत नसलेल्या स्पर्धा परीक्षा परीक्षार्थ्यांसाठी उपलब्ध आहे.',
    'For NRI clients, sessions are in the': 'NRI क्लायंटसाठी सत्रांची फी',
    '₹1500 to ₹2000': '₹१५०० ते ₹२०००',
    'range per session.': 'प्रति सत्र इतकी आहे.',
    'I also hold a limited number of sliding-scale slots based on financial need. These are often full, and a short waitlist may apply. If affordability is a concern, you’re welcome to reach out: we can see what might work.': 'आर्थिक गरजेनुसार बदलत्या फीची काही मर्यादित सत्रेही उपलब्ध असतात. ही सत्रे अनेकदा भरलेली असतात आणि प्रतीक्षा यादी लागू शकते. फी परवडण्याची चिंता असल्यास संपर्क साधा; काय शक्य आहे ते आपण पाहू.',
    '6. Is therapy confidential?': '६. थेरपी गोपनीय असते का?',
    'Yes, therapy is strictly confidential. The only exceptions include situations where there is a risk of serious harm to yourself or others, when disclosure is required by law (such as a court order), or when I seek professional supervision. In cases of supervision, any information shared is de-identified to protect your privacy.': 'हो, थेरपी पूर्णपणे गोपनीय असते. स्वतःला किंवा इतरांना गंभीर इजा होण्याचा धोका असल्यास, कायद्याने माहिती देणे आवश्यक असल्यास (उदा. न्यायालयाचा आदेश) किंवा मी व्यावसायिक मार्गदर्शन घेत असल्यास याला अपवाद असू शकतात. मार्गदर्शनाच्या वेळी तुमची गोपनीयता जपण्यासाठी माहितीमधून ओळख पटवणारे तपशील काढले जातात.',
    'Confidentiality and its limits are discussed in detail during our first session and are also clearly outlined in the informed consent and therapy agreement shared before we begin working together.': 'गोपनीयता आणि तिच्या मर्यादांबद्दल पहिल्या सत्रात सविस्तर चर्चा केली जाते. एकत्र काम सुरू करण्यापूर्वी दिलेल्या माहितीपूर्ण संमतीपत्रात आणि थेरपी करारातही हे स्पष्ट केलेले असते.',
    '7. Can I stop therapy anytime?': '७. मी कधीही थेरपी थांबवू शकतो/शकते का?',
    'Absolutely. Therapy is voluntary, and you can decide when to pause or end it. We can also have a closing session to review progress and discuss ways to maintain your well-being moving forward.': 'नक्कीच. थेरपी ऐच्छिक आहे; ती कधी थांबवायची किंवा संपवायची हे तुम्ही ठरवू शकता. प्रगतीचा आढावा घेण्यासाठी आणि पुढे स्वास्थ्य टिकवण्याच्या मार्गांवर चर्चा करण्यासाठी आपण समारोपाचे सत्रही घेऊ शकतो.',
    '8. What issues do you specialize in?': '८. तुम्ही कोणत्या समस्यांवर विशेष काम करता?',
    'As a counselling psychologist, I work with individuals navigating a wide range of emotional, psychological, and life challenges. My practice is open to anyone seeking support.': 'समुपदेशन मानसशास्त्रज्ञ म्हणून मी विविध भावनिक, मानसशास्त्रीय आणि जीवनातील आव्हानांना सामोरे जाणाऱ्या व्यक्तींसोबत काम करते. आधार शोधणाऱ्या कोणासाठीही माझी सेवा खुली आहे.',
    'Currently, I work with concerns such as': 'सध्या मी यांसारख्या विषयांवर काम करते:',
    'stress, anxiety, depression, burnout, life transitions, and relationship challenges.': 'ताण, चिंता, नैराश्य, मानसिक थकवा, आयुष्यातील स्थित्यंतरे आणि नातेसंबंधातील आव्हाने.',
    'I also work closely with': 'मी यांच्यासोबतही जवळून काम करते:',
    'competitive exam aspirants': 'स्पर्धा परीक्षा परीक्षार्थी',
    ': supporting both those who are looking to build a more sustainable and structured preparation routine, improve efficiency and productivity, and enhance overall well-being, as well as those experiencing burnout, anxiety, lowered self-esteem, and the emotional toll that often comes with long-term preparation.': ': अधिक टिकाऊ आणि सुव्यवस्थित अभ्यासाची दिनचर्या तयार करू इच्छिणे, कार्यक्षमता व उत्पादकता सुधारणे आणि एकंदर स्वास्थ्य वाढवणे, तसेच मानसिक थकवा, चिंता, कमी आत्मसन्मान आणि दीर्घ तयारीमुळे येणारा भावनिक ताण अनुभवणे—या सर्व बाबींमध्ये आधार.',
    'If you’re unsure whether I’m the right fit, you’re welcome to book a 15-minute consultation to discuss your needs.': 'मी तुमच्यासाठी योग्य आहे की नाही याबद्दल खात्री नसल्यास, तुमच्या गरजांवर चर्चा करण्यासाठी १५ मिनिटांची सल्लामसलत ठरवू शकता.',
    '9. What should I do if I need urgent support?': '९. तातडीच्या आधाराची गरज असल्यास मी काय करावे?',
    'I am not a crisis counselor. If you are in immediate distress or facing a crisis, please reach out to a crisis helpline or emergency services in your area. (Check out the verified emergency list on our': 'मी संकटसमुपदेशक नाही. तुम्ही तातडीच्या त्रासात असाल किंवा संकटाचा सामना करत असाल, तर कृपया तुमच्या परिसरातील संकटकालीन हेल्पलाइन किंवा आपत्कालीन सेवेशी संपर्क साधा. (आमची पडताळलेली आपत्कालीन यादी पहा:',
    'Resources page': 'संसाधने पृष्ठ',
    'Book your introductory session.': 'तुमचे परिचयात्मक सत्र बुक करा.',
    'Share a little about what brings you here. We’ll follow up to schedule a free 15-minute video call.': 'तुम्हाला येथे काय घेऊन आले आहे ते थोडक्यात सांगा. मोफत १५ मिनिटांचा व्हिडिओ कॉल ठरवण्यासाठी आम्ही तुमच्याशी संपर्क करू.',
    'Take2 Projects & Collaborations': 'टेक २ प्रकल्प व सहकार्य',
    'Some questions need more than a therapy room.': 'काही प्रश्नांसाठी थेरपीच्या खोलीपेक्षा अधिक जागा आवश्यक असते.',
    'Take2 projects create spaces to explore them through psychology, creativity, research and collaboration.': 'मानसशास्त्र, सर्जनशीलता, संशोधन आणि सहकार्याद्वारे प्रश्नांचा शोध घेण्यासाठी टेक २चे प्रकल्प जागा निर्माण करतात.',
    'Classical dance, school and board transitions, cognitive brain health, and multilingual realities, connecting psychological science with lived everyday experiences.': 'शास्त्रीय नृत्य, शाळा व बोर्ड परीक्षांतील स्थित्यंतरे, मेंदूचे संज्ञानात्मक आरोग्य आणि बहुभाषिक वास्तव—मानसशास्त्रीय विज्ञानाचा दैनंदिन अनुभवांशी संबंध जोडणारे विषय.',
    'Explore Initiatives ↓': 'उपक्रम पहा ↓',
    'Propose a Collaboration ↗': 'सहकार्य सुचवा ↗',
    'PROJECT 01': 'प्रकल्प ०१',
    'Using the lived experience of training in Bharatanatyam to understand, explore and work with mental health through a range of workshops, modules and group experiences.': 'भरतनाट्यमच्या प्रशिक्षणातील प्रत्यक्ष अनुभवाचा उपयोग करून विविध कार्यशाळा, अभ्यासक्रम आणि सामूहिक अनुभवांद्वारे मानसिक आरोग्य समजून घेणे, त्याचा शोध घेणे आणि त्यावर काम करणे.',
    'Ways we explore': 'आपण ज्या मार्गांनी शोध घेतो',
    'The Bharatanatyam-Mind Link': 'भरतनाट्यम आणि मन यांचा संबंध',
    'Recognising the psychological strengths that dance training already helps cultivate.': 'नृत्य प्रशिक्षणामुळे आधीपासून विकसित होणाऱ्या मानसशास्त्रीय क्षमता ओळखणे.',
    'Exploring Psychological Concepts Through Dance': 'नृत्याद्वारे मानसशास्त्रीय संकल्पनांचा शोध',
    'Going deeper into psychological themes through dance-based experiences, with age-appropriate approaches.': 'वयोगटाला अनुरूप पद्धतीने नृत्याधारित अनुभवांमधून मानसशास्त्रीय विषयांचा सखोल शोध घेणे.',
    'Working with Real-Life Challenges': 'वास्तविक जीवनातील आव्हानांवर काम',
    'Using dance and movement as a resource to navigate the mental health challenges that show up in everyday life.': 'दैनंदिन जीवनात समोर येणाऱ्या मानसिक आरोग्याच्या आव्हानांना सामोरे जाण्यासाठी नृत्य आणि हालचालींचा आधार म्हणून उपयोग करणे.',
    'Stress & Anxiety': 'ताण व चिंता',
    'Self-Doubt': 'स्वतःबद्दलची शंका',
    'Performance Pressure': 'कामगिरीचा दबाव',
    'Emotional Balance': 'भावनिक संतुलन',
    'thematic, experiential sessions': 'विषयाधारित, अनुभवात्मक सत्रे',
    'structured, multi-session explorations': 'रचनाबद्ध, अनेक सत्रांमध्ये होणारा शोध',
    'for dance communities, schools, & institutions': 'नृत्य समुदाय, शाळा आणि संस्थांसाठी',
    'where relevant, within therapy spaces': 'योग्य तेथे, थेरपीच्या जागेत',
    'Read Reflective Article: Rhythm & Grounding in Dance →': 'चिंतनपर लेख वाचा: नृत्यातील लय व स्थिरता →',
    'PROJECT 02': 'प्रकल्प ०२',
    'Supporting students, parents and educators through the board examination journey and the transitions beyond.': 'बोर्ड परीक्षांच्या प्रवासात आणि त्यापुढील स्थित्यंतरांमध्ये विद्यार्थी, पालक आणि शिक्षकांना आधार देणे.',
    'Board examinations are more than an academic milestone. They bring with them competition, performance pressure, expectations, uncertainty and significant changes for students and their families.': 'बोर्ड परीक्षा हा केवळ शैक्षणिक टप्पा नाही. त्यासोबत स्पर्धा, कामगिरीचा दबाव, अपेक्षा, अनिश्चितता आणि विद्यार्थी व त्यांच्या कुटुंबांसाठी महत्त्वाचे बदल येतात.',
    'Beyond the Boards is an initiative by Take 2 Collective exploring the psychological side of this journey. It brings together themes from psychology, learning and everyday life to help students develop a more sustainable approach to preparation, while enabling parents and educators to offer meaningful support.': 'परीक्षांपलीकडे हा टेक २ कलेक्टिव्हचा या प्रवासातील मानसशास्त्रीय पैलूंचा शोध घेणारा उपक्रम आहे. विद्यार्थ्यांना अधिक टिकाऊ तयारीची पद्धत विकसित करण्यात मदत करण्यासाठी आणि पालक व शिक्षकांना अर्थपूर्ण आधार देता यावा यासाठी तो मानसशास्त्र, शिक्षण आणि दैनंदिन जीवनातील विषय एकत्र आणतो.',
    'THE INITIATIVE EXPLORES': 'या उपक्रमात शोधले जाणारे विषय',
    'Mindset and performance': 'मानसिकता आणि कामगिरी',
    'Shifting the focus from comparison and outcomes towards process, efficiency and consistent effort.': 'तुलना आणि निकालांऐवजी प्रक्रिया, कार्यक्षमता आणि सातत्यपूर्ण प्रयत्नांवर लक्ष केंद्रित करणे.',
    'Sustainable preparation': 'टिकाऊ तयारी',
    'Understanding the role of sleep, movement, rest, planning and realistic routines in learning.': 'शिकण्यात झोप, हालचाल, विश्रांती, नियोजन आणि वास्तववादी दिनचर्येची भूमिका समजून घेणे.',
    'Emotional awareness and regulation': 'भावनिक जाणीव आणि नियमन',
    'Recognising academic stress, managing information overload and developing ways to decompress and recover.': 'शैक्षणिक ताण ओळखणे, माहितीच्या अतिभाराचे व्यवस्थापन करणे आणि ताण कमी करून पूर्ववत होण्याचे मार्ग विकसित करणे.',
    'Self-awareness and agency': 'स्व-जाणीव आणि स्वायत्तता',
    'Building the ability to assess, plan, execute, reflect and adapt one\'s approach to preparation.': 'तयारीच्या पद्धतीचे मूल्यमापन, नियोजन, अंमलबजावणी, चिंतन आणि आवश्यक बदल करण्याची क्षमता विकसित करणे.',
    'Life beyond examinations': 'परीक्षांपलीकडील जीवन',
    'Navigating academic choices, uncertainty and the many possibilities that follow Class 10 and Class 12.': 'दहावी आणि बारावीनंतरच्या शैक्षणिक निवडी, अनिश्चितता आणि अनेक शक्यतांमधून मार्ग काढणे.',
    'The initiative is delivered through thematic workshops, multi-session modules and group engagements designed for students, parents and educators.': 'विद्यार्थी, पालक आणि शिक्षकांसाठी तयार केलेल्या विषयाधारित कार्यशाळा, अनेक सत्रांचे अभ्यासक्रम आणि सामूहिक उपक्रमांद्वारे हा उपक्रम राबवला जातो.',
    'The larger intention is to make this journey about more than examination results: to help young people develop skills they can carry into the many transitions and challenges that lie ahead.': 'परीक्षेच्या निकालांपलीकडे या प्रवासाला अर्थ देणे हा व्यापक हेतू आहे: पुढील अनेक स्थित्यंतरे आणि आव्हानांसाठी उपयोगी कौशल्ये तरुणांना विकसित करता यावीत.',
    'PROJECT 03': 'प्रकल्प ०३',
    'PROJECT 04': 'प्रकल्प ०४',
    'Bhasha & Beyond': 'भाषा आणि त्यापलीकडे',
    'Language, academic achievement & self-worth.': 'भाषा, शैक्षणिक यश आणि आत्ममूल्य.',
    'An awareness and psychoeducation programme for': 'जागरूकता आणि मानसशिक्षणाचा कार्यक्रम',
    '14–18-year-olds': '१४–१८ वर्षांच्या किशोरवयीन मुलांसाठी',
    'exploring how academic achievement, language and self-worth can become intertwined.': 'शैक्षणिक यश, भाषा आणि आत्ममूल्य यांचा एकमेकांशी कसा संबंध जोडला जाऊ शकतो याचा शोध घेणारा.',
    'For students whose mother tongue differs from the primary language of academic instruction, the programme creates space to recognize language as a': 'ज्या विद्यार्थ्यांची मातृभाषा शिक्षणाच्या प्रमुख भाषेपेक्षा वेगळी आहे, त्यांच्यासाठी हा कार्यक्रम भाषा अशी पाहण्याची जागा निर्माण करतो जी',
    'medium for learning, not a measure of ability or intelligence.': 'शिकण्याचे माध्यम आहे, क्षमता किंवा बुद्धिमत्तेचे मोजमाप नाही.',
    'It helps young people untangle their self-worth from marks, grades, or language proficiency, building authentic self-trust.': 'गुण, श्रेणी किंवा भाषेतील प्रावीण्य यांपासून आत्ममूल्य वेगळे ओळखून प्रामाणिक आत्मविश्वास निर्माण करण्यास हा उपक्रम तरुणांना मदत करतो.',
    'Host Bhasha & Beyond at Your Institution →': 'तुमच्या संस्थेत भाषा आणि त्यापलीकडे कार्यक्रम आयोजित करा →',
    'Visual Moments': 'दृश्य क्षणचित्रे',
    'Workshops & Collective Spaces in Action': 'कार्यरत कार्यशाळा व सामूहिक जागा',
    'Moments from our interactive workshops, somatic explorations, and collaborative discussions.': 'आमच्या संवादात्मक कार्यशाळा, शरीराधारित शोध आणि सहकार्यात्मक चर्चांमधील क्षण.',
    'Bharatanatyam & Regulation ↗': 'भरतनाट्यम व नियमन ↗',
    'Adulting Circle Gathering ↗': 'प्रौढत्वावरील गट संवाद ↗',
    'Aspirant Support Space ↗': 'परीक्षार्थी सहाय्य जागा ↗',
    'Brain Health Longevity ↗': 'मेंदूचे आरोग्य व दीर्घायुष्य ↗',
    'Have an idea to explore together?': 'एकत्र शोध घेण्यासाठी काही कल्पना आहे का?',
    'Whether you are an educational institution, classical arts organisation, healthcare specialist, or youth collective, we welcome thoughtful partnerships.': 'तुम्ही शैक्षणिक संस्था, शास्त्रीय कला संस्था, आरोग्यसेवा तज्ज्ञ किंवा युवक समूह असाल—विचारपूर्वक सहकार्याचे आम्ही स्वागत करतो.',
    'Get in touch': 'संपर्क साधा',
    'A collection of verified 24/7 emergency helplines and reflective emotional tools for everyday life.': 'दैनंदिन जीवनासाठी पडताळलेल्या २४/७ आपत्कालीन हेल्पलाइन आणि भावनिक चिंतनाची साधने यांचा संग्रह.',
    'Please note that Take2 Collective does not provide acute crisis or medical emergency support. For immediate assistance, please use the free verified helplines below.': 'कृपया लक्षात घ्या की टेक २ कलेक्टिव्ह तातडीच्या संकटात किंवा वैद्यकीय आणीबाणीत सहाय्य देत नाही. त्वरित मदतीसाठी खालील पडताळलेल्या मोफत हेल्पलाइनचा वापर करा.',
    'IMMEDIATE HELPLINES · 24/7 SUPPORT': 'तातडीच्या हेल्पलाइन · २४/७ सहाय्य',
    'Free, confidential, round-the-clock psychological support across India. Click to view verified national contacts.': 'भारतभर मोफत, गोपनीय आणि चोवीस तास मानसशास्त्रीय आधार. पडताळलेले राष्ट्रीय संपर्क पाहण्यासाठी क्लिक करा.',
    'Government of India · 24/7': 'भारत सरकार · २४/७',
    'Tele-MANAS': 'टेली-मानस',
    'National Tele Mental Health Programme offering free, confidential 24/7 support in over 20 languages across all Indian states and Union Territories.': 'राष्ट्रीय टेली मानसिक आरोग्य कार्यक्रम भारतातील सर्व राज्ये आणि केंद्रशासित प्रदेशांमध्ये २० हून अधिक भाषांत मोफत, गोपनीय २४/७ सहाय्य देतो.',
    'Call 14416 (Toll-Free)': '१४४१६ वर कॉल करा (टोल-फ्री)',
    'Govt. Dept. of Empowerment · 24/7': 'सक्षमीकरण विभाग · २४/७',
    'KIRAN Helpline': 'किरण हेल्पलाइन',
    '24/7 mental health rehabilitation helpline launched by the Ministry of Social Justice and Empowerment, serving individuals across 13 Indian languages.': 'सामाजिक न्याय आणि सक्षमीकरण मंत्रालयाने सुरू केलेली मानसिक आरोग्य पुनर्वसन हेल्पलाइन; १३ भारतीय भाषांमध्ये २४/७ सेवा.',
    'Call 1800-599-0019 (Toll-Free)': '१८००-५९९-००१९ वर कॉल करा (टोल-फ्री)',
    'Crisis Intervention · 24/7': 'संकटकालीन हस्तक्षेप · २४/७',
    'Vandrevala Foundation': 'वंद्रेवाला फाउंडेशन',
    'Round-the-clock free mental health crisis helpline offering compassionate, confidential emotional support and professional tele-counselling.': 'सहानुभूतीपूर्ण, गोपनीय भावनिक आधार आणि व्यावसायिक दूरध्वनी समुपदेशन देणारी मोफत मानसिक आरोग्य संकटकालीन हेल्पलाइन.',
    'Suicide Prevention · 24/7': 'आत्महत्या प्रतिबंध · २४/७',
    'AASRA': 'आसरा',
    'Confidential active listening, emotional de-escalation, and non-judgmental crisis support for individuals going through deep distress or feeling suicidal.': 'तीव्र त्रासातून जाणाऱ्या किंवा आत्महत्येचे विचार येणाऱ्या व्यक्तींना गोपनीयपणे ऐकून घेणे, भावनिक ताण कमी करणे आणि कोणताही न्याय न करता संकटकालीन आधार देणे.',
    'Call +91 98204 66726': '+९१ ९८२०४ ६६७२६ वर कॉल करा',
    'EMOTIONAL LITERACY': 'भावनिक साक्षरता',
    'Naming what you feel with greater precision helps untangle overwhelm into actionable self-understanding.': 'तुम्हाला काय वाटते याला नेमके नाव दिल्याने भारावलेपणाचे कृतीयोग्य आत्मसमजात रूपांतर होण्यास मदत होते.',
    'How and When to Use It': 'हे कसे आणि केव्हा वापरावे',
    'Moving from vague distress to emotional clarity': 'अस्पष्ट अस्वस्थतेकडून भावनिक स्पष्टतेकडे',
    'Often when we feel overwhelmed, our emotions feel like a heavy, ambiguous cloud. We might say': 'अनेकदा भारावून गेल्यावर आपल्या भावना जड, अस्पष्ट ढगासारख्या वाटतात. आपण असे म्हणू शकतो:',
    '“I feel stressed”': '“मला तणाव जाणवतो.”',
    '“I’m angry”': '“मला राग आला आहे.”',
    ', or': ', किंवा',
    '“I feel down”': '“मला खिन्न वाटते.”',
    'Underneath those surface labels often lie much more nuanced feelings: perhaps not just anger, but feeling': 'या वरवरच्या शब्दांखाली अधिक सूक्ष्म भावना असू शकतात: कदाचित केवळ राग नव्हे, तर असे वाटणे:',
    'dismissed, envious, or insecure': 'दुर्लक्षित, मत्सरी किंवा असुरक्षित',
    '; not just fear, but feeling': '; केवळ भीती नव्हे, तर असे वाटणे:',
    'trapped or inadequate': 'अडकलेले किंवा अपुरे',
    '; not just sadness, but feeling': '; केवळ दुःख नव्हे, तर असे वाटणे:',
    'unwelcome or exhausted': 'अवांछित किंवा थकलेले',
    'A simple 3-step check-in:': 'स्वतःची विचारपूस करण्याच्या तीन सोप्या पायऱ्या:',
    'Start in the center ring with the core feeling closest to your experience.': 'तुमच्या अनुभवाशी सर्वाधिक जुळणारी मूलभूत भावना मध्यवर्ती वर्तुळात शोधा.',
    'Move outward to see which secondary and tertiary words resonate more specifically.': 'बाहेरील वर्तुळांकडे जात दुय्यम आणि तृतीय भावना अधिक नेमकेपणाने ओळखा.',
    'Ask:': 'स्वतःला विचारा:',
    '“What is this feeling asking for?”': '“या भावनेला कशाची गरज आहे?”',
    '(Rest, boundaries, reassurance, or connection).': '(विश्रांती, मर्यादा, आश्वासन किंवा जोडलेपणा.)',
    'Download High-Res Emotion Wheel ↓': 'उच्च गुणवत्तेचे भावना चक्र डाउनलोड करा ↓',
    'Enlarge View ↗': 'मोठ्या आकारात पहा ↗',
    'CURATED LIBRARY': 'निवडक संसाधन संग्रह',
    'Podcasts': 'पॉडकास्ट',
    'Curated list coming soon': 'निवडक यादी लवकरच उपलब्ध होईल',
    'Articles': 'लेख',
    'Movies / Series': 'चित्रपट / मालिका',
    'PRACTICAL REGULATION TOOLKIT': 'व्यावहारिक नियमन साधनपेटी',
    'My Anxiety Regulation Kit': 'माझी चिंता नियमन साधनपेटी',
    'The goal isn’t to eliminate anxiety. It’s to learn how to respond to it.': 'चिंता पूर्णपणे नाहीशी करणे हा उद्देश नाही. तिला कसा प्रतिसाद द्यायचा हे शिकणे महत्त्वाचे आहे.',
    'Anxiety is a normal human response. Sometimes it feels manageable; at other times, it can feel overwhelming. This toolkit helps you recognise what you’re experiencing, understand the intensity of your anxiety and identify strategies that might help in that moment.': 'चिंता ही मानवी स्वाभाविक प्रतिक्रिया आहे. कधी ती हाताळण्याजोगी वाटते, तर कधी भारावून टाकू शकते. या साधनपेटीमुळे तुम्ही काय अनुभवत आहात हे ओळखणे, चिंतेची तीव्रता समजून घेणे आणि त्या क्षणी उपयुक्त ठरू शकणाऱ्या पद्धती शोधणे शक्य होते.',
    '(Shared as a psychoeducational resource for reflection and self-regulation. Not an exclusive Take2 Collective copyright.)': '(चिंतन आणि स्व-नियमनासाठी मानसशैक्षणिक साधन म्हणून सामायिक. हे टेक २ कलेक्टिव्हचे विशेष कॉपीराइट साहित्य नाही.)',
    'A few things to remember:': 'लक्षात ठेवण्यासारख्या काही गोष्टी:',
    'You don’t have to bring your anxiety down to zero.': 'चिंता पूर्णपणे शून्यावर आणणे आवश्यक नाही.',
    'You don’t need to feel completely calm to get through a situation.': 'एखाद्या परिस्थितीतून मार्ग काढण्यासाठी पूर्ण शांत वाटणे गरजेचे नाही.',
    'Moving from a 9 to a 6 is progress. Moving from a 6 to a 4 is progress too.': '९ वरून ६ पर्यंत येणे ही प्रगती आहे. ६ वरून ४ पर्यंत येणेही प्रगतीच आहे.',
    'You’re building your capacity to experience anxiety without being consumed by it.': 'चिंतेने पूर्णपणे व्यापून न जाता तिचा अनुभव घेण्याची क्षमता तुम्ही विकसित करत आहात.',
    'Step 1': 'पायरी १',
    'Check in': 'स्वतःची विचारपूस करा',
    'Step 2': 'पायरी २',
    'Find your zone': 'तुमची अवस्था ओळखा',
    'Step 3': 'पायरी ३',
    'Check in again': 'पुन्हा स्वतःची विचारपूस करा',
    'Step 4': 'पायरी ४',
    'Take this reminder with you': 'ही आठवण सोबत ठेवा',
    'Step 1 · Check in with yourself': 'पायरी १ · स्वतःची विचारपूस करा',
    'On a scale of 0–10, how anxious are you feeling right now?': '० ते १० च्या मोजपट्टीवर, आत्ता तुम्हाला किती चिंता जाणवते?',
    '0 · Calm': '० · शांत',
    '5 · Uncomfortable': '५ · अस्वस्थ',
    '10 · Extremely overwhelmed': '१० · अत्यंत भारावलेले',
    'This is an estimate, not a test. You don’t need to get the number exactly right.': 'हा अंदाज आहे, परीक्षा नाही. अचूक आकडा सांगण्याची गरज नाही.',
    'View full scale descriptions ↓': 'मोजपट्टीचे संपूर्ण वर्णन पहा ↓',
    'Calm and comfortable': 'शांत आणि आरामदायी',
    'Some anxiety, but manageable': 'थोडी चिंता, पण हाताळण्याजोगी',
    'Uncomfortable; thoughts and physical sensations becoming noticeable': 'अस्वस्थ; विचार आणि शारीरिक संवेदना जाणवू लागतात',
    'Overwhelmed; difficult to focus or think clearly': 'भारावलेले; लक्ष केंद्रित करणे किंवा स्पष्ट विचार करणे कठीण',
    'Extremely overwhelmed; difficult to process, communicate or make decisions': 'अत्यंत भारावलेले; समजून घेणे, संवाद साधणे किंवा निर्णय घेणे कठीण',
    'Step 2 · Find your zone': 'पायरी २ · तुमची अवस्था ओळखा',
    'Strategies matched to your anxiety level': 'चिंतेच्या पातळीनुसार उपाय',
    'Choose the section that reflects where you are right now. Regulation comes before problem-solving.': 'तुमची सध्याची अवस्था दर्शवणारा विभाग निवडा. समस्या सोडवण्यापूर्वी नियमन महत्त्वाचे आहे.',
    '01 · GREEN ZONE': '०१ · हिरवा विभाग',
    'I’m relatively okay. I have the capacity to engage.': 'मी तुलनेने ठीक आहे. सहभागी होण्याची क्षमता माझ्यात आहे.',
    'Focus: Maintain regulation and build awareness.': 'लक्ष: नियमन टिकवणे आणि जाणीव विकसित करणे.',
    'Score: 0–3': 'गुण: ०–३',
    'What might help:': 'काय मदत करू शकते:',
    'Stay connected to your routine:': 'तुमच्या दिनचर्येशी जोडलेले रहा:',
    'regular meals, sleep, movement and everyday activities.': 'नियमित जेवण, झोप, हालचाल आणि दैनंदिन कामे.',
    'Understand your thoughts:': 'तुमचे विचार समजून घ्या:',
    'notice what’s making you anxious. Is it happening now, or are you anticipating something?': 'कशामुळे चिंता होते ते लक्षात घ्या. ते आत्ता घडत आहे की तुम्ही एखाद्या गोष्टीची अपेक्षा करत आहात?',
    'Take small steps towards discomfort:': 'अस्वस्थतेच्या दिशेने छोटी पावले टाका:',
    'gently approach something you’ve been avoiding.': 'तुम्ही टाळत असलेल्या गोष्टीकडे हळुवारपणे वळा.',
    'Engage your attention:': 'लक्ष दुसरीकडे गुंतवा:',
    'walk, listen to music, journal, spend time outdoors or do something creative.': 'चाला, संगीत ऐका, लिहा, बाहेर वेळ घालवा किंवा काहीतरी सर्जनशील करा.',
    'Practise grounding:': 'ग्राउंडिंगचा सराव करा:',
    'notice five things around you, your feet on the floor and your surroundings.': 'आजूबाजूच्या पाच गोष्टी, जमिनीवरचे पाय आणि परिसराकडे लक्ष द्या.',
    'Remember: Regulation is a capacity you build even when you aren’t struggling.': 'लक्षात ठेवा: अडचण नसतानाही नियमनाची क्षमता विकसित करता येते.',
    '02 · AMBER ZONE': '०२ · पिवळा विभाग',
    'My anxiety is increasing. I need to pause and regulate.': 'माझी चिंता वाढत आहे. मला थांबून स्वतःचे नियमन करणे आवश्यक आहे.',
    'Focus: Interrupt escalation and create some breathing room.': 'लक्ष: वाढता ताण थांबवणे आणि थोडी मोकळीक निर्माण करणे.',
    'Score: 4–8': 'गुण: ४–८',
    'Create physical space:': 'शारीरिक मोकळीक निर्माण करा:',
    'step away temporarily, find a quieter environment and reduce stimulation.': 'थोडा वेळ दूर व्हा, शांत जागा शोधा आणि उत्तेजना कमी करा.',
    'Move your body:': 'शरीर हलवा:',
    'walk slowly, stretch, shake out your hands or try repetitive gentle movement.': 'हळू चाला, अंग ताणून घ्या, हात हलवा किंवा सौम्य पुनरावृत्तीच्या हालचाली करा.',
    'Use sensory grounding:': 'संवेदनांद्वारे ग्राउंडिंग करा:',
    'hold a cool water bottle, wash your hands or notice the texture and weight of a familiar object.': 'थंड पाण्याची बाटली धरा, हात धुवा किंवा परिचित वस्तूचा पोत व वजन जाणून घ्या.',
    'Work with your breathing:': 'श्वासावर लक्ष द्या:',
    'try gentle, unforced breathing with a slightly longer exhale, if comfortable.': 'सोयीचे वाटल्यास, श्वास बाहेर सोडण्याचा कालावधी थोडा वाढवून सहज श्वास घ्या.',
    'Reconnect with the present:': 'वर्तमानाशी पुन्हा जोडा:',
    'name five things you see, three sounds you hear and feel your feet against the floor.': 'दिसणाऱ्या पाच गोष्टी आणि ऐकू येणारे तीन आवाज ओळखा; जमिनीशी पायांचा स्पर्श जाणवा.',
    'Reach out:': 'कोणाशी तरी संपर्क साधा:',
    'contact someone you trust. You don’t necessarily need advice; their presence may be enough.': 'विश्वासू व्यक्तीशी संपर्क साधा. सल्ल्याची गरज नाही; त्यांची सोबतही पुरेशी असू शकते.',
    'Things to tell yourself:': 'स्वतःला सांगण्यासारख्या गोष्टी:',
    'I don’t have to figure everything out right now.': 'मला आत्ताच सगळे समजून घेण्याची गरज नाही.',
    'I can take a pause before responding.': 'उत्तर देण्यापूर्वी मी थोडा विराम घेऊ शकतो/शकते.',
    'I don’t need to solve this immediately.': 'हे लगेच सोडवण्याची गरज नाही.',
    'This feeling is uncomfortable, but I can give myself time.': 'ही भावना अस्वस्थ करणारी आहे, पण मी स्वतःला वेळ देऊ शकतो/शकते.',
    'Remember: You don’t have to feel completely calm before deciding what to do next.': 'लक्षात ठेवा: पुढे काय करायचे हे ठरवण्यापूर्वी पूर्ण शांत वाटणे आवश्यक नाही.',
    '03 · RED ZONE': '०३ · लाल विभाग',
    'I’m extremely overwhelmed. Regulation comes first.': 'मी अत्यंत भारावलेलो/भारावलेली आहे. आधी नियमन महत्त्वाचे आहे.',
    'Focus: Immediate safety, comfort and support. No problem-solving required right now.': 'लक्ष: तातडीची सुरक्षितता, आराम आणि आधार. आत्ता समस्या सोडवण्याची गरज नाही.',
    'Score: 9–10': 'गुण: ९–१०',
    'Step away from the trigger:': 'ताण वाढवणाऱ्या गोष्टीपासून दूर व्हा:',
    'postpone difficult conversations, responses and important decisions.': 'कठीण संवाद, उत्तरे आणि महत्त्वाचे निर्णय पुढे ढकला.',
    'Find a comfortable position:': 'आरामदायी स्थिती निवडा:',
    'sit with your back supported or lie down somewhere safe. Choose what feels comfortable.': 'पाठ टेकवून बसा किंवा सुरक्षित जागी झोपा. तुम्हाला जे सोयीचे वाटेल ते निवडा.',
    'Use familiar sensory experiences:': 'परिचित संवेदनांचा आधार घ्या:',
    'hold something soft, use a comforting blanket or focus on one familiar sound.': 'मऊ वस्तू धरा, आरामदायी चादर घ्या किंवा परिचित आवाजावर लक्ष केंद्रित करा.',
    'Allow your body some space:': 'शरीराला थोडी मोकळीक द्या:',
    'cry if you need to, stretch gently, walk slowly or rest.': 'गरज वाटल्यास रडा, हळुवारपणे अंग ताणा, हळू चाला किंवा विश्रांती घ्या.',
    'Reduce what you need to process:': 'एकावेळी समजून घ्यायच्या गोष्टी कमी करा:',
    'avoid scrolling, repeatedly analysing what happened or trying to find immediate solutions.': 'स्क्रोल करणे, घडलेल्या गोष्टींचे वारंवार विश्लेषण करणे किंवा लगेच उपाय शोधणे टाळा.',
    'Seek support:': 'आधार घ्या:',
    'contact someone you trust and ask them to stay with you or talk for a while.': 'विश्वासू व्यक्तीशी संपर्क साधा आणि काही वेळ तुमच्यासोबत राहण्यास किंवा बोलण्यास सांगा.',
    'You could say:': 'तुम्ही असे म्हणू शकता:',
    '“I’m feeling very anxious right now. I don’t need solutions. I just need some time and support.”': '“मला आत्ता खूप चिंता वाटत आहे. मला उपाय नकोत. मला फक्त थोडा वेळ आणि आधार हवा आहे.”',
    'Remember: You don’t have to rush this process. Moving from a 10 to an 8 is progress.': 'लक्षात ठेवा: या प्रक्रियेत घाई करण्याची गरज नाही. १० वरून ८ पर्यंत येणे ही प्रगती आहे.',
    'Step 3 · Check in again': 'पायरी ३ · पुन्हा स्वतःची विचारपूस करा',
    'Reassess your anxiety and decide what you need next': 'चिंतेचा पुन्हा अंदाज घ्या आणि पुढे कशाची गरज आहे ते ठरवा',
    'Pause for a breath. Move the slider above to see where your nervous system is resting now. Did it move from an 8 to a 6? That is meaningful progress.': 'एक श्वास घेण्यासाठी थांबा. तुमची मज्जासंस्था आता कोणत्या अवस्थेत आहे हे पाहण्यासाठी वरील स्लायडर हलवा. ८ वरून ६ पर्यंत आली का? ही अर्थपूर्ण प्रगती आहे.',
    'Check in on the slider ↑': 'स्लायडरवर पुन्हा तपासा ↑',
    'Step 4 · Things to remember': 'पायरी ४ · लक्षात ठेवण्यासारख्या गोष्टी',
    'A small collection of statements to revisit when anxiety shows up.': 'चिंता जाणवताना पुन्हा वाचण्यासाठी काही छोटी वाक्ये.',
    'Anxiety is a feeling, not an instruction.': 'चिंता ही भावना आहे, आदेश नाही.',
    'I don’t have to act on every anxious thought.': 'प्रत्येक चिंताग्रस्त विचारानुसार कृती करणे आवश्यक नाही.',
    'I can pause.': 'मी थांबू शकतो/शकते.',
    'Pausing doesn’t mean permanently avoiding something.': 'थांबणे म्हणजे एखादी गोष्ट कायमची टाळणे नव्हे.',
    'Discomfort is tolerable.': 'अस्वस्थता सहन करता येते.',
    'I don’t need to fix every uncomfortable feeling.': 'प्रत्येक अस्वस्थ भावना लगेच दूर करण्याची गरज नाही.',
    'I can ask for support.': 'मी आधार मागू शकतो/शकते.',
    'I don’t have to navigate everything alone.': 'प्रत्येक गोष्टीतून एकट्याने मार्ग काढण्याची गरज नाही.',
    'A reminder to myself': 'स्वतःसाठी एक आठवण',
    'Making space for anxiety': 'चिंतेसाठी जागा निर्माण करणे',
    '“I am learning to make space for anxiety, rather than allowing it to take over.': '“चिंतेला माझ्यावर ताबा मिळू देण्याऐवजी तिच्यासाठी जागा निर्माण करायला मी शिकत आहे.',
    'I don’t need to get everything right today. Every time I pause, notice what is happening and respond differently, I am building a new capacity.”': 'आज प्रत्येक गोष्ट योग्य करणे आवश्यक नाही. प्रत्येक वेळी मी थांबतो/थांबते, काय घडत आहे ते पाहतो/पाहते आणि वेगळा प्रतिसाद देतो/देते, तेव्हा नवी क्षमता विकसित करतो/करते.”',
    '— A reminder from Take Two Collective': '— टेक टू कलेक्टिव्हची आठवण',
    'Therapeutic Support': 'थेरपी सहाय्य',
    'Looking for ongoing personal support?': 'सातत्यपूर्ण वैयक्तिक आधार हवा आहे का?',
    'If you’re seeking a thoughtful, collaborative space to explore these patterns in depth, learn more about Prachiti’s lifespan counselling practice.': 'या पद्धतींचा सखोल शोध घेण्यासाठी विचारपूर्वक आणि सहकार्यात्मक जागा हवी असल्यास, प्रचितीच्या आयुष्यभराच्या समुपदेशन सेवांबद्दल अधिक जाणून घ्या.',
    'Explore Therapy with Prachiti →': 'प्रचितीसोबत थेरपी जाणून घ्या →',
    'Aspirants Space →': 'परीक्षार्थी विभाग →',
    'Connect with Take2': 'टेक २शी संपर्क साधा',
    'Start with a conversation.': 'संवादातून सुरुवात करा.',
    'Looking for therapy, a spot in our workshops, or have an idea to explore together? Choose where to begin below.': 'थेरपी हवी आहे, आमच्या कार्यशाळांमध्ये सहभागी व्हायचे आहे किंवा एकत्र शोध घेण्यासाठी एखादी कल्पना आहे? खाली सुरुवात करण्याचा पर्याय निवडा.',
    'Start with a conversation. Share a little about what’s bringing you here. Prachiti’s therapy inquiry form is the first step, followed by a free 15-minute video call.': 'संवादातून सुरुवात करा. तुम्हाला येथे काय घेऊन आले आहे ते थोडक्यात सांगा. प्रचितीचा थेरपी चौकशी अर्ज ही पहिली पायरी आहे; त्यानंतर मोफत १५ मिनिटांचा व्हिडिओ कॉल होईल.',
    'Questions & Collaborations': 'प्रश्न व सहकार्य',
    'Have a question, collaboration idea, or something you’d like to explore with Take2? I’d love to hear from you.': 'तुम्हाला काही प्रश्न, सहकार्याची कल्पना किंवा टेक २सोबत शोधायचा विषय आहे का? तुमच्याकडून ऐकायला मला आवडेल.',
    'Write to us: connectwithprachiti@gmail.com →': 'आम्हाला लिहा: connectwithprachiti@gmail.com →',
    'Updates & Group Spaces': 'नवीन माहिती व सामूहिक जागा',
    'Follow Take2 for regular updates on workshops, group spaces, projects and collaborations.': 'कार्यशाळा, सामूहिक जागा, प्रकल्प आणि सहकार्यांविषयी नियमित माहितीसाठी टेक २ला फॉलो करा.',
    'Whether you have questions about sessions, are interested in bringing a workshop to your community, or simply want to introduce yourself, write to us below.': 'सत्रांबद्दल प्रश्न असतील, तुमच्या समुदायात कार्यशाळा आयोजित करायची असेल किंवा फक्त स्वतःची ओळख करून द्यायची असेल—खाली आम्हाला लिहा.',
    'Your Name *': 'तुमचे नाव *',
    'Email Address *': 'ई-मेल पत्ता *',
    'What brings you here? *': 'तुम्ही येथे का आला/आलात? *',
    'Select an area of interest...': 'आवडीचा विषय निवडा...',
    'Individual Counselling & Therapy': 'वैयक्तिक समुपदेशन व थेरपी',
    'Take2 × Aspirants (Exam Prep & Transitions)': 'टेक २ × परीक्षार्थी (परीक्षा तयारी व स्थित्यंतरे)',
    'Beyond the Boards (Schools & Parents)': 'परीक्षांपलीकडे (शाळा व पालक)',
    'General Collaboration / Inquiries': 'सामान्य सहकार्य / चौकशी',
    'Your Message *': 'तुमचा संदेश *',
    'Community & Social Spaces': 'समुदाय व सामाजिक जागा',
    'Separate English & Marathi YouTube channels, Instagram reflections, and LinkedIn research.': 'स्वतंत्र इंग्रजी व मराठी YouTube चॅनेल, Instagram वरील चिंतन आणि LinkedIn वरील संशोधन.',
    'English Channel': 'इंग्रजी चॅनेल',
    'Take2 Video Essays': 'टेक २ व्हिडिओ लेख',
    'Thoughtful deep-dives into adult transitions, psychological grounding, and conversations on everyday life.': 'प्रौढ जीवनातील स्थित्यंतरे, मानसशास्त्रीय स्थिरता आणि दैनंदिन जीवनावरील संवादांचा सखोल विचार.',
    'Explore Channel ↗': 'चॅनेल पहा ↗',
    'Daily micro-pauses, visual reflections, book notes, and updates on upcoming group circles.': 'दैनंदिन छोटे विराम, दृश्य चिंतन, पुस्तकांविषयी नोंदी आणि आगामी सामूहिक संवादांची माहिती.',
    'Follow on IG ↗': 'IG वर फॉलो करा ↗',
    'Lifespan counselling articles, collaboration inquiries, interdisciplinary research, and academic links.': 'आयुष्यभराच्या समुपदेशनावरील लेख, सहकार्यविषयक चौकशी, आंतरविद्याशाखीय संशोधन आणि शैक्षणिक दुवे.',
    'Connect on LinkedIn ↗': 'LinkedIn वर संपर्क साधा ↗',
    'The Take2 Newsletter / या महिन्याचे टेक २': 'टेक २ वृत्तपत्रिका / या महिन्याचे टेक २',
    'Ideas, reflections, resources and updates from Take2. Choose your preferred language edition and areas of interest.': 'टेक २कडून कल्पना, चिंतन, संसाधने आणि नवीन माहिती. तुमची आवडती भाषा आवृत्ती आणि आवडीचे विषय निवडा.',
    '1. Choose your language edition:': '१. वृत्तपत्रिकेची भाषा आवृत्ती निवडा:',
    'English Monthly': 'इंग्रजी मासिक',
    'Both Editions (दोन्ही)': 'दोन्ही आवृत्त्या',
    '2. Choose your interest areas:': '२. आवडीचे विषय निवडा:',
    'Everyday Adulting & Wellbeing': 'दैनंदिन प्रौढ जीवन व स्वास्थ्य',
    'Competitive Exam Aspirants': 'स्पर्धा परीक्षा परीक्षार्थी',
    'Dance, Somatics & Brain Health': 'नृत्य, सोमॅटिक्स व मेंदूचे आरोग्य',
    'Upcoming Workshops & In-Person Circles': 'आगामी कार्यशाळा व प्रत्यक्ष सामूहिक संवाद',
    'Subscribe to the Newsletter →': 'वृत्तपत्रिकेची सदस्यता घ्या →',
    'Take2 × Aspirants': 'टेक २ × परीक्षार्थी',
    'Psychological Support for Competitive Exam Aspirants.': 'स्पर्धा परीक्षा परीक्षार्थ्यांसाठी मानसशास्त्रीय आधार.',
    'Navigating the high stakes, gap-year ambiguity, exam burnout, and transitions of civil services, entrance tests, and competitive prep.': 'नागरी सेवा, प्रवेश परीक्षा आणि इतर स्पर्धा परीक्षांच्या तयारीतील मोठी आव्हाने, गॅप वर्षातील अनिश्चितता, परीक्षा थकवा आणि स्थित्यंतरांचा प्रवास.',
    'My own journey through UPSC preparation taught me what it means to live in prolonged uncertainty, deal with mock test despair, and rebuild sustainable daily agency. You are far more than a percentile.': 'UPSCच्या तयारीतील माझ्या प्रवासाने दीर्घकाळची अनिश्चितता, मॉक टेस्टमधील निराशा आणि टिकाऊ दैनंदिन स्वायत्तता पुन्हा उभारणे यांचा अर्थ मला शिकवला. तुम्ही केवळ गुणांच्या टक्केवारीपेक्षा कितीतरी अधिक आहात.',
    'Reduced Fee Tier:': 'कमी शुल्काचा पर्याय:',
    '₹800–₹1000 per session is held specifically for non-working competitive exam aspirants to make mental health support accessible during preparation.': 'तयारीच्या काळात मानसिक आरोग्याचा आधार उपलब्ध व्हावा म्हणून सध्या नोकरी नसलेल्या स्पर्धा परीक्षा परीक्षार्थ्यांसाठी प्रति सत्र ₹८००–₹१००० शुल्क राखीव आहे.',
    'Book an Aspirant Session →': 'परीक्षार्थी सत्र बुक करा →',
    'Explore What We Work With ↓': 'आपण कशावर काम करतो ते पहा ↓',
    'Preparation Psychology': 'परीक्षा तयारीचे मानसशास्त्र',
    'What We Explore Together': 'आपण एकत्र काय शोधतो',
    'Building the mindset, stamina, emotional regulation, and decision-making clarity for the exam journey and the adult transitions that follow.': 'परीक्षा प्रवासासाठी आणि त्यानंतरच्या प्रौढ जीवनातील स्थित्यंतरांसाठी मानसिकता, चिकाटी, भावनिक नियमन आणि निर्णयक्षमतेतील स्पष्टता विकसित करणे.',
    'Process over outcome, emotional detachment from daily mocks, and efficiency over just racking up exhausting hours.': 'निकालाऐवजी प्रक्रियेवर लक्ष, रोजच्या मॉक टेस्टपासून भावनिक अलिप्तता आणि थकवणारे तास वाढवण्याऐवजी कार्यक्षमतेला प्राधान्य.',
    'Realistic planning, reverse scheduling, establishing non-negotiable boundaries, and leaving room for recovery.': 'वास्तववादी नियोजन, उलट वेळापत्रक तयार करणे, ठाम मर्यादा निश्चित करणे आणि पुनर्बलनासाठी वेळ ठेवणे.',
    'The neurobiology of sleep, movement and everyday habits for memory consolidation, focus stamina, and nervous system health.': 'स्मृती दृढ करणे, लक्ष टिकवणे आणि मज्जासंस्थेचे आरोग्य यांसाठी झोप, हालचाल आणि दैनंदिन सवयींचे न्यूरोबायोलॉजी.',
    'Navigating news doomscrolling, peer comparisons, peer pressure, family expectations, and learning to decompress.': 'बातम्या सतत स्क्रोल करणे, समवयस्कांशी तुलना, समवयस्कांचा दबाव, कौटुंबिक अपेक्षा यांचा सामना करणे आणि ताण कमी करायला शिकणे.',
    'Understanding your cognitive peak hours, recognizing self-sabotaging burnout loops, and adapting your method flexibly.': 'तुमची सर्वोत्तम संज्ञानात्मक वेळ समजून घेणे, स्वतःला अडवणारे थकव्याचे चक्र ओळखणे आणि पद्धतीत लवचिक बदल करणे.',
    'Navigating career pivots, backup options, decision paralysis, and stepping into the next chapter of adulthood with dignity.': 'करिअरमधील बदल, पर्यायी योजना आणि निर्णय न घेता येण्याच्या अवस्थेतून मार्ग काढत प्रौढ जीवनाच्या पुढील अध्यायात सन्मानाने प्रवेश करणे.',
    'Aspirant Story': 'परीक्षार्थ्याची कहाणी',
    '“The Take2 × Aspirants space gave words to the lonely shame of gap years. It helped me rebuild a sustainable study rhythm while holding onto my self-worth beyond mock exam percentiles. The reduced fees made therapy genuinely accessible when I needed it most.”': '“टेक २ × परीक्षार्थी या जागेने गॅप वर्षांतील एकाकीपणा आणि लाजेला शब्द दिले. मॉक परीक्षेतील टक्केवारीपलीकडे स्वतःचे मूल्य जपत टिकाऊ अभ्यासाची लय पुन्हा निर्माण करण्यास मदत झाली. सर्वाधिक गरज असताना कमी शुल्कामुळे थेरपी खऱ्या अर्थाने उपलब्ध झाली.”',
    'Anonymous • Competitive Exam Aspirant • UPSC Journey (Age 25)': 'अनामिक • स्पर्धा परीक्षा परीक्षार्थी • UPSC प्रवास (वय २५)',
    'Aspirant Journal': 'परीक्षार्थी दिनचर्या',
    'Writings for the Exam Journey': 'परीक्षा प्रवासासाठी लेख',
    'Aspirants': 'परीक्षार्थी',
    'The Silent Grief of the Exam Gap Year: Navigating Invisible Transitions': 'परीक्षांच्या गॅप वर्षातील निःशब्द दुःख: न दिसणाऱ्या स्थित्यंतरांचा प्रवास',
    'Addressing ambiguous loss, study isolation, and decoupling your fundamental worth from exam marksheets.': 'अनिश्चित हानी आणि अभ्यासातील एकटेपणाला सामोरे जाणे; परीक्षेच्या गुणपत्रिकेपासून स्वतःचे मूलभूत मूल्य वेगळे ओळखणे.',
    'Regulation': 'नियमन',
    'Why constantly pushing through exhaustion shuts down the prefrontal cortex, and how somatic deceleration restores agency.': 'थकवा असतानाही सतत रेटल्याने प्रीफ्रंटल कॉर्टेक्सची कार्यक्षमता कशी कमी होते आणि शरीराधारित गती कमी केल्याने स्वायत्तता कशी परत मिळते.',
    'Spaces, experiences and resources for navigating the many dimensions of adult life with greater awareness, agency and wellbeing.': 'अधिक जाणीव, स्वायत्तता आणि स्वास्थ्याने प्रौढ जीवनातील अनेक पैलूंचा प्रवास करण्यासाठी जागा, अनुभव आणि संसाधने.',
    'YouTube (English)': 'YouTube (इंग्रजी)',
    'Instagram @take2collective': 'Instagram @take2collective',
    'LinkedIn • Prachiti Mhatre': 'LinkedIn • प्रचिती म्हात्रे',
    'Take 2 Collective home': 'टेक २ कलेक्टिव्हचे मुख्यपृष्ठ',
    'Main navigation': 'मुख्य नेव्हिगेशन',
    'Mobile navigation': 'मोबाइल नेव्हिगेशन',
    'Take2 Core Offerings': 'टेक २च्या प्रमुख सेवा',
    'Learn more about Individual Counselling': 'वैयक्तिक समुपदेशनाबद्दल अधिक जाणून घ्या',
    'Learn more about Groups and Workshops': 'गट व कार्यशाळांबद्दल अधिक जाणून घ्या',
    'Learn more about Movement and Wellbeing': 'हालचाल व स्वास्थ्याबद्दल अधिक जाणून घ्या',
    'Learn more about Community Projects': 'सामुदायिक प्रकल्पांबद्दल अधिक जाणून घ्या',
    'Learn more about Resources and Reflections': 'संसाधने व चिंतनाबद्दल अधिक जाणून घ्या',
    'Previous testimonial': 'मागील अनुभव',
    'Next testimonial': 'पुढील अनुभव',
    'Choose testimonial': 'अनुभव निवडा',
    'Close article': 'लेख बंद करा',
    'Close lightbox': 'प्रतिमा दृश्य बंद करा',
    'Click to read short insight': 'थोडक्यात विचार वाचण्यासाठी क्लिक करा',
    'Anxiety scale from 0 to 10': '० ते १० पर्यंतची चिंता मोजपट्टी',
    'Email address for Take2 newsletter': 'टेक २ वृत्तपत्रिकेसाठी ई-मेल पत्ता',
    'your.email@example.com': 'तुमचा.ईमेल@उदाहरण.com',
    'How should we address you?': 'तुम्हाला कोणत्या नावाने संबोधावे?',
    'Where can we write back to you?': 'तुम्हाला उत्तर देण्यासाठी ई-मेल पत्ता',
    'Share a little context or whatever feels relevant right now...': 'थोडा संदर्भ किंवा आत्ता संबंधित वाटणारी माहिती सांगा...',
    'Enter your email address': 'तुमचा ई-मेल पत्ता लिहा',
    'Warm sunlit therapeutic living room with wooden window, indoor plants, two wooden armchairs, coffee table, woven rug, floating bookshelf and glowing floor lantern': 'लाकडी खिडकी, घरातील झाडे, दोन लाकडी खुर्च्या, कॉफी टेबल, विणलेली चटई, भिंतीवरील पुस्तकांचे कपाट आणि उजळलेला दिवा असलेली उबदार, सूर्यप्रकाशित थेरपीची बैठक',
    'Two women having a calm conversation in a warm, plant-filled counselling room': 'झाडांनी सजवलेल्या उबदार समुपदेशन कक्षात शांतपणे संवाद साधणाऱ्या दोन महिला',
    'Two people in a comfortable conversation room': 'आरामदायी संवाद कक्षात बोलणाऱ्या दोन व्यक्ती',
    'A small group learning together in a supportive circle': 'आधारदायी वर्तुळात एकत्र शिकणारा छोटा गट',
    'Bharatanatyam and somatic movement exploration': 'भरतनाट्यम आणि शरीराधारित हालचालींचा शोध',
    'Student studying with focus and sustainable rhythm': 'एकाग्रतेने आणि टिकाऊ लयीत अभ्यास करणारा विद्यार्थी',
    'Person reading quietly beside plants and a resting cat': 'झाडे आणि विश्रांती घेतलेल्या मांजरीजवळ शांतपणे वाचणारी व्यक्ती',
    'Prachiti seated among plants in a warm, sunlit space': 'उबदार, सूर्यप्रकाशित जागेत झाडांमध्ये बसलेली प्रचिती',
    'Brain Health and Mental Health': 'मेंदूचे आरोग्य आणि मानसिक आरोग्य',
    'Bharatanatyam dancer exploring expressive somatics': 'अभिव्यक्तीपूर्ण शरीराधारित हालचालींचा शोध घेणारी भरतनाट्यम नृत्यांगना',
    'Student in a quiet study space': 'शांत अभ्यासाच्या जागेत विद्यार्थी',
    'Illustrated Take2 space, surrounded by plants and warm light': 'झाडे आणि उबदार प्रकाशाने वेढलेली टेक २ची चित्रित जागा',
    'Two people in a therapy conversation': 'थेरपीच्या संवादात असलेल्या दोन व्यक्ती',
    'People sharing ideas in a group workshop': 'गट कार्यशाळेत कल्पना मांडणारे सहभागी',
    'A person reading peacefully beside a resting cat and leafy plants': 'विश्रांती घेतलेल्या मांजरी आणि हिरव्यागार झाडांजवळ शांतपणे वाचणारी व्यक्ती',
    'High-resolution Emotion Wheel diagram illustrating core, secondary and tertiary emotions': 'मूलभूत, दुय्यम आणि तृतीय भावनांचे स्पष्टीकरण करणारे उच्च-गुणवत्तेचे भावना चक्र',
    'The Take2 Emotion Wheel for Emotional Granularity': 'भावनिक सूक्ष्म-जाणीवेसाठी टेक २ भावना चक्र',
    'Two people talking in a welcoming room filled with plants and warm light': 'झाडे आणि उबदार प्रकाशाने सजवलेल्या स्वागतार्ह कक्षात बोलणाऱ्या दोन व्यक्ती',
    'Aspirant studying in a serene, plant-filled room with warm lamp and notebook': 'शांत, झाडांनी भरलेल्या खोलीत उबदार दिवा आणि वहीसह अभ्यास करणारा परीक्षार्थी',
    'A person developing ideas at a desk filled with books, illustrations and indoor plants': 'पुस्तके, चित्रे आणि घरातील झाडांनी भरलेल्या टेबलावर कल्पना विकसित करणारी व्यक्ती',
    'A person journaling calmly in a sunlit room surrounded by indoor plants and tea': 'घरातील झाडे आणि चहाने वेढलेल्या सूर्यप्रकाशित खोलीत शांतपणे लेखन करणारी व्यक्ती',
    'Aspirant reflecting calmly at a study desk with plants and warm sunlight': 'झाडे आणि उबदार सूर्यप्रकाश असलेल्या अभ्यासाच्या टेबलाजवळ शांतपणे विचार करणारा परीक्षार्थी',
    'Students exploring language and self-expression in a classroom': 'वर्गात भाषा आणि स्व-अभिव्यक्तीचा शोध घेणारे विद्यार्थी',
    'Bhasha & Beyond Classroom Psychoeducation': 'भाषा आणि त्यापलीकडे: वर्गातील मानसशिक्षण',
    'Brain Health &times; Mental Health': 'मेंदूचे आरोग्य × मानसिक आरोग्य',
    'Brain Health × Mental Health': 'मेंदूचे आरोग्य × मानसिक आरोग्य',
    'Bharatanatyam & Somatic Regulation Workshop | Exploring Flow and Emotional Literacy': 'भरतनाट्यम व सोमॅटिक नियमन कार्यशाळा | प्रवाह आणि भावनिक साक्षरतेचा शोध',
    'Take2 Group Circle | Collaborative Reflection on Adulting Transitions': 'टेक २ गटचर्चा | प्रौढत्वातील बदलांवर सामूहिक चिंतन',
    'Take2 × Aspirants | Study-Life Balance & Self-Worth Session': 'टेक २ × परीक्षार्थी | अभ्यास-आयुष्य संतुलन आणि आत्ममूल्य सत्र',
    'Brain Health for 45-60 Age Group | Everyday Movement & Cognitive Wellbeing': '४५–६० वयोगटासाठी मेंदूचे आरोग्य | दैनंदिन हालचाल आणि संज्ञानात्मक स्वास्थ्य',
    'Aspirant study space': 'परीक्षार्थ्याची अभ्यासाची जागा',
    'Brain health movement': 'मेंदूच्या आरोग्यासाठी हालचाल',
    'Close article': 'लेख बंद करा',
    'Take2 Collective Archive': 'टेक २ कलेक्टिव्ह संग्रह',
    'Projects & Collaborations | Take2 Collective': 'प्रकल्प व सहकार्य | टेक २ कलेक्टिव्ह',
    'PROJECT 01': 'प्रकल्प ०१',
    'PROJECT 02': 'प्रकल्प ०२',
    'PROJECT 03': 'प्रकल्प ०३',
    'PROJECT 04': 'प्रकल्प ०४',
    'Classical dance, school and board transitions, cognitive brain health, and multilingual realities, connecting psychological science with lived everyday experiences.': 'शास्त्रीय नृत्य, शाळा व बोर्ड परीक्षांतील स्थित्यंतरे, मेंदूचे संज्ञानात्मक आरोग्य आणि बहुभाषिक वास्तव—मानसशास्त्रीय विज्ञानाचा दैनंदिन अनुभवांशी संबंध जोडणारे विषय.',
    'The Bharatanatyam-Mind Link': 'भरतनाट्यम आणि मन यांचा संबंध',
    'Recognising the psychological strengths that dance training already helps cultivate.': 'नृत्य प्रशिक्षणामुळे आधीपासून विकसित होणाऱ्या मानसशास्त्रीय क्षमता ओळखणे.',
    'Exploring Psychological Concepts Through Dance': 'नृत्याद्वारे मानसशास्त्रीय संकल्पनांचा शोध',
    'Going deeper into psychological themes through dance-based experiences, with age-appropriate approaches.': 'वयोगटाला अनुरूप पद्धतीने नृत्याधारित अनुभवांमधून मानसशास्त्रीय विषयांचा सखोल शोध घेणे.',
    'Working with Real-Life Challenges': 'वास्तविक जीवनातील आव्हानांवर काम',
    'Using dance and movement as a resource to navigate the mental health challenges that show up in everyday life.': 'दैनंदिन जीवनातील मानसिक आरोग्याच्या आव्हानांना सामोरे जाण्यासाठी नृत्य आणि हालचालींचा आधार म्हणून उपयोग करणे.',
    'Individual Integration': 'वैयक्तिक समन्वय',
    'Working with students, parents and educators through the board examination journey and the transitions beyond.': 'बोर्ड परीक्षांच्या प्रवासात आणि त्यापुढील स्थित्यंतरांमध्ये विद्यार्थी, पालक आणि शिक्षकांसोबत काम करणे.',
    'Supporting students, parents and educators through the board examination journey and the transitions beyond.': 'बोर्ड परीक्षांच्या प्रवासात आणि त्यापुढील स्थित्यंतरांमध्ये विद्यार्थी, पालक आणि शिक्षकांना आधार देणे.',
    'Board examinations are more than an academic milestone. They bring with them competition, performance pressure, expectations, uncertainty and significant changes for students and their families.': 'बोर्ड परीक्षा हा केवळ शैक्षणिक टप्पा नाही. त्यासोबत स्पर्धा, कामगिरीचा दबाव, अपेक्षा, अनिश्चितता आणि विद्यार्थी व त्यांच्या कुटुंबांसाठी महत्त्वाचे बदल येतात.',
    'Beyond the Boards is an initiative by Take 2 Collective exploring the psychological side of this journey. It brings together themes from psychology, learning and everyday life to help students develop a more sustainable approach to preparation, while enabling parents and educators to offer meaningful support.': 'परीक्षांपलीकडे हा टेक २ कलेक्टिव्हचा या प्रवासातील मानसशास्त्रीय पैलूंचा शोध घेणारा उपक्रम आहे. विद्यार्थ्यांना अधिक टिकाऊ तयारीची पद्धत विकसित करण्यात मदत करण्यासाठी आणि पालक व शिक्षकांना अर्थपूर्ण आधार देता यावा यासाठी तो मानसशास्त्र, शिक्षण आणि दैनंदिन जीवनातील विषय एकत्र आणतो.',
    'THE INITIATIVE EXPLORES': 'या उपक्रमात शोधले जाणारे विषय',
    'Mindset and performance': 'मानसिकता आणि कामगिरी',
    'Shifting the focus from comparison and outcomes towards process, efficiency and consistent effort.': 'तुलना आणि निकालांऐवजी प्रक्रिया, कार्यक्षमता आणि सातत्यपूर्ण प्रयत्नांवर लक्ष केंद्रित करणे.',
    'Sustainable preparation': 'टिकाऊ तयारी',
    'Understanding the role of sleep, movement, rest, planning and realistic routines in learning.': 'शिकण्यात झोप, हालचाल, विश्रांती, नियोजन आणि वास्तववादी दिनचर्येची भूमिका समजून घेणे.',
    'Emotional awareness and regulation': 'भावनिक जाणीव आणि नियमन',
    'Recognising academic stress, managing information overload and developing ways to decompress and recover.': 'शैक्षणिक ताण ओळखणे, माहितीच्या अतिभाराचे व्यवस्थापन करणे आणि ताण कमी करून पूर्ववत होण्याचे मार्ग विकसित करणे.',
    'Self-awareness and agency': 'स्व-जाणीव आणि स्वायत्तता',
    'Life beyond examinations': 'परीक्षांपलीकडील जीवन',
    'Navigating academic choices, uncertainty and the many possibilities that follow Class 10 and Class 12.': 'दहावी आणि बारावीनंतरच्या शैक्षणिक निवडी, अनिश्चितता आणि अनेक शक्यतांमधून मार्ग काढणे.',
    'The initiative is delivered through thematic workshops, multi-session modules and group engagements designed for students, parents and educators.': 'विद्यार्थी, पालक आणि शिक्षकांसाठी तयार केलेल्या विषयाधारित कार्यशाळा, अनेक सत्रांचे अभ्यासक्रम आणि सामूहिक उपक्रमांद्वारे हा उपक्रम राबवला जातो.',
    'The larger intention is to make this journey about more than examination results: to help young people develop skills they can carry into the many transitions and challenges that lie ahead.': 'परीक्षेच्या निकालांपलीकडे या प्रवासाला अर्थ देणे हा व्यापक हेतू आहे: पुढील अनेक स्थित्यंतरे आणि आव्हानांसाठी उपयोगी कौशल्ये तरुणांना विकसित करता यावीत.',
    'Bhasha & Beyond': 'भाषा आणि त्यापलीकडे',
    'Language, academic achievement & self-worth.': 'भाषा, शैक्षणिक यश आणि आत्ममूल्य.',
    'An awareness and psychoeducation programme for': 'जागरूकता आणि मानसशिक्षणाचा कार्यक्रम',
    '14–18-year-olds': '१४–१८ वर्षांच्या किशोरवयीन मुलांसाठी',
    'exploring how academic achievement, language and self-worth can become intertwined.': 'शैक्षणिक यश, भाषा आणि आत्ममूल्य यांचा एकमेकांशी कसा संबंध जोडला जाऊ शकतो याचा शोध घेणारा.',
    'For students whose mother tongue differs from the primary language of academic instruction, the programme creates space to recognize language as a': 'ज्या विद्यार्थ्यांची मातृभाषा शिक्षणाच्या प्रमुख भाषेपेक्षा वेगळी आहे, त्यांच्यासाठी हा कार्यक्रम भाषा अशी पाहण्याची जागा निर्माण करतो जी',
    'medium for learning, not a measure of ability or intelligence.': 'शिकण्याचे माध्यम आहे, क्षमता किंवा बुद्धिमत्तेचे मोजमाप नाही.',
    'It helps young people untangle their self-worth from marks, grades, or language proficiency, building authentic self-trust.': 'गुण, श्रेणी किंवा भाषेतील प्रावीण्य यांपासून आत्ममूल्य वेगळे ओळखून प्रामाणिक आत्मविश्वास निर्माण करण्यास हा उपक्रम तरुणांना मदत करतो.',
    'Host Bhasha & Beyond at Your Institution →': 'तुमच्या संस्थेत भाषा आणि त्यापलीकडे कार्यक्रम आयोजित करा →',
    'Workshops & Collective Spaces in Action': 'कार्यरत कार्यशाळा व सामूहिक जागा',
    'Moments from our interactive workshops, somatic explorations, and collaborative discussions.': 'आमच्या संवादात्मक कार्यशाळा, शरीराधारित शोध आणि सहकार्यात्मक चर्चांमधील क्षण.',
    'Bharatanatyam & Regulation ↗': 'भरतनाट्यम व नियमन ↗',
    'Adulting Circle Gathering ↗': 'प्रौढत्वावरील गट संवाद ↗',
    'Aspirant Support Space ↗': 'परीक्षार्थी सहाय्य जागा ↗',
    'Brain Health Longevity ↗': 'मेंदूचे आरोग्य व दीर्घायुष्य ↗',
    'Have an idea to explore together?': 'एकत्र शोध घेण्यासाठी काही कल्पना आहे का?',
    'Whether you are an educational institution, classical arts organisation, healthcare specialist, or youth collective, we welcome thoughtful partnerships.': 'तुम्ही शैक्षणिक संस्था, शास्त्रीय कला संस्था, आरोग्यसेवा तज्ज्ञ किंवा युवक समूह असाल—विचारपूर्वक सहकार्याचे आम्ही स्वागत करतो.',
    'Connect with Prachiti on LinkedIn →': 'प्रचितीशी LinkedIn वर संपर्क साधा →',
    'Want to know what’s coming up?': 'पुढे काय येत आहे ते जाणून घ्यायचे आहे का?',
    'Would you like to know what’s coming up?': 'पुढे काय येत आहे ते जाणून घ्यायचे आहे का?',
    'Therapy & Somatics': 'थेरपी व सोमॅटिक्स',
    'Therapy Demystified': 'थेरपीबद्दलचे गैरसमज दूर करणे',
    'Relationships & Identity': 'नातेसंबंध व स्व-ओळख',
    'Adulting & Lifespan': 'प्रौढत्व व आयुष्यभराचा विकास',
    'Take2 × Brain Health': 'टेक २ × मेंदूचे आरोग्य',
    '4 min read • October 2026': '४ मिनिटे वाचन • ऑक्टोबर २०२६',
    '3 min read • October 2026': '३ मिनिटे वाचन • ऑक्टोबर २०२६',
    '5 min read • October 2026': '५ मिनिटे वाचन • ऑक्टोबर २०२६',
    '4 min read • September 2026': '४ मिनिटे वाचन • सप्टेंबर २०२६',
    '5 min read • September 2026': '५ मिनिटे वाचन • सप्टेंबर २०२६',
    'In an achievement-driven culture, pausing is often pathologized as laziness, avoidance, or lack of discipline. We treat rest as a reward that must be earned rather than an essential physiological prerequisite for functioning.': 'यशकेंद्रित संस्कृतीत थांबण्याला अनेकदा आळस, टाळाटाळ किंवा शिस्तीचा अभाव समजले जाते. कार्यक्षम राहण्यासाठी आवश्यक शारीरिक गरज मानण्याऐवजी विश्रांतीला कमवावे लागणारे बक्षीस मानले जाते.',
    'From a polyvagal and nervous system perspective, when the body detects chronic hyperarousal or perceived threat (deadlines, identity crises, comparison), it operates from sympathetic fight-or-flight or dorsal vagal shutdown. In these states, our prefrontal cortex (responsible for perspective, creativity, and conscious decision-making) goes offline.': 'पॉलीव्हेगल आणि मज्जासंस्थेच्या दृष्टिकोनातून, शरीराला दीर्घकाळची अतिसक्रियता किंवा जाणवलेला धोका (अंतिम मुदती, ओळखीचे संकट, तुलना) जाणवल्यास ते सिम्पथेटिक लढा-किंवा-पळा प्रतिक्रिया किंवा डॉर्सल व्हेगल निष्क्रियतेत जाते. या अवस्थांमध्ये दृष्टीकोन, सर्जनशीलता आणि जाणीवपूर्वक निर्णय घेण्यासाठी जबाबदार प्रीफ्रंटल कॉर्टेक्सची कार्यक्षमता कमी होते.',
    'The Myth of Constant Forward Motion': 'सतत पुढे जात राहण्याचा गैरसमज',
    "When clients come to therapy feeling 'stuck', what they often need is not a harsher productivity regimen, but safe permission to orient to the present moment. Taking a pause is not quitting; it is an active deceleration that allows internal calibration.": 'क्लायंट थेरपीसाठी “अडकून पडल्याची” भावना घेऊन येतात तेव्हा त्यांना अधिक कठोर उत्पादकता दिनचर्येची नव्हे, तर वर्तमान क्षणाकडे लक्ष देण्यासाठी सुरक्षित अवकाशाची गरज असते. थांबणे म्हणजे हार मानणे नव्हे; अंतर्गत संतुलन साधण्यासाठी जाणीवपूर्वक गती कमी करणे होय.',
    '"You cannot negotiate with an exhausted nervous system. Grounding must come before direction."': '“थकलेल्या मज्जासंस्थेशी तडजोड करता येत नाही. दिशा ठरवण्यापूर्वी स्थिरता आवश्यक आहे.”',
    'Everyday Micro-Pauses to Practice:': 'सरावासाठी दैनंदिन छोटे विराम:',
    'The Somatic Exhale:': 'शरीराधारित श्वास सोडणे:',
    'Double inhale through the nose, long sigh through the mouth to signal parasympathetic safety.': 'पॅरासिम्पथेटिक सुरक्षिततेचा संकेत देण्यासाठी नाकाने दोनदा श्वास घ्या आणि तोंडाने दीर्घ श्वास सोडा.',
    'Sensory Grounding:': 'संवेदनांद्वारे स्थिरता:',
    'Stepping away from screens to notice 3 tactile textures around you.': 'पडद्यांपासून दूर जाऊन आजूबाजूचे तीन स्पर्शांचे पोत जाणून घ्या.',
    'Reframing the Gap:': 'मोकळ्या वेळेकडे नव्या दृष्टीने पाहणे:',
    'Viewing an unoccupied hour not as empty time, but as fertile psychological soil.': 'मोकळ्या तासाकडे रिकामा वेळ म्हणून नव्हे, तर मानसिक वाढीसाठी सुपीक जमीन म्हणून पाहणे.',
    "At Take2, we view the 'take two' not as a mistake or a restart from zero, but as a tender acknowledgment that we have the agency to look again.": 'टेक २मध्ये “टेक टू”कडे चूक किंवा शून्यातून पुन्हा सुरुवात म्हणून नव्हे, तर पुन्हा पाहण्याची स्वायत्तता आपल्याकडे आहे याची सौम्य जाणीव म्हणून पाहिले जाते.',
    'Booking a first therapy session is an act of vulnerability. Popular media often paints therapy as either an interrogation on a leather couch or an instant eureka moment. In reality, a first session is gentle, collaborative, and entirely paced by you.': 'पहिले थेरपी सत्र बुक करणे म्हणजे स्वतःला असुरक्षित वाटू देण्याचे धाडस. लोकप्रिय माध्यमांमध्ये थेरपीला कधी चामड्याच्या सोफ्यावरची चौकशी, तर कधी तत्क्षणी मिळालेली जाणीव म्हणून दाखवले जाते. प्रत्यक्षात पहिले सत्र सौम्य, सहकार्यात्मक आणि पूर्णपणे तुमच्या गतीने चालते.',
    'The 15-Minute Groundwork': '१५ मिनिटांची प्राथमिक चर्चा',
    'Before any formal intake, we begin with a brief 15-minute introductory video call. This isn’t a therapy session: it is a two-way fit assessment. You get to feel my voice and tone, and I understand the broad contours of what brings you in.': 'औपचारिक माहिती घेण्यापूर्वी आपण १५ मिनिटांच्या छोट्या परिचयात्मक व्हिडिओ कॉलने सुरुवात करतो. हे थेरपी सत्र नसते; दोघांना एकमेकांशी जुळते का हे पाहण्याची संधी असते. माझा आवाज आणि संवादशैली तुम्हाला समजते आणि तुम्हाला येथे काय घेऊन आले आहे याची मला प्राथमिक कल्पना मिळते.',
    'Inside the 50-Minute First Meeting': 'पहिल्या ५० मिनिटांच्या सत्रात',
    'When we sit down for session one, we don’t expect you to have an autobiography prepared. We typically explore:': 'पहिल्या सत्रात तुमचे संपूर्ण आत्मचरित्र तयार असावे अशी अपेक्षा नसते. साधारणपणे आपण या गोष्टींचा शोध घेतो:',
    'What is currently heavy:': 'आत्ता मनावरचे ओझे:',
    'What prompted you to reach out this week or this month?': 'या आठवड्यात किंवा महिन्यात संपर्क साधण्यास काय कारण झाले?',
    'Your context and story:': 'तुमचा संदर्भ आणि अनुभव:',
    'The relationships, work environments, and past experiences framing your current moment.': 'सध्याच्या परिस्थितीला आकार देणारे नातेसंबंध, कामाचे वातावरण आणि पूर्वानुभव.',
    'Hopes and boundaries:': 'अपेक्षा आणि मर्यादा:',
    'What would feel like meaningful support? What feels too tender to touch today?': 'अर्थपूर्ण आधार कसा वाटेल? आज कोणता विषय हाताळणे खूप नाजूक वाटते?',
    'Our working alliance:': 'आपले सहकार्य:',
    'Understanding confidentiality, pacing, and our therapeutic framework.': 'गोपनीयता, सत्रांची गती आणि थेरपीची चौकट समजून घेणे.',
    'You will never be pushed to reveal trauma before trust is established. The first session is simply laying out a shared map together.': 'विश्वास निर्माण होण्यापूर्वी आघाताबद्दल सांगण्याचा दबाव कधीही दिला जाणार नाही. पहिल्या सत्रात आपण फक्त एकत्रितपणे पुढील प्रवासाचा नकाशा तयार करतो.',
    'Why Guilt Appears First': 'सर्वप्रथम अपराधीपणा का जाणवतो',
    'Shifting from Walls to Doors': 'भिंतीऐवजी दारे उघडणे',
    'The Ambiguous Loss': 'अनिश्चित हानी',
    'The Analytical Mindset:': 'विश्लेषणात्मक मानसिकता:',
    'The Power of Dual-Task Interventions': 'दुहेरी-काम हस्तक्षेपांची ताकद',
    'Somatic Grounding Through Tala and Posture': 'ताल आणि देहबोलीद्वारे शरीराधारित स्थिरता',
    'The Earth Connection:': 'पृथ्वीशी जोड:',
    'Abhinaya as Emotion Processing:': 'भावना प्रक्रियेसाठी अभिनय:',
    'Bilateral Integration:': 'दोन्ही बाजूंचा समन्वय:',
    'Cognitive Agility:': 'संज्ञानात्मक चपळता:',
    'Motor-Cognitive Dual Tasking:': 'हालचाल-संज्ञान दुहेरी कार्य:',
    'Sleep and Glymphatic Clearance:': 'झोप आणि ग्लायम्फॅटिक स्वच्छता:',
    'Emotional Regulation:': 'भावनिक नियमन:',
    'Category': 'विभाग',
    'Read Time': 'वाचन वेळ',
    'Article Title': 'लेखाचे शीर्षक',
    'No spam, ever.': 'कधीही अनावश्यक संदेश नाहीत.',
    'Testimonial 1': 'अनुभव १',
    'Testimonial 2': 'अनुभव २',
    'Testimonial 3': 'अनुभव ३',
    'Testimonial 4': 'अनुभव ४',
    'Testimonial 5': 'अनुभव ५',
    'Subscribe →': 'सदस्यता घ्या →',
    'Start a Conversation': 'संवाद सुरू करा',
    'Nervous System': 'मज्जासंस्था',
    'De-stigmatizing the Pause: Why Nervous System Rest Precedes Action': 'थांबण्याचा स्वीकार: कृतीपूर्वी मज्जासंस्थेला विश्रांती का आवश्यक आहे',
    'Confidence': 'आत्मविश्वास',
    'Workshops': 'कार्यशाळा',
    'Modules': 'अभ्यासक्रम',
    'Group Spaces': 'सामूहिक जागा',
    'Collaborate': 'सहकार्य करा',
    'Emergency Helplines ↓': 'आणीबाणी हेल्पलाइन ↓',
    'Emotion Wheel ↓': 'भावना चक्र ↓',
    'Resources List ↓': 'संसाधनांची यादी ↓',
    'Anxiety Kit ↓': 'चिंता व्यवस्थापन किट ↓',
    'Therapy Inquiry Form →': 'थेरपी चौकशी अर्ज →',
    'Follow on Instagram →': 'Instagram वर फॉलो करा →',
    'Send Message →': 'संदेश पाठवा →',
    'I\'ve been taking therapy for about 4 years now and am extremely grateful to have met Prachiti at the beginning of this year. She gives practical suggestions on how to deal with things that show up and brings awareness in a way that helps you move towards the solution with ease. I\'d love to recommend Prachiti as her approach is simplistic and prioritizes the client first.': 'मी गेली सुमारे चार वर्षे थेरपी घेत आहे आणि या वर्षाच्या सुरुवातीला प्रचिती भेटल्याबद्दल मी अत्यंत कृतज्ञ आहे. समोर येणाऱ्या गोष्टींना कसे सामोरे जावे यासाठी ती व्यावहारिक सूचना देते आणि सहजपणे उपायांकडे जाण्यास मदत करणारी जाणीव निर्माण करते. तिचा दृष्टिकोन सोपा असून क्लायंटला प्राधान्य देणारा आहे; मी प्रचितीची नक्कीच शिफारस करेन.',
    'It can be a space to slow down, make sense of what you\'re experiencing, understand yourself better, and explore what you want to do next.': 'ही गती कमी करण्याची, तुम्ही काय अनुभवत आहात ते समजून घेण्याची, स्वतःला अधिक चांगल्या प्रकारे जाणून घेण्याची आणि पुढे काय करायचे हे शोधण्याची जागा असू शकते.',
    'What Really Happens in a First Therapy Session?': 'पहिल्या थेरपी सत्रात नेमके काय घडते?',
    'When Boundaries Feel Like Guilt: Relearning Emotional Safety': 'मर्यादा आखताना अपराधी वाटते तेव्हा: भावनिक सुरक्षितता पुन्हा शिकणे',
    'The Myth of Having It All Together by 25': '२५व्या वर्षी सर्व काही जमलेले असावे हा गैरसमज',
    'De-stigmatizing the Pause: Why Nervous System Rest Precedes Action': 'थांबण्याचा स्वीकार: कृतीपूर्वी मज्जासंस्थेला विश्रांती का आवश्यक आहे',
    '3 min read • October 2026': '३ मिनिटे वाचन • ऑक्टोबर २०२६',
    'In collectivistic Indian families and social circles, the concept of a boundary is often misinterpreted as selfishness, abandonment, or disrespect. If you grew up learning that being \'good\' means anticipating everyone else\'s needs at your own expense, setting a boundary triggers acute guilt.': 'भारतीय सामूहिकतावादी कुटुंबांमध्ये आणि सामाजिक वर्तुळांत वैयक्तिक मर्यादांचा अर्थ अनेकदा स्वार्थीपणा, त्याग किंवा अनादर असा घेतला जातो. स्वतःच्या गरजांपेक्षा इतरांच्या गरजा आधी ओळखणे म्हणजेच “चांगले” असणे असे शिकत तुम्ही मोठे झाला असाल, तर मर्यादा आखताना तीव्र अपराधीपणा जाणवू शकतो.',
    'Guilt is not proof that you did something wrong; it is simply proof that you violated an internalized conditioning rule. When you say \'no\' to an unreasonable demand or decline an emotionally draining gathering, your survival brain fears disconnection.': 'अपराधीपणा म्हणजे तुम्ही काही चुकीचे केले याचा पुरावा नाही; तो मनात रुजलेल्या संस्काराच्या नियमाचे उल्लंघन झाल्याची भावना असते. अवाजवी मागणीला “नाही” म्हणताना किंवा भावनिकदृष्ट्या थकवणाऱ्या भेटीला नकार देताना, आपला मेंदू नात्यात दुरावा येण्याची भीती बाळगतो.',
    'A boundary is not a barbed-wire fence meant to punish the other person; it is a clear door with a doorbell. It defines where you end and the other person begins. Without boundaries, empathy curdles into resentment.': 'वैयक्तिक मर्यादा म्हणजे दुसऱ्याला शिक्षा देणारे काटेरी कुंपण नव्हे; ती दारावरची घंटी असलेले स्पष्ट दार आहे. तुमची सीमा कुठे संपते आणि दुसऱ्याची कुठे सुरू होते हे ती स्पष्ट करते. मर्यादा नसतील तर सहानुभूतीचे रूपांतर मनातल्या रागात होऊ शकते.',
    'In our therapy spaces, we practice holding boundaries alongside warmth. You can love someone deeply and still say,': 'आमच्या थेरपी सत्रांमध्ये आपुलकी जपत मर्यादा कशा ठाम ठेवायच्या याचा सराव करतो. एखाद्यावर मनापासून प्रेम असूनही तुम्ही असे म्हणू शकता:',
    '"I cannot be available for this conversation tonight; let’s talk on Saturday."': '“आज रात्री या संभाषणासाठी मी उपलब्ध नाही; आपण शनिवारी बोलूया.”',
    'Developmental psychologist Jeffrey Arnett coined the term \'Emerging Adulthood\' for the ages between 18 and 29. It is characterized by identity exploration, instability, self-focus, and feeling \'in-between\'. Yet social media continues to sell the narrative that your twenties should be an unbroken ascent.': 'विकासात्मक मानसशास्त्रज्ञ जेफ्री आर्नेट यांनी १८ ते २९ वयोगटातील काळासाठी “उदयोन्मुख प्रौढत्व” ही संज्ञा वापरली. या टप्प्यात स्वतःची ओळख शोधणे, अस्थिरता, स्वतःकडे लक्ष देणे आणि दोन अवस्थांच्या मधे असल्याची भावना दिसते. तरीही सोशल मीडिया वयाच्या विसाव्या दशकात सतत प्रगतीच झाली पाहिजे असा समज पसरवत राहतो.',
    'Through lifespan counselling at Take2, we view adulting not as a checklist (degrees, corporate ladder, marital status, financial milestones), but as an ongoing relational evolution.': 'टेक २मधील आयुष्यभराच्या समुपदेशनात आम्ही प्रौढत्वाकडे पदव्या, नोकरीतील प्रगती, वैवाहिक स्थिती आणि आर्थिक टप्प्यांची यादी म्हणून नव्हे, तर नातेसंबंधांतून घडत जाणारी सततची प्रक्रिया म्हणून पाहतो.',
    'The 5 Tensions of Emerging Adulthood:': 'उदयोन्मुख प्रौढत्वातील पाच ताण:',
    'Autonomy versus familial loyalty': 'स्वायत्तता आणि कुटुंबाप्रती निष्ठा',
    'Career experimentation versus financial anxiety': 'करिअरमधील प्रयोग आणि आर्थिक चिंता',
    'Curating an online identity versus tolerating messy internal realities': 'ऑनलाइन ओळख घडवणे आणि मनातील गुंतागुंतीच्या वास्तवाचा स्वीकार',
    'The illusion of infinite choices leading to decision paralysis': 'अमर्याद पर्यायांच्या भासामुळे निर्णय घेता न येणे',
    'Learning how to self-soothe without institutional structures like school or college': 'शाळा किंवा महाविद्यालयासारख्या संस्थात्मक चौकटींशिवाय स्वतःला शांत करायला शिकणे',
    'You are not behind. You are simply in the dense, foundational middle of becoming.': 'तुम्ही मागे नाही. तुम्ही घडत जाण्याच्या महत्त्वाच्या, पाया रचणाऱ्या टप्प्यात आहात.',
    'Whether preparing for UPSC, MPSC, CAT, or competitive postgraduate examinations, aspirants often exist in a state of suspended animation. While peers are getting promotions, moving cities, and celebrating social milestones, an aspirant\'s year is marked by 12-hour library days and silent isolation.': 'UPSC, MPSC, CAT किंवा पदव्युत्तर प्रवेशाच्या स्पर्धा परीक्षांची तयारी करताना परीक्षार्थी अनेकदा जणू आयुष्य थांबलेल्या अवस्थेत जगतात. मित्रांना बढत्या मिळत असताना, ते शहर बदलत असताना आणि आयुष्यातील महत्त्वाचे टप्पे साजरे करत असताना, परीक्षार्थीचे वर्ष १२ तासांच्या अभ्यासिका आणि एकाकीपणाने भरलेले असू शकते.',
    'In psychology, \'ambiguous loss\' refers to grief without a clear ending or societal ritual. When an exam cycle ends without a rank, there is no funeral, no certificate of effort: only the question from relatives:': 'मानसशास्त्रात “अनिश्चित हानी” म्हणजे स्पष्ट शेवट किंवा सामाजिक विधी नसताना अनुभवलेले दुःख. परीक्षेचे चक्र यशस्वी निकालाशिवाय संपते तेव्हा अंत्यसंस्कार नसतात, प्रयत्नांचे प्रमाणपत्र नसते—नातेवाईकांकडून फक्त एक प्रश्न येतो:',
    '"So, what is your next attempt?"': '“मग, तुमचा पुढचा प्रयत्न कधी आहे?”',
    'In our dedicated aspirant circles and individual sessions, we don’t give superficial motivation talks. Instead, we create a space to:': 'परीक्षार्थ्यांसाठीच्या आमच्या विशेष गटांमध्ये आणि वैयक्तिक सत्रांमध्ये वरवरची प्रेरणादायी भाषणे दिली जात नाहीत. त्याऐवजी, आम्ही अशी जागा निर्माण करतो जिथे:',
    'Acknowledge the grief of missed milestones without internalizing failure.': 'हुकलेल्या टप्प्यांचे दुःख स्वीकारता येते, अपयशाची भावना स्वतःमध्ये न मुरवता.',
    'Rebuild self-worth independent of mock percentiles.': 'मॉक टेस्टच्या पर्सेंटाइलपासून स्वतंत्र अशी आत्ममूल्याची जाणीव पुन्हा निर्माण करता येते.',
    'Establish non-negotiable mental health hygiene (movement, sunlight, social contact).': 'हालचाल, सूर्यप्रकाश आणि सामाजिक संपर्क यांसारख्या मानसिक आरोग्याच्या मूलभूत सवयी जपता येतात.',
    'Plan compassionate contingencies that preserve dignity and agency.': 'स्वाभिमान आणि निर्णयस्वातंत्र्य जपणारे पर्यायी मार्ग संवेदनशीलतेने आखता येतात.',
    'Remember: You are an adult living a rich, complex life who happens to be preparing for an exam, not an exam machine trying to simulate human life.': 'लक्षात ठेवा: तुम्ही समृद्ध आणि गुंतागुंतीचे आयुष्य जगणारे प्रौढ आहात, जे परीक्षेची तयारीही करत आहेत; तुम्ही मानवी आयुष्याची नक्कल करणारे परीक्षा-यंत्र नाही.',
    'How Take2 × Aspirants Supports You:': 'टेक २ × परीक्षार्थी तुम्हाला कसा आधार देतात:',
    'A mock test is an analytical feedback loop designed to identify knowledge gaps, timing errors, and negative marking patterns. Somewhere along the intense journey, however, a low score transforms from an objective data point into a moral judgment on your character and intelligence.': 'मॉक टेस्ट ही ज्ञानातील उणिवा, वेळेचे नियोजन आणि नकारात्मक गुणांकनाचे नमुने ओळखण्यासाठीची विश्लेषणात्मक प्रक्रिया आहे. मात्र या खडतर प्रवासात कमी गुण हा वस्तुनिष्ठ आकडा न राहता तुमच्या स्वभावाचा आणि बुद्धिमत्तेचा नैतिक निकाल असल्यासारखा वाटू लागतो.',
    'When this cognitive fusion occurs, opening test feedback triggers panic and shame rather than curiosity. Aspirants either over-study in an anxious panic or enter avoidance cycles where they procrastinate taking tests altogether.': 'गुण आणि स्वतःची ओळख यांची अशी गल्लत झाली की, चाचणीचा अभिप्राय पाहताना कुतूहलाऐवजी घबराट आणि लाज वाटू लागते. परीक्षार्थी चिंतेतून अतिअभ्यास करतात किंवा टाळाटाळीच्या चक्रात अडकून चाचण्या देणेच पुढे ढकलतात.',
    'Separate yourself from the score sheet. When reviewing an error, ask:': 'गुणपत्रिकेपासून स्वतःची ओळख वेगळी ठेवा. चूक तपासताना स्वतःला विचारा:',
    'Was this a conceptual lapse, a comprehension misread, or fatigue?': 'ही संकल्पनेतील उणीव होती, प्रश्न समजण्यात झालेली चूक होती, की थकवा?',
    'None of those three mean you are fundamentally incapable.': 'या तिन्हीपैकी कोणत्याही गोष्टीचा अर्थ तुम्ही मुळातच अक्षम आहात असा होत नाही.',
    'Many aspirants confuse \'not studying\' with \'resting\'. Lying in bed with an unread book on your lap while scrolling newsfeeds and berating yourself for wasting time is not rest: it is cognitive torture that keeps cortisol elevated.': 'अनेक परीक्षार्थी “अभ्यास न करणे” आणि “विश्रांती घेणे” यांची गल्लत करतात. मांडीवर न वाचलेले पुस्तक ठेवून, बातम्या स्क्रोल करत आणि वेळ वाया घालवल्याबद्दल स्वतःला दोष देत अंथरुणावर पडून राहणे ही विश्रांती नाही; हा मानसिक ताण कॉर्टिसोलची पातळी वाढवत ठेवतो.',
    'True restorative rest requires psychological safety. It is scheduled, intentional, and guilt-free. Our brains synthesize memory and consolidate complex conceptual connections during downtime and sleep.': 'खरी पुनर्स्थापित करणारी विश्रांती घेण्यासाठी मानसिक सुरक्षितता आवश्यक असते. ती नियोजित, जाणीवपूर्वक आणि अपराधीपणापासून मुक्त असते. मोकळ्या वेळेत आणि झोपेत मेंदू आठवणींचे एकत्रीकरण करतो आणि गुंतागुंतीच्या संकल्पनांमधील संबंध दृढ करतो.',
    'Protecting your sleep and scheduling half a day of genuine play each week is not lost study time; it is the fuel that allows high-order analytical retention.': 'झोप जपणे आणि दर आठवड्याला अर्धा दिवस मनापासून आनंदाच्या गोष्टींसाठी राखणे म्हणजे अभ्यासाचा वेळ वाया घालवणे नव्हे; उच्चस्तरीय विश्लेषणात्मक आकलनासाठी तेच इंधन आहे.',
    'The common myth is that complete ascetic renunciation (cutting off all friendships, music, hobbies, and family celebrations) is the only path to competitive exam success. In our clinical work with aspirants, we see that extreme deprivation leads to brittle resilience.': 'मैत्री, संगीत, छंद आणि कौटुंबिक समारंभ पूर्णपणे सोडून देणे हाच स्पर्धा परीक्षेतील यशाचा एकमेव मार्ग आहे, हा एक सर्वसाधारण गैरसमज आहे. परीक्षार्थ्यांसोबतच्या आमच्या उपचारात्मक कामात, अतिवंचनेमुळे तग धरण्याची क्षमता नाजूक होते असे आम्हाला दिसते.',
    'When your entire emotional ecosystem rests on a single pillar (the exam), any slight tremor in that pillar causes existential crisis. When you maintain small anchors in everyday life (a weekly walk with a trusted friend, listening to music, cooking a favorite meal), you create psychological shock absorbers.': 'तुमचे संपूर्ण भावविश्व एका आधारावर—परीक्षेवर—अवलंबून असेल, तर त्या आधाराला बसलेला छोटासा धक्काही अस्तित्वाचे संकट निर्माण करतो. दैनंदिन आयुष्यातील छोटे आधार—विश्वासू मित्रासोबत साप्ताहिक फेरफटका, संगीत ऐकणे किंवा आवडते जेवण बनवणे—जपल्याने मानसिक धक्के सहन करण्याची ताकद मिळते.',
    'Take2 offers specialized sliding-scale fee structures for competitive exam aspirants (₹800–₹1000) because we believe mental healthcare during this demanding chapter is an essential right, not a luxury.': 'या आव्हानात्मक टप्प्यात मानसिक आरोग्यसेवा हा चैनीचा विषय नसून मूलभूत हक्क आहे, या विश्वासातून टेक २ स्पर्धा परीक्षार्थ्यांसाठी विशेष बदलत्या शुल्काची व्यवस्था (₹८००–₹१०००) देते.',
    'Classical Indian dance traditions like Bharatanatyam are profound somatic technologies. Through Araimandi (the grounded demi-plié posture), rhythmic footwork (tattadavu), and deliberate hand gestures (hastas/mudras), the dancer establishes an unbroken channel between internal emotional states and physical expression.': 'भरतनाट्यमसारख्या भारतीय शास्त्रीय नृत्यपरंपरा या शरीराधारित अनुभवाच्या सखोल पद्धती आहेत. अरैमंडीची स्थिर बैठक, तालबद्ध पायांच्या हालचाली आणि जाणीवपूर्वक केलेल्या हस्तमुद्रांमधून नर्तक अंतर्गत भावस्थिती आणि शारीरिक अभिव्यक्ती यांच्यात अखंड नाते निर्माण करतो.',
    'In our experiential workshop \'Bharatanatyam for Mental Health\', young dancers and movers discover how the physical principles of dance map onto emotional regulation:': '“मानसिक आरोग्यासाठी भरतनाट्यम” या अनुभवाधारित कार्यशाळेत तरुण नर्तक आणि हालचालींचा सराव करणारे सहभागी, नृत्यातील शारीरिक तत्त्वे भावनिक नियमनाशी कशी जोडलेली आहेत हे जाणून घेतात:',
    'In our experiential workshop': 'आमच्या अनुभवाधारित कार्यशाळेत',
    '\'Bharatanatyam for Mental Health\'': '“मानसिक आरोग्यासाठी भरतनाट्यम”',
    ', young dancers and movers discover how the physical principles of dance map onto emotional regulation:': ', तरुण नर्तक आणि हालचालींचा सराव करणारे सहभागी, नृत्यातील शारीरिक तत्त्वे भावनिक नियमनाशी कशी जोडलेली आहेत हे जाणून घेतात:',
    'The stamped footfall (Thattu) discharges accumulated sympathetic stress through ground-reaction forces.': 'जमिनीवर आपटलेले पाऊल (थट्टू) जमिनीच्या प्रतिक्रियाबलाद्वारे साचलेला सिम्पथेटिक ताण कमी करण्यास मदत करते.',
    'Expressing Navarasas (the 9 emotions) in a contained aesthetic container allows safe exploration of anger (Raudra), sorrow (Karuna), and peace (Shanta).': 'नवरसांची अभिव्यक्ती एका कलात्मक चौकटीत केल्याने रौद्र, करुण आणि शांत अशा भावनांचा सुरक्षितपणे शोध घेता येतो.',
    'Moving both sides of the body in coordinated rhythmic counterpoint stimulates interhemispheric communication in the brain.': 'तालबद्ध आणि समन्वित पद्धतीने शरीराच्या दोन्ही बाजू हलवल्याने मेंदूच्या दोन गोलार्धांमधील संवादाला चालना मिळते.',
    'This preventive workshop is not dance therapy or clinical treatment, but an empowering bridge between ancient movement wisdom and contemporary affective neuroscience.': 'ही प्रतिबंधात्मक कार्यशाळा नृत्योपचार किंवा वैद्यकीय उपचार नाही; ती प्राचीन हालचालपरंपरेतील ज्ञान आणि आधुनिक भावनिक मेंदूविज्ञान यांना जोडणारा, आत्मविश्वास वाढवणारा पूल आहे.',
    'Between the ages of 45 and 60, our brains undergo subtle structural and neurochemical transitions. Memory lapses, reduced cognitive processing speed, and changes in sleep architecture can evoke anxiety about neurodegeneration.': 'वयाच्या ४५ ते ६० या काळात मेंदूमध्ये रचनात्मक आणि मज्जारासायनिक बदल सूक्ष्मपणे घडतात. स्मरणशक्तीतील तफावत, माहिती प्रक्रिया करण्याचा वेग कमी होणे आणि झोपेच्या रचनेत बदल यांमुळे मेंदूच्या झीजेबद्दल चिंता वाटू शकते.',
    'Take2 × Brain Health is an interdisciplinary initiative pairing a counselling psychologist with a licensed neurophysiotherapist. Together, we explore:': 'टेक २ × मेंदूचे आरोग्य हा विविध क्षेत्रांना जोडणारा उपक्रम आहे. यात समुपदेशन मानसशास्त्रज्ञ आणि परवानाधारक न्यूरोफिजिओथेरपिस्ट एकत्र काम करतात. आम्ही या विषयांचा शोध घेतो:',
    'Engaging in novel problem-solving, bilingual reading, and spatial navigation exercises that promote neuroplasticity.': 'मेंदूची लवचिकता वाढवणाऱ्या नव्या समस्या सोडवणे, द्विभाषिक वाचन आणि अवकाशातील दिशा ओळखण्याच्या व्यायामांत सहभागी होणे.',
    'Performing balance drills and coordination games while recalling sequences or articulating ideas.': 'क्रम आठवताना किंवा विचार मांडताना संतुलनाचे व्यायाम आणि समन्वयाचे खेळ करणे.',
    'How slow-wave sleep clears neurotoxic waste from the brain parenchyma.': 'मंद-तरंग झोपेमुळे मेंदूच्या ऊतींमधील मज्जाविषारी अपशिष्ट कसे दूर होते.',
    'Mitigating chronic cortisol elevation, which directly affects hippocampal volume.': 'हिप्पोकॅम्पसच्या आकारावर थेट परिणाम करणारी कॉर्टिसोलची दीर्घकालीन वाढ कमी करणे.'
  };

  // --- Article Content Database ---
  window.take2Articles = {
    'pause-regulation': {
      category: 'Therapy & Somatics',
      title: 'De-stigmatizing the Pause: Why Nervous System Rest Precedes Action',
      titleMr: 'थांबण्याचे महत्त्व: कृतीपूर्वी मज्जासंस्थेची शांतता का आवश्यक असते?',
      readTime: '4 min read',
      date: 'October 2026',
      content: `
        <p class="lead-drop">In an achievement-driven culture, pausing is often pathologized as laziness, avoidance, or lack of discipline. We treat rest as a reward that must be earned rather than an essential physiological prerequisite for functioning.</p>
        <p>From a polyvagal and nervous system perspective, when the body detects chronic hyperarousal or perceived threat (deadlines, identity crises, comparison), it operates from sympathetic fight-or-flight or dorsal vagal shutdown. In these states, our prefrontal cortex (responsible for perspective, creativity, and conscious decision-making) goes offline.</p>
        <h4>The Myth of Constant Forward Motion</h4>
        <p>When clients come to therapy feeling 'stuck', what they often need is not a harsher productivity regimen, but safe permission to orient to the present moment. Taking a pause is not quitting; it is an active deceleration that allows internal calibration.</p>
        <blockquote>"You cannot negotiate with an exhausted nervous system. Grounding must come before direction."</blockquote>
        <h4>Everyday Micro-Pauses to Practice:</h4>
        <ul>
          <li><strong>The Somatic Exhale:</strong> Double inhale through the nose, long sigh through the mouth to signal parasympathetic safety.</li>
          <li><strong>Sensory Grounding:</strong> Stepping away from screens to notice 3 tactile textures around you.</li>
          <li><strong>Reframing the Gap:</strong> Viewing an unoccupied hour not as empty time, but as fertile psychological soil.</li>
        </ul>
        <p>At Take2, we view the 'take two' not as a mistake or a restart from zero, but as a tender acknowledgment that we have the agency to look again.</p>
      `
    },
    'first-session': {
      category: 'Therapy Demystified',
      title: 'What Really Happens in a First Therapy Session?',
      titleMr: 'पहिल्या थेरपी सत्रात नेमके काय घडते?',
      readTime: '3 min read',
      date: 'October 2026',
      content: `
        <p class="lead-drop">Booking a first therapy session is an act of vulnerability. Popular media often paints therapy as either an interrogation on a leather couch or an instant eureka moment. In reality, a first session is gentle, collaborative, and entirely paced by you.</p>
        <h4>The 15-Minute Groundwork</h4>
        <p>Before any formal intake, we begin with a brief 15-minute introductory video call. This isn’t a therapy session: it is a two-way fit assessment. You get to feel my voice and tone, and I understand the broad contours of what brings you in.</p>
        <h4>Inside the 50-Minute First Meeting</h4>
        <p>When we sit down for session one, we don’t expect you to have an autobiography prepared. We typically explore:</p>
        <ul>
          <li><strong>What is currently heavy:</strong> What prompted you to reach out this week or this month?</li>
          <li><strong>Your context and story:</strong> The relationships, work environments, and past experiences framing your current moment.</li>
          <li><strong>Hopes and boundaries:</strong> What would feel like meaningful support? What feels too tender to touch today?</li>
          <li><strong>Our working alliance:</strong> Understanding confidentiality, pacing, and our therapeutic framework.</li>
        </ul>
        <p>You will never be pushed to reveal trauma before trust is established. The first session is simply laying out a shared map together.</p>
      `
    },
    'boundaries-guilt': {
      category: 'Relationships & Identity',
      title: 'When Boundaries Feel Like Guilt: Relearning Emotional Safety',
      titleMr: 'जेव्हा सीमा (Boundaries) अपराधी वाटतात: भावनिक सुरक्षिततेचा पुनर्विचार',
      readTime: '4 min read',
      date: 'September 2026',
      content: `
        <p class="lead-drop">In collectivistic Indian families and social circles, the concept of a boundary is often misinterpreted as selfishness, abandonment, or disrespect. If you grew up learning that being 'good' means anticipating everyone else's needs at your own expense, setting a boundary triggers acute guilt.</p>
        <h4>Why Guilt Appears First</h4>
        <p>Guilt is not proof that you did something wrong; it is simply proof that you violated an internalized conditioning rule. When you say 'no' to an unreasonable demand or decline an emotionally draining gathering, your survival brain fears disconnection.</p>
        <h4>Shifting from Walls to Doors</h4>
        <p>A boundary is not a barbed-wire fence meant to punish the other person; it is a clear door with a doorbell. It defines where you end and the other person begins. Without boundaries, empathy curdles into resentment.</p>
        <p>In our therapy spaces, we practice holding boundaries alongside warmth. You can love someone deeply and still say, <em>"I cannot be available for this conversation tonight; let’s talk on Saturday."</em></p>
      `
    },
    'myth-together-25': {
      category: 'Adulting & Lifespan',
      title: 'The Myth of Having It All Together by 25: A Lifespan Perspective',
      titleMr: '२५ व्या वर्षी सर्वकाही साध्य असण्याचा भ्रम: मानसशास्त्रीय दृष्टिकोन',
      readTime: '5 min read',
      date: 'September 2026',
      content: `
        <p class="lead-drop">Developmental psychologist Jeffrey Arnett coined the term 'Emerging Adulthood' for the ages between 18 and 29. It is characterized by identity exploration, instability, self-focus, and feeling 'in-between'. Yet social media continues to sell the narrative that your twenties should be an unbroken ascent.</p>
        <p>Through lifespan counselling at Take2, we view adulting not as a checklist (degrees, corporate ladder, marital status, financial milestones), but as an ongoing relational evolution.</p>
        <h4>The 5 Tensions of Emerging Adulthood:</h4>
        <ol>
          <li>Autonomy versus familial loyalty</li>
          <li>Career experimentation versus financial anxiety</li>
          <li>Curating an online identity versus tolerating messy internal realities</li>
          <li>The illusion of infinite choices leading to decision paralysis</li>
          <li>Learning how to self-soothe without institutional structures like school or college</li>
        </ol>
        <p>You are not behind. You are simply in the dense, foundational middle of becoming.</p>
      `
    },
    'aspirants-silent-grief': {
      category: 'Take2 × Aspirants',
      title: 'The Silent Grief of the Exam Gap Year: Navigating Invisible Transitions',
      titleMr: 'स्पर्धा परीक्षांच्या गॅप इयरमधील मूक दुःख: अदृश्य स्थित्यंतरांचा प्रवास',
      readTime: '5 min read',
      date: 'October 2026',
      content: `
        <p class="lead-drop">Whether preparing for UPSC, MPSC, CAT, or competitive postgraduate examinations, aspirants often exist in a state of suspended animation. While peers are getting promotions, moving cities, and celebrating social milestones, an aspirant's year is marked by 12-hour library days and silent isolation.</p>
        <h4>The Ambiguous Loss</h4>
        <p>In psychology, 'ambiguous loss' refers to grief without a clear ending or societal ritual. When an exam cycle ends without a rank, there is no funeral, no certificate of effort: only the question from relatives: <em>"So, what is your next attempt?"</em></p>
        <h4>How Take2 × Aspirants Supports You:</h4>
        <p>In our dedicated aspirant circles and individual sessions, we don’t give superficial motivation talks. Instead, we create a space to:</p>
        <ul>
          <li>Acknowledge the grief of missed milestones without internalizing failure.</li>
          <li>Rebuild self-worth independent of mock percentiles.</li>
          <li>Establish non-negotiable mental health hygiene (movement, sunlight, social contact).</li>
          <li>Plan compassionate contingencies that preserve dignity and agency.</li>
        </ul>
        <p>Remember: You are an adult living a rich, complex life who happens to be preparing for an exam, not an exam machine trying to simulate human life.</p>
      `
    },
    'aspirants-mock-scores': {
      category: 'Take2 × Aspirants',
      title: 'Decoupling Self-Worth from Mock Scores and Rank Lists',
      titleMr: 'मॉक टेस्टचे गुण आणि स्वतःची योग्यता: दोघांची गल्लत टाळणे',
      readTime: '4 min read',
      date: 'October 2026',
      content: `
        <p class="lead-drop">A mock test is an analytical feedback loop designed to identify knowledge gaps, timing errors, and negative marking patterns. Somewhere along the intense journey, however, a low score transforms from an objective data point into a moral judgment on your character and intelligence.</p>
        <p>When this cognitive fusion occurs, opening test feedback triggers panic and shame rather than curiosity. Aspirants either over-study in an anxious panic or enter avoidance cycles where they procrastinate taking tests altogether.</p>
        <h4>The Analytical Mindset:</h4>
        <p>Separate yourself from the score sheet. When reviewing an error, ask: <em>Was this a conceptual lapse, a comprehension misread, or fatigue?</em> None of those three mean you are fundamentally incapable.</p>
      `
    },
    'aspirants-burnout-rest': {
      category: 'Take2 × Aspirants',
      title: 'Burnout vs. Rest: Why Guilt-Free Rest is a Prerequisite for Focus',
      titleMr: 'बर्नआउट आणि विश्रांती: अपराधीपणाशिवाय विश्रांती का आवश्यक आहे?',
      readTime: '4 min read',
      date: 'September 2026',
      content: `
        <p class="lead-drop">Many aspirants confuse 'not studying' with 'resting'. Lying in bed with an unread book on your lap while scrolling newsfeeds and berating yourself for wasting time is not rest: it is cognitive torture that keeps cortisol elevated.</p>
        <p>True restorative rest requires psychological safety. It is scheduled, intentional, and guilt-free. Our brains synthesize memory and consolidate complex conceptual connections during downtime and sleep.</p>
        <p>Protecting your sleep and scheduling half a day of genuine play each week is not lost study time; it is the fuel that allows high-order analytical retention.</p>
      `
    },
    'aspirants-holding-life': {
      category: 'Take2 × Aspirants',
      title: 'Holding Life Alongside Preparation: Preserving Joy and Relationships',
      titleMr: 'अभ्यासासोबत आयुष्यही जगणे: नातेसंबंध आणि आनंद जपणे',
      readTime: '5 min read',
      date: 'September 2026',
      content: `
        <p class="lead-drop">The common myth is that complete ascetic renunciation (cutting off all friendships, music, hobbies, and family celebrations) is the only path to competitive exam success. In our clinical work with aspirants, we see that extreme deprivation leads to brittle resilience.</p>
        <p>When your entire emotional ecosystem rests on a single pillar (the exam), any slight tremor in that pillar causes existential crisis. When you maintain small anchors in everyday life (a weekly walk with a trusted friend, listening to music, cooking a favorite meal), you create psychological shock absorbers.</p>
        <p>Take2 offers specialized sliding-scale fee structures for competitive exam aspirants (₹800–₹1000) because we believe mental healthcare during this demanding chapter is an essential right, not a luxury.</p>
      `
    },
    'bharatanatyam-somatics': {
      category: 'Dance & Somatics',
      title: 'Rhythm, Mudras & Grounding: The Psychological Science Behind Expressive Movement',
      titleMr: 'ताल, मुद्रा आणि भावनिक समतोल: हालचालींमागील मानसशास्त्र',
      readTime: '4 min read',
      date: 'October 2026',
      content: `
        <p class="lead-drop">Classical Indian dance traditions like Bharatanatyam are profound somatic technologies. Through Araimandi (the grounded demi-plié posture), rhythmic footwork (tattadavu), and deliberate hand gestures (hastas/mudras), the dancer establishes an unbroken channel between internal emotional states and physical expression.</p>
        <h4>Somatic Grounding Through Tala and Posture</h4>
        <p>In our experiential workshop <em>'Bharatanatyam for Mental Health'</em>, young dancers and movers discover how the physical principles of dance map onto emotional regulation:</p>
        <ul>
          <li><strong>The Earth Connection:</strong> The stamped footfall (Thattu) discharges accumulated sympathetic stress through ground-reaction forces.</li>
          <li><strong>Abhinaya as Emotion Processing:</strong> Expressing Navarasas (the 9 emotions) in a contained aesthetic container allows safe exploration of anger (Raudra), sorrow (Karuna), and peace (Shanta).</li>
          <li><strong>Bilateral Integration:</strong> Moving both sides of the body in coordinated rhythmic counterpoint stimulates interhemispheric communication in the brain.</li>
        </ul>
        <p class="note">This preventive workshop is not dance therapy or clinical treatment, but an empowering bridge between ancient movement wisdom and contemporary affective neuroscience.</p>
      `
    },
    'brain-health-longevity': {
      category: 'Take2 × Brain Health',
      title: 'Everyday Practices for Cognitive Longevity: An Interdisciplinary View',
      titleMr: 'मेंदूचे आरोग्य आणि दीर्घायुष्य: मानसशास्त्र व फिजिओथेरपीचा संगम',
      readTime: '4 min read',
      date: 'October 2026',
      content: `
        <p class="lead-drop">Between the ages of 45 and 60, our brains undergo subtle structural and neurochemical transitions. Memory lapses, reduced cognitive processing speed, and changes in sleep architecture can evoke anxiety about neurodegeneration.</p>
        <h4>The Power of Dual-Task Interventions</h4>
        <p>Take2 × Brain Health is an interdisciplinary initiative pairing a counselling psychologist with a licensed neurophysiotherapist. Together, we explore:</p>
        <ul>
          <li><strong>Cognitive Agility:</strong> Engaging in novel problem-solving, bilingual reading, and spatial navigation exercises that promote neuroplasticity.</li>
          <li><strong>Motor-Cognitive Dual Tasking:</strong> Performing balance drills and coordination games while recalling sequences or articulating ideas.</li>
          <li><strong>Sleep and Glymphatic Clearance:</strong> How slow-wave sleep clears neurotoxic waste from the brain parenchyma.</li>
          <li><strong>Emotional Regulation:</strong> Mitigating chronic cortisol elevation, which directly affects hippocampal volume.</li>
        </ul>
      `
    }
  };

  // --- Current Language State ---
  let currentLang = localStorage.getItem('take2_lang') || 'en';
  const textNodeOriginals = new WeakMap();
  const attributeOriginals = new WeakMap();

  function applyPageTextTranslations(lang) {
    document.querySelectorAll('[data-i18n-en][data-i18n-mr]').forEach(el => {
      el.textContent = lang === 'mr' ? el.dataset.i18nMr : el.dataset.i18nEn;
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement &&
          (node.parentElement.closest('script, style, svg, [data-i18n-en]'))) {
        continue;
      }
      const keyedElement = node.parentElement && node.parentElement.closest('[data-i18n]');
      if (keyedElement) {
        const key = keyedElement.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) continue;
      }
      textNodes.push(node);
    }

    textNodes.forEach(textNode => {
      if (!textNodeOriginals.has(textNode)) {
        textNodeOriginals.set(textNode, textNode.nodeValue);
      }
      const original = textNodeOriginals.get(textNode);
      const normalized = original.replace(/\s+/g, ' ').trim();
      if (lang === 'mr' && pageTextTranslations[normalized]) {
        textNode.nodeValue = textNode.nodeValue.replace(normalized, pageTextTranslations[normalized]);
      } else if (lang === 'en') {
        textNode.nodeValue = original;
      }
    });

    const translatableAttributes = ['placeholder', 'aria-label', 'title', 'alt', 'data-lightbox-caption'];
    document.querySelectorAll(translatableAttributes.map(name => `[${name}]`).join(',')).forEach(el => {
      if (!attributeOriginals.has(el)) {
        const originals = {};
        translatableAttributes.forEach(name => {
          if (el.hasAttribute(name)) originals[name] = el.getAttribute(name);
        });
        attributeOriginals.set(el, originals);
      }
      const originals = attributeOriginals.get(el);
      Object.keys(originals).forEach(name => {
        const original = originals[name];
        const translated = lang === 'mr' && pageTextTranslations[original]
          ? pageTextTranslations[original]
          : original;
        el.setAttribute(name, translated);
      });
    });

    const title = document.querySelector('title');
    if (title) {
      if (!title.dataset.i18nOriginalTitle) title.dataset.i18nOriginalTitle = title.textContent;
      const original = title.dataset.i18nOriginalTitle;
      if (lang === 'mr') {
        if (original.includes('Therapy')) title.textContent = 'प्रचितींसोबत थेरपी | टेक २ कलेक्टिव्ह';
        else if (original.includes('Projects')) title.textContent = 'प्रकल्प व सहकार्य | टेक २ कलेक्टिव्ह';
        else if (original.includes('Resources')) title.textContent = 'संसाधने व संकटकालीन सहाय्य | टेक २ कलेक्टिव्ह';
        else if (original.includes('Connect')) title.textContent = 'संपर्क | टेक २ कलेक्टिव्ह';
        else if (original.includes('Aspirants')) title.textContent = 'अ‍ॅस्परंट्स | टेक २ कलेक्टिव्ह';
        else title.textContent = 'टेक २ कलेक्टिव्ह | जाणीवपूर्वक जीवनासाठी जागा';
      } else {
        title.textContent = original;
      }
    }
  }

  function setLocalizedText(el, english, marathi) {
    if (!el) return;
    el.dataset.i18nEn = english;
    el.dataset.i18nMr = marathi;
    el.textContent = currentLang === 'mr' ? marathi : english;
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('take2_lang', lang);

    document.documentElement.lang = lang;

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    applyPageTextTranslations(lang);

    const toggles = document.querySelectorAll('.lang-toggle-btn');
    toggles.forEach(btn => {
      const label = btn.querySelector('.lang-label');
      if (label) {
        label.textContent = lang === 'en' ? 'मराठी' : 'English';
      }
      btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Marathi' : 'Switch to English');
    });
  }

  // --- Hero Space Switcher ---
  function initHeroSpaceSwitcher() {
    const tabs = document.querySelectorAll('.space-tab-btn');
    const displayImg = document.getElementById('heroSpaceImage');
    const displayCaption = document.getElementById('heroSpaceCaption');
    const displayBadge = document.getElementById('heroSpaceBadge');

    if (!tabs.length || !displayImg) return;

    const spaces = {
      house: {
        src: 'take2-house.png',
        badge: 'The Sanctuary',
        caption: 'A space to pause, reflect and begin again.',
        captionMr: 'थांबण्यासाठी, विचार करण्यासाठी आणि पुन्हा सुरुवात करण्यासाठी एक हक्काची जागा.'
      },
      workshops: {
        src: 'offer-workshops.png',
        badge: 'Group Gatherings',
        caption: 'Learning, reflecting, and connecting with others in supportive community circles.',
        captionMr: 'एकमेकांच्या साथीने शिकणे, संवाद साधणे आणि सहप्रवास अनुभवणे.'
      },
      movement: {
        src: 'offer-projects.png',
        badge: 'Movement & Projects',
        caption: 'Psychology meets classical dance, exam journeys, and brain health research.',
        captionMr: 'मानसशास्त्र, नृत्य, स्पर्धा परीक्षा मार्गदर्शन आणि मेंदूच्या आरोग्याचा संगम.'
      },
      resources: {
        src: 'offer-resources.png',
        badge: 'Resources & Library',
        caption: 'Books, quiet corners, cat companionship, and thoughtful tools to return to.',
        captionMr: 'पुस्तके, शांत कोपरे, आणि जेव्हा गरज असेल तेव्हा हक्काचा आधार.'
      },
      therapy: {
        src: 'therapy-illustration.png',
        badge: '1-on-1 Therapy Room',
        caption: 'A personal, confidential space to unpack what is heavy and find your rhythm.',
        captionMr: 'मनातले ओझे हलके करण्यासाठी आणि स्वतःचा तोल शोधण्यासाठी एक खाजगी जागा.'
      }
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');

        const spaceKey = this.getAttribute('data-space');
        const data = spaces[spaceKey];
        if (data) {
          displayImg.style.opacity = '0';
          displayImg.style.transform = 'scale(0.97)';
          setTimeout(() => {
            displayImg.src = data.src;
            displayImg.alt = data.caption;
            if (displayBadge) displayBadge.textContent = data.badge;
            if (displayCaption) {
              displayCaption.textContent = data.caption;
            }
            applyPageTextTranslations(currentLang);
            displayImg.style.opacity = '1';
            displayImg.style.transform = 'scale(1)';
          }, 200);
        }
      });
    });
  }

  // --- Regulation Toolkit Tabs ---
  function initRegulationToolkit() {
    const tabs = document.querySelectorAll('.toolkit-tab');
    const panels = document.querySelectorAll('.toolkit-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        this.classList.add('active');
        const targetId = this.getAttribute('data-target');
        const panel = document.getElementById(targetId);
        if (panel) {
          panel.classList.add('active');
        }
      });
    });
  }

  // --- Article Modal Reader ---
  function initArticleModal() {
    const modal = document.getElementById('articleModal');
    if (!modal) return;

    const modalCategory = document.getElementById('modalArticleCategory');
    const modalTitle = document.getElementById('modalArticleTitle');
    const modalTime = document.getElementById('modalArticleTime');
    const modalBody = document.getElementById('modalArticleBody');
    const closeBtn = document.getElementById('closeModalBtn');
    const backdrop = modal.querySelector('.modal-backdrop');

    function openArticle(key) {
      const art = window.take2Articles[key];
      if (!art) return;

      modalCategory.textContent = art.category;
      setLocalizedText(modalTitle, art.title, art.titleMr || art.title);
      modalTime.textContent = art.readTime + ' • ' + art.date;
      modalBody.innerHTML = art.content;
      applyPageTextTranslations(currentLang);

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-article]').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const articleKey = this.getAttribute('data-open-article');
        openArticle(articleKey);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }


  // --- Photo Lightbox ---
  function initLightbox() {
    const lightbox = document.getElementById('photoLightbox');
    if (!lightbox) return;

    const lbImg = document.getElementById('lightboxImg');
    const lbCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('closeLightboxBtn');
    const backdrop = lightbox.querySelector('.modal-backdrop');

    function openLightbox(src, alt) {
      lbImg.src = src;
      const caption = alt || 'Take2 Collective Archive';
      const imageAttributes = attributeOriginals.get(lbImg) || {};
      imageAttributes.alt = caption;
      attributeOriginals.set(lbImg, imageAttributes);
      lbImg.alt = caption;
      setLocalizedText(lbCaption, caption, pageTextTranslations[caption] || caption);
      applyPageTextTranslations(currentLang);
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const src = this.getAttribute('data-lightbox-src') || this.src;
        const originals = attributeOriginals.get(this) || {};
        const alt = originals['data-lightbox-caption'] || originals.alt ||
          this.getAttribute('data-lightbox-caption') || this.alt;
        openLightbox(src, alt);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  // --- Newsletter Form Submission ---
  function initNewsletterForm() {
    const forms = document.querySelectorAll('.take2-newsletter-form');
    forms.forEach(form => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const edition = form.querySelector('input[name="newsletter_edition"]:checked')?.value || 'both';
        const msgBox = form.querySelector('.form-feedback');

        if (!emailInput || !emailInput.value.trim()) return;

        const successMsgEn = `Thank you! You’re subscribed to the Take2 newsletter (${edition} edition). Welcome to our monthly pause.`;
        const editionMr = edition === 'mr'
          ? 'मराठी आवृत्ती'
          : edition === 'en'
            ? 'इंग्रजी आवृत्ती'
            : 'इंग्रजी आणि मराठी आवृत्त्या';
        const successMsgMr = `धन्यवाद! टेक २च्या मासिक पत्रिकेसाठी तुमची सदस्यता नोंदवली गेली आहे (${editionMr}). आमच्या मासिक विरामात तुमचे स्वागत आहे.`;

        if (msgBox) {
          msgBox.className = 'form-feedback success';
          setLocalizedText(msgBox, successMsgEn, successMsgMr);
          msgBox.style.display = 'block';
        }

        emailInput.value = '';
      });
    });
  }

  // --- Contact Form Submission & Validation (connect.html) ---
  function initContactForm() {
    const form = document.getElementById('take2ContactForm');
    const feedback = document.getElementById('contactFormFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = form.querySelector('#contactName');
      const emailInput = form.querySelector('#contactEmail');
      const topicInput = form.querySelector('#contactTopic');
      const messageInput = form.querySelector('#contactMessage');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const topic = topicInput ? topicInput.value : '';
      const message = messageInput ? messageInput.value.trim() : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || name.length < 2) {
        feedback.className = 'contact-form-feedback error';
        setLocalizedText(feedback,
          'Please enter your name (at least 2 characters).',
          'कृपया आपले नाव प्रविष्ट करा (किमान २ अक्षरे).');
        feedback.style.display = 'block';
        if (nameInput) nameInput.focus();
        return;
      }

      if (!email || !emailRegex.test(email)) {
        feedback.className = 'contact-form-feedback error';
        setLocalizedText(feedback,
          'Please enter a valid email address.',
          'कृपया एक वैध ईमेल पत्ता प्रविष्ट करा.');
        feedback.style.display = 'block';
        if (emailInput) emailInput.focus();
        return;
      }

      if (!topic) {
        feedback.className = 'contact-form-feedback error';
        setLocalizedText(feedback,
          'Please select an area of interest from the dropdown.',
          'कृपया ड्रॉपडाउनमधून आवडीचा विषय निवडा.');
        feedback.style.display = 'block';
        if (topicInput) topicInput.focus();
        return;
      }

      if (!message || message.length < 10) {
        feedback.className = 'contact-form-feedback error';
        setLocalizedText(feedback,
          'Please share a brief note or context (at least 10 characters).',
          'कृपया किमान १० अक्षरांचा संदेश किंवा संदर्भ लिहा.');
        feedback.style.display = 'block';
        if (messageInput) messageInput.focus();
        return;
      }

      // Success state
      feedback.className = 'contact-form-feedback success';
      setLocalizedText(feedback,
        'Thank you for reaching out! Your message has been received with care. Prachiti typically responds within 24-48 business hours.',
        'संपर्क साधल्याबद्दल धन्यवाद! तुमचा संदेश प्राप्त झाला आहे. प्रचिती साधारणपणे २४–४८ कामकाजाच्या तासांत उत्तर देतील.');
      feedback.style.display = 'block';

      form.reset();
    });
  }

  // --- Testimonial Arrow Slider ---
  function initTestimonialSlider() {
    const carousels = document.querySelectorAll('.testimonial-carousel');
    if (!carousels.length) return;

    carousels.forEach(carousel => {
      const cards = carousel.querySelectorAll('.testimonial-slide');
      const dotsContainer = carousel.querySelector('.carousel-dots');
      const counterEl = carousel.querySelector('.carousel-counter');
      const prevBtn = carousel.querySelector('.carousel-prev');
      const nextBtn = carousel.querySelector('.carousel-next');

      if (!cards.length) return;

      let currentIndex = 0;

      if (dotsContainer && !dotsContainer.children.length) {
        cards.forEach((_, i) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
          dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
          dot.setAttribute('role', 'tab');
          dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
          dot.addEventListener('click', () => goToSlide(i));
          dotsContainer.appendChild(dot);
        });
      }

      function updateSlides() {
        cards.forEach((card, idx) => {
          const isActive = idx === currentIndex;
          card.classList.toggle('active', isActive);
          card.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });

        if (counterEl) {
          const currentStr = String(currentIndex + 1).padStart(2, '0');
          const totalStr = String(cards.length).padStart(2, '0');
          counterEl.textContent = `${currentStr} / ${totalStr}`;
        }

        if (dotsContainer) {
          Array.from(dotsContainer.children).forEach((dot, idx) => {
            const isActive = idx === currentIndex;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
          });
        }
      }

      function goToSlide(index) {
        currentIndex = (index + cards.length) % cards.length;
        updateSlides();
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function (e) {
          e.preventDefault();
          goToSlide(currentIndex - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function (e) {
          e.preventDefault();
          goToSlide(currentIndex + 1);
        });
      }

      // Keyboard navigation
      carousel.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
          goToSlide(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
          goToSlide(currentIndex + 1);
        }
      });

      // Touch swipe support for mobile
      let touchStartX = 0;
      let touchEndX = 0;

      carousel.addEventListener('touchstart', function (e) {
        if (e.changedTouches && e.changedTouches[0]) {
          touchStartX = e.changedTouches[0].screenX;
        }
      }, { passive: true });

      carousel.addEventListener('touchend', function (e) {
        if (e.changedTouches && e.changedTouches[0]) {
          touchEndX = e.changedTouches[0].screenX;
          const threshold = 40;
          if (touchEndX < touchStartX - threshold) {
            goToSlide(currentIndex + 1);
          } else if (touchEndX > touchStartX + threshold) {
            goToSlide(currentIndex - 1);
          }
        }
      }, { passive: true });

      updateSlides();
    });
  }

  // --- Interactive Anxiety Regulation Slider (Resources Page) ---
  function initAnxietySlider() {
    const slider = document.getElementById('anxietyRangeSlider');
    const display = document.getElementById('anxietyValueDisplay');
    const pill = document.getElementById('zoneIndicatorPill');
    const rangeText = document.getElementById('zoneScoreRange');
    const msg = document.getElementById('zoneDynamicMessage');
    const zoneGreen = document.getElementById('zone-green');
    const zoneAmber = document.getElementById('zone-amber');
    const zoneRed = document.getElementById('zone-red');

    if (!slider) return;

    function updateAnxietyState(val) {
      const score = parseInt(val, 10);
      if (display) display.textContent = `${score}/10`;

      // Remove existing active states
      [zoneGreen, zoneAmber, zoneRed].forEach(z => {
        if (z) z.classList.remove('active-zone');
      });

      if (score <= 3) {
        // Green Zone (0-3)
        if (pill) {
          pill.className = 'anxiety-zone-pill green';
          setLocalizedText(pill, 'Green zone', 'हिरवा विभाग');
        }
        setLocalizedText(rangeText, '(Score: 0 to 3)', '(गुण: ० ते ३)');
        setLocalizedText(msg, "I'm relatively okay. I have the capacity to engage.", 'मी तुलनेने ठीक आहे. सहभागी होण्याची क्षमता माझ्यात आहे.');
        if (zoneGreen) zoneGreen.classList.add('active-zone');
      } else if (score <= 8) {
        // Amber Zone (4-8)
        if (pill) {
          pill.className = 'anxiety-zone-pill amber';
          setLocalizedText(pill, 'Amber zone', 'पिवळा विभाग');
        }
        setLocalizedText(rangeText, '(Score: 4 to 8)', '(गुण: ४ ते ८)');
        setLocalizedText(msg, 'Your anxiety is increasing. A pause may help before you engage further.', 'तुमची चिंता वाढत आहे. पुढे सहभागी होण्यापूर्वी थोडा विराम उपयुक्त ठरू शकतो.');
        if (zoneAmber) zoneAmber.classList.add('active-zone');
      } else {
        // Red Zone (9-10)
        if (pill) {
          pill.className = 'anxiety-zone-pill red';
          setLocalizedText(pill, 'Red zone', 'लाल विभाग');
        }
        setLocalizedText(rangeText, '(Score: 9 to 10)', '(गुण: ९ ते १०)');
        setLocalizedText(msg, "I'm extremely overwhelmed. Regulation comes first.", 'मी अत्यंत भारावलेलो/भारावलेली आहे. आधी नियमन महत्त्वाचे आहे.');
        if (zoneRed) zoneRed.classList.add('active-zone');
      }
    }

    slider.addEventListener('input', function () {
      updateAnxietyState(this.value);
    });

    // Initialize with default value
    updateAnxietyState(slider.value);
  }

  // --- Crisis Helplines Collapsible Toggle ---
  function initCrisisToggle() {
    const toggleBtn = document.getElementById('crisisToggleBtn');
    const header = document.getElementById('crisisToggleHeader');
    const content = document.getElementById('crisisHelplinesContent');

    if (!toggleBtn || !content) return;

    let isExpanded = true;
    function toggle() {
      isExpanded = !isExpanded;
      content.style.display = isExpanded ? 'grid' : 'none';
      setLocalizedText(toggleBtn,
        isExpanded ? 'Hide Helplines ↑' : 'Show Helplines ↓',
        isExpanded ? 'हेल्पलाइन लपवा ↑' : 'हेल्पलाइन दाखवा ↓');
      toggleBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    }

    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggle();
    });

    if (header) {
      header.addEventListener('click', function (e) {
        if (e.target.closest('a') || e.target.closest('button')) return;
        toggle();
      });
    }
  }

  // --- Scroll Animations, Progress & Mobile Polish ---
  function initScrollExperience() {
    const progressLine = document.getElementById('scrollProgressLine');
    const header = document.querySelector('.site-header');
    const heroWindow = document.querySelector('.hero-window-wrapper');
    const heroShelf = document.querySelector('.hero-shelf-wrapper');
    const heroFurniture = document.querySelector('.hero-furniture-stage');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Intersection Observer for Scroll Reveals
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

      document.querySelectorAll('.reveal-on-scroll, .reveal-stagger').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-revealed');
        } else {
          revealObserver.observe(el);
        }
      });
    } else {
      document.querySelectorAll('.reveal-on-scroll, .reveal-stagger').forEach(el => {
        el.classList.add('is-revealed');
      });
    }

    // 2. Scroll Progress & Header Shadow & Leaf Drift
    let ticking = false;
    function onScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (progressLine) {
        progressLine.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      }

      if (header) {
        header.classList.toggle('is-scrolled', scrollTop > 20);
      }

      // Subtle living-room depth parallax in hero
      if (!prefersReducedMotion && scrollTop < window.innerHeight * 1.1) {
        if (heroWindow) {
          heroWindow.style.transform = `translate3d(0, ${scrollTop * 0.055}px, 0)`;
        }
        if (heroShelf) {
          heroShelf.style.transform = `translate3d(0, ${scrollTop * 0.045}px, 0)`;
        }
        if (heroFurniture) {
          heroFurniture.style.transform = `translate3d(0, ${scrollTop * -0.025}px, 0)`;
        }
      }

      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });

    onScroll();

    // 3. Auto-close mobile navigation drawer on link click
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileNav.removeAttribute('open');
        });
      });
    }

    // 4. Smooth Anchor Scrolling for jump chips
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#' || href === '#main') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function optimizeImageLoading() {
    document.querySelectorAll('img').forEach((img, index) => {
      img.decoding = 'async';
      if (!img.hasAttribute('loading') && !img.classList.contains('hero-room-artwork')) {
        img.loading = 'lazy';
      }
    });

    const heroImage = document.querySelector('.hero-room-artwork');
    if (heroImage) {
      heroImage.loading = 'eager';
      heroImage.fetchPriority = 'high';
    }
  }

  // --- DOM Ready ---
  document.addEventListener('DOMContentLoaded', function () {
    optimizeImageLoading();
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const nextLang = currentLang === 'en' ? 'mr' : 'en';
        setLanguage(nextLang);
      });
    });

    if (currentLang !== 'en') {
      setLanguage(currentLang);
    }

    initRegulationToolkit();
    initArticleModal();
    initLightbox();
    initNewsletterForm();
    initContactForm();
    initTestimonialSlider();
    initAnxietySlider();
    initCrisisToggle();
    initScrollExperience();
    applyPageTextTranslations(currentLang);
  });

})();
