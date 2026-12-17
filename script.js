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
      'nav.newsletter': 'वृत्तपत्र',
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
      'newsletter.btn': 'सदस्य व्हा'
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
      'nav.newsletter': 'Newsletter',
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
      'newsletter.btn': 'Subscribe'
    }
  };

  // --- Article Content Database ---
  window.take2Articles = {
    'myth-20s': {
      category: 'Thoughts of the Therapist',
      title: 'The Myth of Having It All Figured Out in Your 20s: A Lifespan Perspective',
      readTime: '3-minute read',
      date: 'Take2 Collective',
      content: `
        <p>There seems to be an unspoken expectation that by the time you enter your twenties, you should have a fair idea of where your life is headed. You should know what you want to do professionally, have some clarity about relationships, become financially independent, develop a sense of who you are and, ideally, have a plan for what comes next. And somewhere between turning 25 and approaching 30, you&rsquo;re expected to have most of it figured out.</p>
        <p>But what if your twenties aren&rsquo;t really about having things figured out? What if they&rsquo;re about figuring things out?</p>
        <p>Developmental psychologist Jeffrey Arnett introduced the concept of Emerging Adulthood to describe the period between 18 and 29 years. He identified this as a distinct developmental phase characterised by identity exploration, instability, possibilities and the feeling of being somewhere between adolescence and adulthood. It is a period where several aspects of life are taking shape, often simultaneously, and not necessarily in a predictable sequence.</p>
        <p>In my work as a Counselling Psychologist, I find that many of the concerns young adults bring into conversations aren&rsquo;t necessarily about one isolated problem. They are often negotiating multiple, sometimes conflicting, expectations at once. There is the desire to become independent while also wanting to remain connected to family and honour familial expectations. There is the excitement of exploring career possibilities, accompanied by the anxiety of financial independence and the pressure to make the &lsquo;right&rsquo; choice. There is the freedom of having more choices than ever before, but also the overwhelming responsibility of deciding what to do with them.</p>
        <p>And then there is the version of adulthood we see around us, particularly on social media. People our age are getting promoted, travelling, building businesses, getting married, buying homes and seemingly making sense of life. We consume these milestones in carefully curated snippets, often forgetting that we are comparing our everyday, unfinished realities with someone else&rsquo;s selected highlights. Somewhere in this process, exploration starts feeling like indecision, changing your mind feels like failure, and not knowing what comes next starts looking like a personal shortcoming.</p>
        <p>Another aspect I find particularly interesting is how much of this phase involves learning to navigate life without the structures we&rsquo;ve grown accustomed to. School and college provide a certain rhythm, external accountability and clearly defined milestones. Adulthood is different. You have to create your own routines, manage your finances, navigate relationships, regulate your emotions, motivate yourself and learn how to deal with uncertainty. Even something as seemingly simple as maintaining consistency, managing screen time or following through on personal goals can become a much bigger exercise in understanding your own behaviour.</p>
        <p>From a lifespan counselling perspective, it is important to recognise that development doesn&rsquo;t stop when we become adults. Our identity, relationships, values, priorities and understanding of success continue to evolve through different stages of life. The twenties are one part of this larger journey, not a deadline by which we must arrive at a finished version of ourselves.</p>
        <p>At Take 2, I often come back to the idea of taking a second look at how we live. Perhaps our twenties are a good time to do just that. To examine which expectations are genuinely ours, which ones we&rsquo;ve inherited, what kind of relationships we want to build and what a meaningful life might look like beyond conventional milestones.</p>
        <p>You don&rsquo;t necessarily need to have everything figured out in your twenties. But you can begin to understand yourself better, make more conscious choices and develop the resources to navigate what comes next.</p>
        <p>After all, adulthood isn&rsquo;t a destination you arrive at one day. It&rsquo;s something you keep learning, negotiating and becoming.</p>
      `
    },
    'knowing-changing': {
      category: 'Thoughts of the Therapist',
      title: 'When You Know What Needs to Change, But Can’t Seem to Change It!',
      readTime: '3-minute read',
      date: 'Take2 Collective',
      content: `
        <p>Have you ever found yourself giving someone else really good advice, knowing exactly what you would recommend they do, and yet struggling to follow the same advice in your own life? Perhaps you&rsquo;ve decided to sleep earlier, exercise regularly, spend less time scrolling, communicate better or finally start working towards something you&rsquo;ve been putting off. You know what needs to change. You&rsquo;ve probably even figured out why it hasn&rsquo;t changed yet. And still, somehow, you find yourself repeating the same patterns.</p>
        <p>This gap between knowing and doing is something I find particularly interesting in my work as a Counselling Psychologist.</p>
        <p>We live in a time when psychological information is more accessible than ever. Podcasts, books and social media content have made concepts like attachment styles, emotional regulation, triggers and coping mechanisms part of everyday conversations. Many people can identify their unhelpful patterns and sometimes even explain where they originated. Yet, awareness doesn&rsquo;t always translate into change.</p>
        <p>One reason is that behaviour is rarely as straightforward as it appears. What we identify as procrastination, for instance, may have very little to do with laziness. It could be connected to fear of failure, perfectionism, difficulty tolerating uncertainty or feeling overwhelmed. Similarly, repeatedly checking your phone may have become a convenient way of avoiding discomfort, seeking reassurance or filling moments of boredom and loneliness.</p>
        <p>Our behaviours often serve a purpose, even when they aren&rsquo;t particularly helpful in the long run. Unless we understand what that purpose is, simply telling ourselves to stop doing something may not get us very far.</p>
        <p>There&rsquo;s also the pressure we place on ourselves to change everything at once. We identify several areas that need attention and attempt to overhaul them simultaneously. When we struggle to sustain these changes, disappointment often turns into self-criticism. We start questioning our discipline, motivation or ability to follow through.</p>
        <p>I think it helps to approach behaviour change with a little more curiosity and a little less judgement. Instead of asking, &lsquo;Why am I like this?&rsquo;, we could begin by asking, &lsquo;What is happening here? What makes this behaviour easier to repeat? What am I trying to avoid, manage or fulfil through it?&rsquo;</p>
        <p>This is also where working with a Counselling Psychologist can be valuable. It offers an opportunity to explore these patterns beyond surface-level explanations, understand the beliefs and emotions associated with them, and identify alternative ways of responding. Through reflection, evidence-informed psychological approaches and small, achievable experiments, the focus gradually shifts from simply knowing what needs to change to developing the resources and capacity to work towards that change.</p>
        <p>At Take 2, the idea of taking a second look is central to how I understand personal growth. It isn&rsquo;t about becoming an entirely different person overnight. It is about developing enough awareness to understand our patterns, enough agency to experiment with different choices, and enough patience to allow those choices to become part of our everyday lives.</p>
        <p>Perhaps the next time you find yourself repeating something you had decided to change, try replacing a little of that self-criticism with curiosity. There might be more to understand before you decide what needs to change.</p>
      `
    },
    'beyond-being-okay': {
      category: 'Thoughts of the Therapist',
      title: 'Beyond Being Okay: What Does It Mean to Flourish?',
      readTime: '3-minute read',
      date: 'Take2 Collective',
      content: `
        <p>You have a job, you&rsquo;re meeting your responsibilities, keeping up with relationships and managing most things life throws your way. From the outside, things seem reasonably sorted. There isn&rsquo;t necessarily a crisis or one particular problem you can point to. And yet, when someone asks how you&rsquo;re doing, your answer is often a vague &ldquo;I&rsquo;m fine&rdquo;, accompanied by a feeling that something is missing.</p>
        <p>We often tend to look at mental health through the lens of whether we&rsquo;re doing okay or not. If we&rsquo;re functioning, meeting deadlines and showing up for people, we assume we&rsquo;re doing well. But being okay and experiencing a sense of overall well-being are not necessarily the same thing. Psychology offers a broader perspective through the idea of flourishing. It recognises that well-being is not merely the absence of psychological distress, but also our experience of meaningful relationships, purpose, engagement, personal growth and fulfilment.</p>
        <p>I think this also invites us to look at the lives we are building, and the choices that shape them. We often speak about ambition, goals and success as though they have universal meanings. But what does ambition actually look like to me? Am I working towards something because it is meaningful to me, or because it is what I have been expected to pursue? When making decisions about my career, relationships or the way I want to live, whose voice am I listening to? And do these choices reflect the values that matter to me?</p>
        <p>It is easy to lose sight of these questions when much of our time goes into meeting expectations, fulfilling responsibilities and keeping up with the pace of everyday life. We may be doing everything that is expected of us, yet feel increasingly disconnected from ourselves and the things that bring us a sense of meaning. Sometimes, the first step towards well-being is simply making space to notice this disconnect and understand what we would like to do differently.</p>
        <p>This is also why I believe psychological support has a place beyond moments of crisis. Working with a Counselling Psychologist can offer a space to make sense of our experiences, examine the beliefs and expectations influencing our choices, understand our emotional needs and identify patterns we may not have noticed on our own. It can help us develop greater awareness and build the resources to navigate everyday challenges and make decisions that are more aligned with our values. And when we find ourselves unable to work through something by ourselves, seeking support is not a weakness. It is an acknowledgement that we don&rsquo;t have to figure everything out alone.</p>
        <p>At Take 2, I see well-being as an ongoing process of approaching our lives with greater awareness, agency and intention, while recognising that support and resources are sometimes an important part of that process. Flourishing doesn&rsquo;t mean being happy all the time or having every aspect of life sorted. It is about being able to navigate challenges while also making room for connection, growth, purpose and fulfilment.</p>
        <p>Perhaps being okay is a good place to start. But beyond that, there is value in asking whether the life we&rsquo;re living feels like one we have consciously chosen, and what might help us move closer to the life we want to lead.</p>
      `
    },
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
              displayCaption.textContent = currentLang === 'mr' ? data.captionMr : data.caption;
            }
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

      const titleText = currentLang === 'mr' && art.titleMr ? art.titleMr : art.title;
      modalCategory.textContent = art.category;
      modalTitle.textContent = titleText;

      // Privacy-conscious unique-per-session view tracking (local client-side)
      let views = parseInt(localStorage.getItem('take2_views_' + key) || '0', 10);
      if (!sessionStorage.getItem('take2_viewed_' + key)) {
        views += 1;
        localStorage.setItem('take2_views_' + key, String(views));
        sessionStorage.setItem('take2_viewed_' + key, '1');
      }

      modalTime.textContent = art.readTime + ' • ' + art.date + ' • ' + views + (views === 1 ? ' read' : ' reads');

      const shareUrl = `${window.location.origin}${window.location.pathname}?article=${encodeURIComponent(key)}`;
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `?article=${encodeURIComponent(key)}`);
      }

      const waHref = `https://wa.me/?text=${encodeURIComponent(titleText + ' — ' + shareUrl)}`;
      const mailHref = `mailto:?subject=${encodeURIComponent(titleText + ' | Take2 Collective')}&body=${encodeURIComponent('Read this reflection from Take2 Collective:\n\n' + shareUrl)}`;

      modalBody.innerHTML = `${art.content}
        <div class="article-share-bar" style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #E5DAC4; display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
          <span style="font-size: 13px; color: #6D6657; font-weight: 600;">Share:</span>
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="button button-outline" style="padding: 6px 14px; font-size: 13px; min-height: 36px;">WhatsApp</a>
          <a href="${mailHref}" class="button button-outline" style="padding: 6px 14px; font-size: 13px; min-height: 36px;">Email</a>
          <button type="button" class="button button-outline copy-article-link-btn" style="padding: 6px 14px; font-size: 13px; min-height: 36px;">Copy Link</button>
        </div>`;

      const copyBtn = modalBody.querySelector('.copy-article-link-btn');
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(shareUrl).then(() => {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => { copyBtn.textContent = 'Copy Link'; }, 2000);
          });
        });
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (window.history && window.history.replaceState && window.location.search.includes('article=')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.hash);
      }
    }

    const initialArticle = new URLSearchParams(window.location.search).get('article');
    if (initialArticle && window.take2Articles && window.take2Articles[initialArticle]) {
      openArticle(initialArticle);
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
      lbImg.alt = alt || '';
      lbCaption.textContent = alt || 'Take2 Collective Archive';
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
        const alt = this.getAttribute('data-lightbox-caption') || this.alt;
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

  // --- Newsletter Form Submission (Backend Persisted) ---
  function initNewsletterForm() {
    const legacyForms = document.querySelectorAll('.take2-newsletter-form');
    legacyForms.forEach(form => {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const edition = form.querySelector('input[name="newsletter_edition"]:checked')?.value || 'both';
        const msgBox = form.querySelector('.form-feedback');
        const submitBtn = form.querySelector('button[type="submit"]');
        const email = emailInput ? emailInput.value.trim() : '';

        if (!email) return;
        if (submitBtn) submitBtn.disabled = true;

        try {
          const res = await fetch('/api/newsletter/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, edition, consent: true, source: 'homepage' })
          });
          const data = await res.json();
          if (msgBox) {
            msgBox.className = `form-feedback ${res.ok && data.ok ? 'success' : 'error'}`;
            msgBox.textContent = data.ok
              ? (currentLang === 'mr'
                ? 'धन्यवाद! आपण टेक २ च्या मासिक पत्रिकेचे सदस्य झाला आहात.'
                : data.message)
              : (data.error || 'Please enter a valid email address.');
            msgBox.style.display = 'block';
          }
          if (res.ok && data.ok && emailInput) {
            emailInput.value = '';
          }
        } catch {
          if (msgBox) {
            msgBox.className = 'form-feedback error';
            msgBox.textContent = 'Unable to connect right now. Please try again.';
            msgBox.style.display = 'block';
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    });

    const apiForms = document.querySelectorAll('.take2-api-subscribe-form');
    apiForms.forEach(form => {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const nameInput = form.querySelector('input[name="name"]');
        const emailInput = form.querySelector('input[name="email"]');
        const consentInput = form.querySelector('input[name="consent"]');
        const statusEl = form.querySelector('.newsletter-form-status');
        const submitBtn = form.querySelector('button[type="submit"]');
        const source = form.getAttribute('data-source') || 'newsletter';

        const email = emailInput ? emailInput.value.trim() : '';
        const name = nameInput ? nameInput.value.trim() : '';
        const consent = consentInput ? consentInput.checked : true;

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          if (statusEl) {
            statusEl.className = 'newsletter-form-status is-error';
            statusEl.textContent = 'Please enter a valid email address.';
          }
          return;
        }
        if (!consent) {
          if (statusEl) {
            statusEl.className = 'newsletter-form-status is-error';
            statusEl.textContent = 'Please confirm your consent to subscribe.';
          }
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        if (statusEl) {
          statusEl.className = 'newsletter-form-status';
          statusEl.textContent = 'Saving your subscription...';
        }

        try {
          const res = await fetch('/api/newsletter/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, consent, edition: 'english', source })
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            if (statusEl) {
              statusEl.className = 'newsletter-form-status is-success';
              statusEl.textContent = data.message || 'Thank you for subscribing.';
            }
            if (emailInput) emailInput.value = '';
            if (nameInput) nameInput.value = '';
          } else {
            if (statusEl) {
              statusEl.className = 'newsletter-form-status is-error';
              statusEl.textContent = data.error || 'Unable to subscribe. Please check your email.';
            }
          }
        } catch {
          if (statusEl) {
            statusEl.className = 'newsletter-form-status is-error';
            statusEl.textContent = 'Network error while subscribing. Please try again.';
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    });
  }

  // --- Newsletter Article View Tracking, Qualified Reads, Dynamic Archive & Sharing ---
  function initArticleViewsAndSharing() {
    function getVisitorId() {
      let vid = sessionStorage.getItem('take2_vid');
      if (!vid) {
        vid = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        sessionStorage.setItem('take2_vid', vid);
      }
      return vid;
    }

    const mainEl = document.querySelector('main[data-article-slug]');
    if (mainEl) {
      const slug = mainEl.getAttribute('data-article-slug');
      const lang = mainEl.getAttribute('data-article-lang') || 'en';
      const visitorId = getVisitorId();
      if (slug) {
        fetch('/api/articles/view', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug, visitorId, language: lang })
        }).catch(() => {});

        // Qualified Read tracking: >= 15s active + >= 50% scroll depth
        const startTime = Date.now();
        let maxScroll = 0;
        let readSent = false;
        const checkRead = () => {
          if (readSent) return;
          const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const pct = Math.round((window.scrollY / docH) * 100);
          if (pct > maxScroll) maxScroll = pct;
          const elapsed = Date.now() - startTime;
          if (elapsed >= 15000 && maxScroll >= 50) {
            readSent = true;
            fetch('/api/articles/read', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ slug, visitorId, language: lang, durationMs: elapsed, scrollDepth: maxScroll })
            }).catch(() => {});
          }
        };
        window.addEventListener('scroll', checkRead, { passive: true });
        setTimeout(checkRead, 15500);
      }
    }

    // Load dynamically published CMS articles into newsletter.html
    const enGrid = document.querySelector('#english-newsletter .newsletter-archive-grid');
    const mrGrid = document.querySelector('#marathi-newsletter .newsletter-archive-grid');
    if (enGrid || mrGrid) {
      fetch('/api/articles/public')
        .then(r => r.json())
        .then(data => {
          if (!data || !data.ok || !Array.isArray(data.articles)) return;
          data.articles.forEach(art => {
            if (art.builtin) return;
            const targetGrid = art.language === 'mr' ? mrGrid : enGrid;
            if (!targetGrid) return;
            const item = document.createElement('article');
            item.className = 'newsletter-preview-item';
            item.innerHTML = `
              <div class="newsletter-preview-meta">
                <span class="newsletter-preview-date">${art.publishedAt || ''}</span>
                <span class="newsletter-preview-sep" aria-hidden="true">&middot;</span>
                <span class="newsletter-lang-tag">${art.category || ''}</span>
              </div>
              ${art.coverImageUrl ? `<img src="${art.coverImageUrl}" alt="${art.title}" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-bottom:14px;">` : ''}
              <h3><a href="${art.url}">${art.title}</a></h3>
              ${art.excerpt ? `<p class="newsletter-preview-excerpt">${art.excerpt}</p>` : ''}
              <div class="newsletter-preview-actions">
                <a class="button button-primary" href="${art.url}">Read Article &rarr;</a>
              </div>
            `;
            targetGrid.prepend(item);
          });
        })
        .catch(() => {});
    }

    function buildShareUrl(relPath) {
      if (!relPath) return window.location.href;
      try {
        return new URL(relPath, window.location.origin + '/').href;
      } catch {
        return window.location.href;
      }
    }

    document.querySelectorAll('.share-copy-btn').forEach(btn => {
      btn.addEventListener('click', async function () {
        const relPath = btn.getAttribute('data-share-path');
        const url = relPath ? buildShareUrl(relPath) : window.location.href;
        const originalText = btn.textContent;
        const feedback = btn.closest('.article-share-bar')?.querySelector('.share-feedback');
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(url);
          } else {
            const ta = document.createElement('textarea');
            ta.value = url;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          btn.textContent = 'Link Copied';
          if (feedback) feedback.textContent = 'Article link copied to clipboard.';
          setTimeout(() => {
            btn.textContent = originalText;
            if (feedback) feedback.textContent = '';
          }, 2400);
        } catch {
          if (feedback) feedback.textContent = url;
        }
      });
    });

    const pageUrl = encodeURIComponent(window.location.href);
    const pageTitle = encodeURIComponent(document.title.split('|')[0].trim() || 'Notes & Perspectives | Take2 Collective');

    document.querySelectorAll('.share-whatsapp-btn').forEach(a => {
      a.href = `https://wa.me/?text=${pageTitle}%20%E2%80%94%20${pageUrl}`;
    });
    document.querySelectorAll('.share-email-btn').forEach(a => {
      a.href = `mailto:?subject=${pageTitle}&body=Thought%20you%20might%20find%20this%20helpful:%20${pageUrl}`;
    });
    document.querySelectorAll('.share-linkedin-btn').forEach(a => {
      a.href = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
    });

    const modal = document.getElementById('infographicModal');
    const openBtn = document.getElementById('openInfographicModal');
    const closeBtn = document.getElementById('closeInfographicModal');
    if (modal && openBtn) {
      const close = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      };
      openBtn.addEventListener('click', () => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
      if (closeBtn) closeBtn.addEventListener('click', close);
      modal.querySelector('.modal-backdrop')?.addEventListener('click', close);
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
      });
    }
  }

  // --- Aspirants "What Brings You Here?" Expandable Entry Drawer ---
  function initAspirantsEntryDrawer() {
    const cards = document.querySelectorAll('button.aspirants-entry-card[data-entry-target]');
    const drawer = document.getElementById('aspirantsEntryDrawer');
    const closeBtn = document.getElementById('closeAspirantsDrawer');
    if (!cards.length || !drawer) return;

    const panels = drawer.querySelectorAll('.aspirants-entry-panel');
    let activeTarget = null;

    function closeDrawer() {
      activeTarget = null;
      drawer.hidden = true;
      panels.forEach(p => { p.hidden = true; });
      cards.forEach(c => {
        c.classList.remove('is-active');
        c.setAttribute('aria-expanded', 'false');
      });
    }

    function openPanel(targetId) {
      if (activeTarget === targetId) {
        closeDrawer();
        return;
      }
      activeTarget = targetId;
      drawer.hidden = false;
      panels.forEach(p => {
        p.hidden = p.id !== targetId;
      });
      cards.forEach(c => {
        const isMatch = c.getAttribute('data-entry-target') === targetId;
        c.classList.toggle('is-active', isMatch);
        c.setAttribute('aria-expanded', isMatch ? 'true' : 'false');
      });
      drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    cards.forEach(card => {
      card.addEventListener('click', function () {
        const targetId = card.getAttribute('data-entry-target');
        if (targetId) openPanel(targetId);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    drawer.querySelectorAll('.aspirants-drawer-ctas a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer();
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
        feedback.textContent = currentLang === 'mr'
          ? 'कृपया आपले नाव प्रविष्ट करा (किमान २ अक्षरे).'
          : 'Please enter your name (at least 2 characters).';
        feedback.style.display = 'block';
        if (nameInput) nameInput.focus();
        return;
      }

      if (!email || !emailRegex.test(email)) {
        feedback.className = 'contact-form-feedback error';
        feedback.textContent = currentLang === 'mr'
          ? 'कृपया एक वैध ईमेल पत्ता प्रविष्ट करा.'
          : 'Please enter a valid email address.';
        feedback.style.display = 'block';
        if (emailInput) emailInput.focus();
        return;
      }

      if (!topic) {
        feedback.className = 'contact-form-feedback error';
        feedback.textContent = currentLang === 'mr'
          ? 'कृपया विषयाची निवड करा.'
          : 'Please select an area of interest from the dropdown.';
        feedback.style.display = 'block';
        if (topicInput) topicInput.focus();
        return;
      }

      if (!message || message.length < 10) {
        feedback.className = 'contact-form-feedback error';
        feedback.textContent = currentLang === 'mr'
          ? 'कृपया किमान १० अक्षरांचा संदेश लिहा.'
          : 'Please share a brief note or context (at least 10 characters).';
        feedback.style.display = 'block';
        if (messageInput) messageInput.focus();
        return;
      }

      // Success state
      feedback.className = 'contact-form-feedback success';
      feedback.textContent = currentLang === 'mr'
        ? 'धन्यवाद! आपला संदेश प्राप्त झाला आहे. प्रचिती २४ ते ४८ तासांत आपल्याशी संपर्क साधेल.'
        : 'Thank you for reaching out! Your message has been received with care. Prachiti typically responds within 24-48 business hours.';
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
          pill.textContent = 'Green zone';
        }
        if (rangeText) rangeText.textContent = '(Score: 0 to 3)';
        if (msg) msg.textContent = "I'm relatively okay. I have the capacity to engage.";
        if (zoneGreen) zoneGreen.classList.add('active-zone');
      } else if (score <= 8) {
        // Amber Zone (4-8)
        if (pill) {
          pill.className = 'anxiety-zone-pill amber';
          pill.textContent = 'Amber zone';
        }
        if (rangeText) rangeText.textContent = '(Score: 4 to 8)';
        if (msg) msg.textContent = "Your anxiety is increasing. A pause may help before you engage further.";
        if (zoneAmber) zoneAmber.classList.add('active-zone');
      } else {
        // Red Zone (9-10)
        if (pill) {
          pill.className = 'anxiety-zone-pill red';
          pill.textContent = 'Red zone';
        }
        if (rangeText) rangeText.textContent = '(Score: 9 to 10)';
        if (msg) msg.textContent = "I'm extremely overwhelmed. Regulation comes first.";
        if (zoneRed) zoneRed.classList.add('active-zone');
      }
    }

    slider.addEventListener('input', function () {
      updateAnxietyState(this.value);
    });

    // Initialize with default value
    updateAnxietyState(slider.value);

    // Zone Drawer Panel (keeps 3 cards equal height above, opens full-width panel below)
    const drawerPanel = document.getElementById('zoneDrawerPanel');
    const expandBtns = document.querySelectorAll('.zone-expand-btn');
    let activeDrawerZone = null;

    function closeZoneDrawer() {
      if (!drawerPanel) return;
      drawerPanel.hidden = true;
      drawerPanel.innerHTML = '';
      drawerPanel.className = 'zone-drawer-panel';
      activeDrawerZone = null;
      expandBtns.forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
        const sym = btn.querySelector('.zone-expand-symbol');
        if (sym) sym.textContent = '+';
      });
    }

    expandBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetZone = btn.getAttribute('data-zone-target');
        if (!drawerPanel || !targetZone) return;

        if (activeDrawerZone === targetZone && !drawerPanel.hidden) {
          closeZoneDrawer();
          return;
        }

        const card = btn.closest('.anxiety-zone-card');
        const source = card ? card.querySelector('.zone-panel-source') : null;
        const badge = card ? card.querySelector('.zone-badge-num') : null;
        const title = card ? card.querySelector('h4') : null;
        if (!source) return;

        closeZoneDrawer();
        activeDrawerZone = targetZone;
        btn.setAttribute('aria-expanded', 'true');
        const sym = btn.querySelector('.zone-expand-symbol');
        if (sym) sym.textContent = '−';

        drawerPanel.className = `zone-drawer-panel ${targetZone}-zone`;
        drawerPanel.innerHTML = `
          <div class="zone-drawer-head">
            <div>
              <span class="zone-badge-num">${badge ? badge.textContent : ''}</span>
              <h4>${title ? title.textContent : ''}</h4>
            </div>
            <button type="button" class="zone-drawer-close" aria-label="Close strategies panel">&times;</button>
          </div>
          ${source.innerHTML}
        `;
        drawerPanel.hidden = false;

        const closeBtn = drawerPanel.querySelector('.zone-drawer-close');
        if (closeBtn) closeBtn.addEventListener('click', closeZoneDrawer);
      });
    });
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
      toggleBtn.textContent = isExpanded ? 'Hide Helplines ↑' : 'Show Helplines ↓';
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

  // --- DOM Ready ---
  document.addEventListener('DOMContentLoaded', function () {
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
    initArticleViewsAndSharing();
    initAspirantsEntryDrawer();
    initContactForm();
    initTestimonialSlider();
    initAnxietySlider();
    initCrisisToggle();
    initScrollExperience();
  });

})();
