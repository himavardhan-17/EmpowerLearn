

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  content_en: string;
  content_pb: string;
  content_hi: string;
  content_te: string;
  videoUrl?: string;
  quiz: Quiz;
};

export type Quiz = {
  title: string;
  questions: {
      question_en: string;
      question_pb: string;
      question_hi: string;
      question_te: string;
      options_en: string[];
      options_pb: string[];
      options_hi: string[];
      options_te: string[];
      correctAnswerIndex: number;
  }[];
}

/**
 * Represents a user in the system.
 * NOTE: In a real application, this data, especially the user's role, would be stored
 * in a secure database like Firestore, linked by the user's authentication UID.
 * For this prototype, we are using a mock data array.
 */
export type User = {
  id: string; // This would typically be the Firebase Auth UID.
  name: string;
  role: 'teacher' | 'student' | 'parent' | 'admin';
  avatarUrl: string;
  email: string;
  /** An array of student IDs. This is how we link a parent to their children. */
  studentIds?: string[];
}

export type Student = {
  id: string;
  name: string;
  class: string;
  avatarUrl: string;
  progress: number;
  status: 'On Track' | 'Needs Help' | 'Exceeding';
  attendance: { date: string; status: 'present' | 'absent' }[];
};

export const lessons: Lesson[] = [
  {
    id: '1',
    slug: 'introduction-to-computers',
    title: 'Introduction to Computers',
    description: 'Learn the basics of computer hardware, software, and operations.',
    imageUrl: 'https://picsum.photos/seed/l1/600/400',
    imageHint: 'computer desk',
    content_en: `
      <h3 class="font-headline text-xl font-semibold mb-2">What is a Computer?</h3>
      <p class="mb-4">A computer is an electronic device that manipulates information, or data. It has the ability to store, retrieve, and process data. You can use a computer to type documents, send email, play games, and browse the Web. It's composed of hardware and software.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Hardware vs. Software</h3>
      <p class="mb-4">Hardware is any part of your computer that has a physical structure, such as the keyboard or mouse. It also includes all of the computer's internal parts. Examples include the motherboard, CPU, and RAM.</p>
      <p>Software is any set of instructions that tells the hardware what to do and how to do it. Examples of software include web browsers, games, and word processors like Microsoft Word.</p>
    `,
    content_pb: `
      <h3 class="font-headline text-xl font-semibold mb-2">ਕੰਪਿਊਟਰ ਕੀ ਹੈ?</h3>
      <p class="mb-4">ਕੰਪਿਊਟਰ ਇੱਕ ਇਲੈਕਟ੍ਰਾਨਿਕ ਉਪਕਰਣ ਹੈ ਜੋ ਜਾਣਕਾਰੀ, ਜਾਂ ਡੇਟਾ ਨੂੰ ਹੇਰਾਫੇਰੀ ਕਰਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਡੇਟਾ ਨੂੰ ਸਟੋਰ ਕਰਨ, ਮੁੜ ਪ੍ਰਾਪਤ ਕਰਨ ਅਤੇ ਪ੍ਰਕਿਰਿਆ ਕਰਨ ਦੀ ਸਮਰੱਥਾ ਹੈ। ਤੁਸੀਂ ਦਸਤਾਵੇਜ਼ ਟਾਈਪ ਕਰਨ, ਈਮੇਲ ਭੇਜਣ, ਗੇਮਾਂ ਖੇਡਣ ਅਤੇ ਵੈੱਬ ਬ੍ਰਾਊਜ਼ ਕਰਨ ਲਈ ਕੰਪਿਊਟਰ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹੋ। ਇਹ ਹਾਰਡਵੇਅਰ ਅਤੇ ਸੌਫਟਵੇਅਰ ਦਾ ਬਣਿਆ ਹੁੰਦਾ ਹੈ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਹਾਰਡਵੇਅਰ ਬਨਾਮ ਸੌਫਟਵੇਅਰ</h3>
      <p class="mb-4">ਹਾਰਡਵੇਅਰ ਤੁਹਾਡੇ ਕੰਪਿਊਟਰ ਦਾ ਕੋਈ ਵੀ ਹਿੱਸਾ ਹੈ ਜਿਸਦੀ ਭੌਤਿਕ ਬਣਤਰ ਹੈ, ਜਿਵੇਂ ਕਿ ਕੀਬੋਰਡ ਜਾਂ ਮਾਊਸ। ਇਸ ਵਿੱਚ ਕੰਪਿਊਟਰ ਦੇ ਸਾਰੇ ਅੰਦਰੂਨੀ ਹਿੱਸੇ ਵੀ ਸ਼ਾਮਲ ਹਨ। ਉਦਾਹਰਨਾਂ ਵਿੱਚ ਮਦਰਬੋਰਡ, CPU, ਅਤੇ RAM ਸ਼ਾਮਲ ਹਨ।</p>
      <p>ਸੌਫਟਵੇਅਰ ਹਿਦਾਇਤਾਂ ਦਾ ਕੋਈ ਵੀ ਸੈੱਟ ਹੈ ਜੋ ਹਾਰਡਵੇਅਰ ਨੂੰ ਦੱਸਦਾ ਹੈ ਕਿ ਕੀ ਕਰਨਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ਕਿਵੇਂ ਕਰਨਾ ਹੈ। ਸੌਫਟਵੇਅਰ ਦੀਆਂ ਉਦਾਹਰਨਾਂ ਵਿੱਚ ਵੈੱਬ ਬ੍ਰਾਊਜ਼ਰ, ਗੇਮਾਂ, ਅਤੇ ਮਾਈਕ੍ਰੋਸਾਫਟ ਵਰਡ ਵਰਗੇ ਵਰਡ ਪ੍ਰੋਸੈਸਰ ਸ਼ਾਮਲ ਹਨ।</p>
    `,
    content_hi: `
      <h3 class="font-headline text-xl font-semibold mb-2">कंप्यूटर क्या है?</h3>
      <p class="mb-4">कंप्यूटर एक इलेक्ट्रॉनिक उपकरण है जो सूचना, या डेटा में हेरफेर करता है। इसमें डेटा को स्टोर करने, पुनर्प्राप्त करने और संसाधित करने की क्षमता है। आप दस्तावेज़ टाइप करने, ईमेल भेजने, गेम खेलने और वेब ब्राउज़ करने के लिए कंप्यूटर का उपयोग कर सकते हैं। यह हार्डवेयर और सॉफ्टवेयर से बना है।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">हार्डवेयर बनाम सॉफ्टवेयर</h3>
      <p class="mb-4">हार्डवेयर आपके कंप्यूटर का कोई भी हिस्सा है जिसकी भौतिक संरचना होती है, जैसे कीबोर्ड या माउस। इसमें कंप्यूटर के सभी आंतरिक भाग भी शामिल हैं। उदाहरणों में मदरबोर्ड, सीपीयू और रैम शामिल हैं।</p>
      <p>सॉफ्टवेयर निर्देशों का कोई भी सेट है जो हार्डवेयर को बताता है कि क्या करना है और इसे कैसे करना है। सॉफ्टवेयर के उदाहरणों में वेब ब्राउज़र, गेम और माइक्रोसॉफ्ट वर्ड जैसे वर्ड प्रोसेसर शामिल हैं।</p>
    `,
    content_te: `
      <h3 class="font-headline text-xl font-semibold mb-2">కంప్యూటర్ అంటే ఏమిటి?</h3>
      <p class="mb-4">కంప్యూటర్ అనేది సమాచారాన్ని లేదా డేటాను మార్చే ఎలక్ట్రానిక్ పరికరం. దీనికి డేటాను నిల్వచేయడం, తిరిగి పొందడం మరియు ప్రాసెస్ చేసే సామర్థ్యం ఉంది. మీరు పత్రాలను టైప్ చేయడానికి, ఇమెయిల్ పంపడానికి, ఆటలు ఆడటానికి మరియు వెబ్‌ను బ్రౌజ్ చేయడానికి కంప్యూటర్‌ను ఉపయోగించవచ్చు. ఇది హార్డ్‌వేర్ మరియు సాఫ్ట్‌వేర్‌తో కూడి ఉంటుంది.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">హార్డ్‌వేర్ వర్సెస్ సాఫ్ట్‌వేర్</h3>
      <p class="mb-4">హార్డ్‌వేర్ అనేది మీ కంప్యూటర్‌లో కీబోర్డ్ లేదా మౌస్ వంటి భౌతిక నిర్మాణాన్ని కలిగి ఉన్న ఏదైనా భాగం. ఇందులో కంప్యూటర్ యొక్క అన్ని అంతర్గత భాగాలు కూడా ఉంటాయి. ఉదాహరణలలో మదర్‌బోర్డు, సిపియు మరియు ర్యామ్ ఉన్నాయి.</p>
      <p>సాఫ్ట్‌వేర్ అనేది హార్డ్‌వేర్‌కు ఏమి చేయాలో మరియు ఎలా చేయాలో చెప్పే సూచనల సమితి. సాఫ్ట్‌వేర్ ఉదాహరణలలో వెబ్ బ్రౌజర్‌లు, ఆటలు మరియు మైక్రోసాఫ్ట్ వర్డ్ వంటి వర్డ్ ప్రాసెసర్‌లు ఉన్నాయి.</p>
    `,
    videoUrl: 'https://www.youtube.com/watch?v=7c0Irs9j71s',
    quiz: {
      title: "Introduction to Computers",
      questions: [
        {
          question_en: 'What is the physical part of a computer called?',
          question_pb: 'ਕੰਪਿਊਟਰ ਦੇ ਭੌਤਿਕ ਹਿੱਸੇ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?',
          question_hi: 'कंप्यूटर के भौतिक भाग को क्या कहा जाता है?',
          question_te: 'కంప్యూటర్ యొక్క భౌతిక భాగాన్ని ఏమంటారు?',
          options_en: ['Software', 'Hardware', 'OS', 'Application'],
          options_pb: ['ਸਾਫਟਵੇਅਰ', 'ਹਾਰਡਵੇਅਰ', 'OS', 'ਐਪਲੀਕੇਸ਼ਨ'],
          options_hi: ['सॉफ्टवेयर', 'हार्डवेयर', 'ओएस', 'एप्लीकेशन'],
          options_te: ['సాఫ్ట్‌వేర్', 'హార్డ్‌వేర్', 'OS', 'అప్లికేషన్'],
          correctAnswerIndex: 1,
        },
        {
          question_en: 'Which of these is NOT a function of a computer?',
          question_pb: 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਕੰਪਿਊਟਰ ਦਾ ਕੰਮ ਨਹੀਂ ਹੈ?',
          question_hi: 'इनमें से कौन सा कंप्यूटर का कार्य नहीं है?',
          question_te: 'వీటిలో ఏది కంప్యూటర్ యొక్క పని కాదు?',
          options_en: ['Process data', 'Store data', 'Think independently', 'Retrieve data'],
          options_pb: ['ਡੇਟਾ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਰੋ', 'ਡੇਟਾ ਸਟੋਰ ਕਰੋ', 'ਸੁਤੰਤਰ ਤੌਰ ਤੇ ਸੋਚੋ', 'ਡੇਟਾ ਮੁੜ ਪ੍ਰਾਪਤ ਕਰੋ'],
          options_hi: ['डेटा संसाधित करें', 'डेटा स्टोर करें', 'स्वतंत्र रूप से सोचें', 'डेटा पुनर्प्राप्त करें'],
          options_te: ['డేటాను ప్రాసెస్ చేయండి', 'డేటాను నిల్వ చేయండి', 'స్వతంత్రంగా ఆలోచించండి', 'డేటాను తిరిగి పొందండి'],
          correctAnswerIndex: 2,
        },
      ],
    },
  },
  {
    id: '2',
    slug: 'internet-safety',
    title: 'Internet Safety',
    description: 'Understand how to stay safe and secure while using the internet.',
    imageUrl: 'https://picsum.photos/seed/l2/600/400',
    imageHint: 'internet security',
    content_en: `
      <h3 class="font-headline text-xl font-semibold mb-2">Strong Passwords</h3>
      <p class="mb-4">A strong password is your first line of defense. Use a mix of uppercase and lowercase letters, numbers, and symbols. Make it long (at least 12 characters) and unique for each account. Avoid using personal information like your name or birthday.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Phishing Scams</h3>
      <p>Phishing is a type of cyber attack where attackers try to trick you into giving them your personal information. Be wary of emails or messages asking for passwords, credit card numbers, or other sensitive data. Do not click on suspicious links or download attachments from unknown senders.</p>
    `,
    content_pb: `
      <h3 class="font-headline text-xl font-semibold mb-2">ਮਜ਼ਬੂਤ ​​ਪਾਸਵਰਡ</h3>
      <p class="mb-4">ਇੱਕ ਮਜ਼ਬੂਤ ​​ਪਾਸਵਰਡ ਤੁਹਾਡੀ ਰੱਖਿਆ ਦੀ ਪਹਿਲੀ ਲਾਈਨ ਹੈ। ਵੱਡੇ ਅਤੇ ਛੋਟੇ ਅੱਖਰਾਂ, ਸੰਖਿਆਵਾਂ ਅਤੇ ਚਿੰਨ੍ਹਾਂ ਦੇ ਮਿਸ਼ਰਣ ਦੀ ਵਰਤੋਂ ਕਰੋ। ਇਸ ਨੂੰ ਹਰੇਕ ਖਾਤੇ ਲਈ ਲੰਬਾ (ਘੱਟੋ ਘੱਟ 12 ਅੱਖਰ) ਅਤੇ ਵਿਲੱਖਣ ਬਣਾਓ। ਆਪਣੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਜਿਵੇਂ ਕਿ ਤੁਹਾਡਾ ਨਾਮ ਜਾਂ ਜਨਮਦਿਨ ਵਰਤਣ ਤੋਂ ਪਰਹੇਜ਼ ਕਰੋ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਫਿਸ਼ਿੰਗ ਘੁਟਾਲੇ</h3>
      <p>ਫਿਸ਼ਿੰਗ ਇਕ ਕਿਸਮ ਦਾ ਸਾਈਬਰ ਹਮਲਾ ਹੈ ਜਿੱਥੇ ਹਮਲਾਵਰ ਤੁਹਾਨੂੰ ਧੋਖਾ ਦੇ ਕੇ ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦੇ ਹਨ। ਪਾਸਵਰਡ, ਕ੍ਰੈਡਿਟ ਕਾਰਡ ਨੰਬਰ, ਜਾਂ ਹੋਰ ਸੰਵੇਦਨਸ਼ੀਲ ਡੇਟਾ ਮੰਗਣ ਵਾਲੀਆਂ ਈਮੇਲਾਂ ਜਾਂ ਸੰਦੇਸ਼ਾਂ ਤੋਂ ਸਾਵਧਾਨ ਰਹੋ। ਸ਼ੱਕੀ ਲਿੰਕਾਂ 'ਤੇ ਕਲਿੱਕ ਨਾ ਕਰੋ ਜਾਂ ਅਣਜਾਣ ਭੇਜਣ ਵਾਲਿਆਂ ਤੋਂ ਅਟੈਚਮੈਂਟਾਂ ਨੂੰ ਡਾਉਨਲੋਡ ਨਾ ਕਰੋ।</p>
    `,
    content_hi: `
      <h3 class="font-headline text-xl font-semibold mb-2">मजबूत पासवर्ड</h3>
      <p class="mb-4">एक मजबूत पासवर्ड आपकी रक्षा की पहली पंक्ति है। अपरकेस और लोअरकेस अक्षरों, संख्याओं और प्रतीकों के मिश्रण का उपयोग करें। इसे प्रत्येक खाते के लिए लंबा (कम से-कम 12 अक्षर) और अद्वितीय बनाएं। अपने नाम या जन्मदिन जैसी व्यक्तिगत जानकारी का उपयोग करने से बचें।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">फ़िशिंग घोटाले</h3>
      <p>फ़िशिंग एक प्रकार का साइबर हमला है जहाँ हमलावर आपको धोखा देकर आपकी व्यक्तिगत जानकारी देने की कोशिश करते हैं। पासवर्ड, क्रेडिट कार्ड नंबर या अन्य संवेदनशील डेटा मांगने वाले ईमेल या संदेशों से सावधान रहें। संदिग्ध लिंक पर क्लिक न करें या अज्ञात प्रेषकों से अटैचमेंट डाउनलोड न करें।</p>
    `,
    content_te: `
      <h3 class="font-headline text-xl font-semibold mb-2">బలమైన పాస్‌వర్డ్‌లు</h3>
      <p class="mb-4">బలమైన పాస్‌వర్డ్ మీ మొదటి రక్షణ శ్రేణి. పెద్ద మరియు చిన్న అక్షరాలు, సంఖ్యలు మరియు చిహ్నాల మిశ్రమాన్ని ఉపయోగించండి. ప్రతి ఖాతాకు దీనిని పొడవుగా (కనీసం 12 అక్షరాలు) మరియు ప్రత్యేకంగా చేయండి. మీ పేరు లేదా పుట్టినరోజు వంటి వ్యక్తిగత సమాచారాన్ని ఉపయోగించడం మానుకోండి.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ఫిషింగ్ స్కామ్‌లు</h3>
      <p>ఫిషింగ్ అనేది ఒక రకమైన సైబర్ దాడి, ఇక్కడ దాడి చేసేవారు మిమ్మల్ని మోసగించి మీ వ్యక్తిగత సమాచారాన్ని ఇవ్వడానికి ప్రయత్నిస్తారు. పాస్‌వర్డ్‌లు, క్రెడిట్ కార్డ్ నంబర్‌లు లేదా ఇతర సున్నితమైన డేటాను అడిగే ఇమెయిల్‌లు లేదా సందేశాల పట్ల జాగ్రత్తగా ఉండండి. అనుమానాస్పద లింక్‌లపై క్లిక్ చేయవద్దు లేదా తెలియని పంపినవారి నుండి జోడింపులను డౌన్‌లోడ్ చేయవద్దు.</p>
    `,
    quiz: {
      title: "Internet Safety",
      questions: [
        {
          question_en: 'What is a key characteristic of a strong password?',
          question_pb: 'ਇੱਕ ਮਜ਼ਬੂਤ ​​ਪਾਸਵਰਡ ਦੀ ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾ ਕੀ ਹੈ?',
          question_hi: 'एक मजबूत पासवर्ड की मुख्य विशेषता क्या है?',
          question_te: 'బలమైన పాస్‌వర్డ్ యొక్క ముఖ్య లక్షణం ఏమిటి?',
          options_en: ['Short and easy to remember', 'Uses your birthday', 'Long, complex, and unique', 'The same for all accounts'],
          options_pb: ['ਛੋਟਾ ਅਤੇ ਯਾਦ ਰੱਖਣ ਵਿੱਚ ਆਸਾਨ', 'ਤੁਹਾਡੇ ਜਨਮਦਿਨ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ', 'ਲੰਬਾ, ਗੁੰਝਲਦਾਰ, ਅਤੇ ਵਿਲੱਖਣ', 'ਸਾਰੇ ਖਾਤਿਆਂ ਲਈ ਇੱਕੋ ਜਿਹਾ'],
          options_hi: ['छोटा और याद रखने में आसान', 'आपके जन्मदिन का उपयोग करता है', 'लंबा, जटिल और अद्वितीय', 'सभी खातों के लिए समान'],
          options_te: ['చిన్నది మరియు గుర్తుంచుకోవడం సులభం', 'మీ పుట్టినరోజును ఉపయోగిస్తుంది', 'పొడవైన, సంక్లిష్టమైన మరియు ప్రత్యేకమైనది', 'అన్ని ఖాతాలకు ఒకే విధంగా ఉంటుంది'],
          correctAnswerIndex: 2,
        },
      ],
    },
  },
  {
    id: '3',
    slug: 'ms-office-basics',
    title: 'MS Office Basics',
    description: 'Get started with Microsoft Word, Excel, and PowerPoint.',
    imageUrl: 'https://picsum.photos/seed/l3/600/400',
    imageHint: 'office software',
    content_en: `
      <h3 class="font-headline text-xl font-semibold mb-2">Microsoft Word</h3>
      <p class="mb-4">Microsoft Word is a word processor used for creating text documents like letters, reports, and essays. You can format text, add images, create tables, and check for spelling and grammar errors.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Microsoft Excel</h3>
      <p class="mb-4">Microsoft Excel is a spreadsheet program. It's used for organizing data in rows and columns, performing calculations with formulas, and creating charts and graphs to visualize data.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Microsoft PowerPoint</h3>
      <p>Microsoft PowerPoint is a presentation software. It allows you to create slideshows with text, images, and animations to present information to an audience.</p>
    `,
    content_pb: `
      <h3 class="font-headline text-xl font-semibold mb-2">ਮਾਈਕ੍ਰੋਸਾੱਫਟ ਵਰਡ</h3>
      <p class="mb-4">ਮਾਈਕ੍ਰੋਸਾੱਫਟ ਵਰਡ ਇੱਕ ਵਰਡ ਪ੍ਰੋਸੈਸਰ ਹੈ ਜੋ ਪੱਤਰਾਂ, ਰਿਪੋਰਟਾਂ ਅਤੇ ਲੇਖਾਂ ਵਰਗੇ ਟੈਕਸਟ ਦਸਤਾਵੇਜ਼ ਬਣਾਉਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਤੁਸੀਂ ਟੈਕਸਟ ਨੂੰ ਫਾਰਮੈਟ ਕਰ ਸਕਦੇ ਹੋ, ਚਿੱਤਰ ਸ਼ਾਮਲ ਕਰ ਸਕਦੇ ਹੋ, ਟੇਬਲ ਬਣਾ ਸਕਦੇ ਹੋ, ਅਤੇ ਸਪੈਲਿੰਗ ਅਤੇ ਵਿਆਕਰਣ ਦੀਆਂ ਗਲਤੀਆਂ ਦੀ ਜਾਂਚ ਕਰ ਸਕਦੇ ਹੋ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਮਾਈਕ੍ਰੋਸਾਫਟ ਐਕਸਲ</h3>
      <p class="mb-4">ਮਾਈਕ੍ਰੋਸਾਫਟ ਐਕਸਲ ਇੱਕ ਸਪ੍ਰੈਡਸ਼ੀਟ ਪ੍ਰੋਗਰਾਮ ਹੈ। ਇਹ ਕਤਾਰਾਂ ਅਤੇ ਕਾਲਮਾਂ ਵਿੱਚ ਡੇਟਾ ਨੂੰ ਵਿਵਸਥਿਤ ਕਰਨ, ਫਾਰਮੂਲਿਆਂ ਨਾਲ ਗਣਨਾ ਕਰਨ, ਅਤੇ ਡੇਟਾ ਦੀ ਕਲਪਨਾ ਕਰਨ ਲਈ ਚਾਰਟ ਅਤੇ ਗ੍ਰਾਫ ਬਣਾਉਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਮਾਈਕ੍ਰੋਸਾਫਟ ਪਾਵਰਪੁਆਇੰਟ</h3>
      <p>ਮਾਈਕ੍ਰੋਸਾਫਟ ਪਾਵਰਪੁਆਇੰਟ ਇੱਕ ਪੇਸ਼ਕਾਰੀ ਸੌਫਟਵੇਅਰ ਹੈ। ਇਹ ਤੁਹਾਨੂੰ ਦਰਸ਼ਕਾਂ ਨੂੰ ਜਾਣਕਾਰੀ ਪੇਸ਼ ਕਰਨ ਲਈ ਟੈਕਸਟ, ਚਿੱਤਰਾਂ ਅਤੇ ਐਨੀਮੇਸ਼ਨਾਂ ਨਾਲ ਸਲਾਈਡਸ਼ੋ ਬਣਾਉਣ ਦੀ ਆਗਿਆ ਦਿੰਦਾ ਹੈ।</p>
    `,
    content_hi: `
      <h3 class="font-headline text-xl font-semibold mb-2">माइक्रोसॉफ्ट वर्ड</h3>
      <p class="mb-4">माइक्रोसॉफ्ट वर्ड एक वर्ड प्रोसेसर है जिसका उपयोग पत्र, रिपोर्ट और निबंध जैसे टेक्स्ट दस्तावेज़ बनाने के लिए किया जाता है। आप टेक्स्ट को प्रारूपित कर सकते हैं, चित्र जोड़ सकते हैं, टेबल बना सकते हैं और वर्तनी और व्याकरण की त्रुटियों की जांच कर सकते हैं।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">माइक्रोसॉफ्ट एक्सेल</h3>
      <p class="mb-4">माइक्रोसॉफ्ट एक्सेल एक स्प्रेडशीट प्रोग्राम है। इसका उपयोग पंक्तियों और स्तंभों में डेटा व्यवस्थित करने, सूत्रों के साथ गणना करने और डेटा की कल्पना करने के लिए चार्ट और ग्राफ़ बनाने के लिए किया जाता है।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">माइक्रोसॉफ्ट पावरपॉइंट</h3>
      <p>माइक्रोसॉफ्ट पावरपॉइंट एक प्रेजेंटेशन सॉफ्टवेयर है। यह आपको दर्शकों को जानकारी प्रस्तुत करने के लिए टेक्स्ट, छवियों और एनिमेशन के साथ स्लाइडशो बनाने की अनुमति देता है।</p>
    `,
    content_te: `
      <h3 class="font-headline text-xl font-semibold mb-2">మైక్రోసాఫ్ట్ వర్డ్</h3>
      <p class="mb-4">మైక్రోసాఫ్ట్ వర్డ్ అనేది ఉత్తరాలు, నివేదికలు మరియు వ్యాసాలు వంటి టెక్స్ట్ పత్రాలను సృష్టించడానికి ఉపయోగించే వర్డ్ ప్రాసెసర్. మీరు టెక్స్ట్‌ను ఫార్మాట్ చేయవచ్చు, చిత్రాలను జోడించవచ్చు, పట్టికలను సృష్టించవచ్చు మరియు స్పెల్లింగ్ మరియు వ్యాకరణ దోషాలను తనిఖీ చేయవచ్చు.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">మైక్రోసాఫ్ట్ ఎక్సెల్</h3>
      <p class="mb-4">మైక్రోసాఫ్ట్ ఎక్సెల్ ఒక స్ప్రెడ్‌షీట్ ప్రోగ్రామ్. ఇది వరుసలు మరియు నిలువు వరుసలలో డేటాను నిర్వహించడానికి, సూత్రాలతో గణనలను నిర్వహించడానికి మరియు డేటాను దృశ్యమానం చేయడానికి చార్ట్‌లు మరియు గ్రాఫ్‌లను సృష్టించడానికి ఉపయోగించబడుతుంది.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">మైక్రోసాఫ్ట్ పవర్‌పాయింట్</h3>
      <p>మైక్రోసాఫ్ట్ పవర్‌పాయింట్ ఒక ప్రెజెంటేషన్ సాఫ్ట్‌వేర్. ప్రేక్షకుల ముందు సమాచారాన్ని ప్రదర్శించడానికి టెక్స్ట్, చిత్రాలు మరియు యానిమేషన్‌లతో స్లైడ్‌షోలను సృష్టించడానికి ఇది మిమ్మల్ని అనుమతిస్తుంది.</p>
    `,
    quiz: {
      title: "MS Office Basics",
      questions: [
        {
          question_en: 'Which application is best for creating a text document?',
          question_pb: 'ਇੱਕ ਟੈਕਸਟ ਦਸਤਾਵੇਜ਼ ਬਣਾਉਣ ਲਈ ਕਿਹੜੀ ਐਪਲੀਕੇਸ਼ਨ ਸਭ ਤੋਂ ਵਧੀਆ ਹੈ?',
          question_hi: 'एक टेक्स्ट दस्तावेज़ बनाने के लिए कौन सा एप्लिकेशन सबसे अच्छा है?',
          question_te: 'టెక్స్ట్ పత్రాన్ని సృష్టించడానికి ఏ అప్లికేషన్ ఉత్తమమైనది?',
          options_en: ['Excel', 'PowerPoint', 'Word', 'Paint'],
          options_pb: ['ਐਕਸਲ', 'ਪਾਵਰਪੁਆਇੰਟ', 'ਵਰਡ', 'ਪੇਂਟ'],
          options_hi: ['एक्सेल', 'पावरपॉइंट', 'वर्ड', 'पेंट'],
          options_te: ['ఎక్సెల్', 'పవర్‌పాయింట్', 'వర్డ్', 'పెయింట్'],
          correctAnswerIndex: 2,
        },
      ],
    },
  },
  {
    id: '4',
    slug: 'typing-practice',
    title: 'Typing Practice',
    description: 'Improve your typing speed and accuracy with guided exercises.',
    imageUrl: 'https://picsum.photos/seed/l4/600/400',
    imageHint: 'typing keyboard',
    content_en: `
      <h3 class="font-headline text-xl font-semibold mb-2">The Home Row</h3>
      <p class="mb-4">The foundation of touch typing is the home row. For the left hand, your fingers rest on A, S, D, and F. For the right hand, they rest on J, K, L, and the semicolon (;). Your thumbs should rest on the space bar. Always return your fingers to the home row after pressing any other key.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Posture Matters</h3>
      <p>Sit up straight, keep your feet flat on the floor, and position your monitor at eye level. Your wrists should be straight, not bent. Good posture prevents fatigue and injury.</p>
    `,
    content_pb: `
      <h3 class="font-headline text-xl font-semibold mb-2">ਹੋਮ ਰੋ</h3>
      <p class="mb-4">ਟਚ ਟਾਈਪਿੰਗ ਦੀ ਨੀਂਹ ਹੋਮ ਰੋ ਹੈ। ਖੱਬੇ ਹੱਥ ਲਈ, ਤੁਹਾਡੀਆਂ ਉਂਗਲਾਂ A, S, D, ਅਤੇ F 'ਤੇ ਟਿਕੀਆਂ ਹੁੰਦੀਆਂ ਹਨ। ਸੱਜੇ ਹੱਥ ਲਈ, ਉਹ J, K, L, ਅਤੇ ਸੈਮੀਕੋਲਨ (;) 'ਤੇ ਟਿਕੀਆਂ ਹੁੰਦੀਆਂ ਹਨ। ਤੁਹਾਡੇ ਅੰਗੂਠੇ ਸਪੇਸ ਬਾਰ 'ਤੇ ਟਿਕੇ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ। ਕਿਸੇ ਹੋਰ ਕੁੰਜੀ ਨੂੰ ਦਬਾਉਣ ਤੋਂ ਬਾਅਦ ਹਮੇਸ਼ਾ ਆਪਣੀਆਂ ਉਂਗਲਾਂ ਨੂੰ ਹੋਮ ਰੋ 'ਤੇ ਵਾਪਸ ਲਿਆਓ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਮੁਦਰਾ ਮਾਇਨੇ ਰੱਖਦੀ ਹੈ</h3>
      <p>ਸਿੱਧੇ ਬੈਠੋ, ਆਪਣੇ ਪੈਰਾਂ ਨੂੰ ਫਰਸ਼ 'ਤੇ ਸਮਤਲ ਰੱਖੋ, ਅਤੇ ਆਪਣੇ ਮਾਨੀਟਰ ਨੂੰ ਅੱਖਾਂ ਦੇ ਪੱਧਰ 'ਤੇ ਰੱਖੋ। ਤੁਹਾਡੀਆਂ ਕੂਹਣੀਆਂ ਸਿੱਧੀਆਂ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ, ਝੁਕੀਆਂ ਨਹੀਂ। ਚੰਗੀ ਮੁਦਰਾ ਥਕਾਵਟ ਅਤੇ ਸੱਟ ਨੂੰ ਰੋਕਦੀ ਹੈ।</p>
    `,
    content_hi: `
      <h3 class="font-headline text-xl font-semibold mb-2">होम रो</h3>
      <p class="mb-4">टच टाइपिंग की नींव होम रो है। बाएं हाथ के लिए, आपकी उंगलियां A, S, D, और F पर टिकी होती हैं। दाएं हाथ के लिए, वे J, K, L, और अर्धविराम (;) पर टिकी होती हैं। आपके अंगूठे स्पेस बार पर टिके होने चाहिए। किसी भी अन्य कुंजी को दबाने के बाद हमेशा अपनी उंगलियों को होम रो पर वापस लाएं।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">आसन मायने रखता है</h3>
      <p>सीधे बैठें, अपने पैरों को फर्श पर सपाट रखें, और अपने मॉनिटर को आंखों के स्तर पर रखें। आपकी कलाइयां सीधी होनी चाहिए, झुकी हुई नहीं। अच्छी मुद्रा थकान और चोट से बचाती है।</p>
    `,
    content_te: `
      <h3 class="font-headline text-xl font-semibold mb-2">హోమ్ రో</h3>
      <p class="mb-4">టచ్ టైపింగ్ యొక్క పునాది హోమ్ రో. ఎడమ చేతికి, మీ వేళ్లు A, S, D, మరియు F లపై ఉంటాయి. కుడి చేతికి, అవి J, K, L, మరియు సెమికోలన్ (;) పై ఉంటాయి. మీ బొటనవేళ్లు స్పేస్ బార్‌పై ఉండాలి. ఏదైనా ఇతర కీని నొక్కిన తర్వాత మీ వేళ్లను ఎల్లప్పుడూ హోమ్ రోకి తిరిగి తీసుకురండి.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">భంగిమ ముఖ్యం</h3>
      <p>నిటారుగా కూర్చోండి, మీ పాదాలను నేలపై ఫ్లాట్‌గా ఉంచండి మరియు మీ మానిటర్‌ను కంటి స్థాయిలో ఉంచండి. మీ మణికట్టు నిటారుగా ఉండాలి, వంగి ఉండకూడదు. మంచి భంగిమ అలసట మరియు గాయాన్ని నివారిస్తుంది.</p>
    `,
    quiz: {
      title: "Typing Practice",
      questions: [
        {
          question_en: 'Which of these is a home row key?',
          question_pb: 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਇੱਕ ਹੋਮ ਰੋ ਕੀ ਹੈ?',
          question_hi: 'इनमें से कौन सी एक होम रो की है?',
          question_te: 'వీటిలో ఏది హోమ్ రో కీ?',
          options_en: ['Q', 'F', 'Z', 'P'],
          options_pb: ['Q', 'F', 'Z', 'P'],
          options_hi: ['Q', 'F', 'Z', 'P'],
          options_te: ['Q', 'F', 'Z', 'P'],
          correctAnswerIndex: 1,
        },
      ],
    },
  },
  {
    id: '5',
    slug: 'digital-payments',
    title: 'Digital Payments',
    description: 'Learn about various methods of digital payments like UPI and e-wallets.',
    imageUrl: 'https://picsum.photos/seed/l5/600/400',
    imageHint: 'mobile payment',
    content_en: `
      <h3 class="font-headline text-xl font-semibold mb-2">What are Digital Payments?</h3>
      <p class="mb-4">Digital payments are transactions made using digital or online modes, without the physical exchange of cash. This can be done through various methods like mobile banking, UPI, and e-wallets.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Understanding UPI</h3>
      <p class="mb-4">Unified Payments Interface (UPI) is a system that powers multiple bank accounts into a single mobile application (of any participating bank), merging several banking features, seamless fund routing & merchant payments into one hood. It also caters to the “Peer to Peer” collect request which can be scheduled and paid as per requirement and convenience.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">E-Wallets</h3>
      <p>An e-wallet is a type of electronic card which is used for transactions made online through a computer or a smartphone. An e-wallet needs to be linked with the individual's bank account to make payments. Examples include Paytm, Google Pay, and PhonePe.</p>
    `,
    content_pb: `
      <h3 class="font-headline text-xl font-semibold mb-2">ਡਿਜੀਟਲ ਭੁਗਤਾਨ ਕੀ ਹਨ?</h3>
      <p class="mb-4">ਡਿਜੀਟਲ ਭੁਗਤਾਨ ਡਿਜੀਟਲ ਜਾਂ ਔਨਲਾਈਨ ਢੰਗਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤੇ ਗਏ ਲੈਣ-ਦੇਣ ਹਨ, ਬਿਨਾਂ ਨਕਦੀ ਦੇ ਭੌਤਿਕ ਵਟਾਂਦਰੇ ਦੇ। ਇਹ ਮੋਬਾਈਲ ਬੈਂਕਿੰਗ, UPI, ਅਤੇ ਈ-ਵਾਲਿਟ ਵਰਗੇ ਵੱਖ-ਵੱਖ ਤਰੀਕਿਆਂ ਰਾਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">UPI ਨੂੰ ਸਮਝਣਾ</h3>
      <p class="mb-4">ਯੂਨੀਫਾਈਡ ਪੇਮੈਂਟਸ ਇੰਟਰਫੇਸ (UPI) ਇੱਕ ਅਜਿਹੀ ਪ੍ਰਣਾਲੀ ਹੈ ਜੋ ਇੱਕ ਸਿੰਗਲ ਮੋਬਾਈਲ ਐਪਲੀਕੇਸ਼ਨ (ਕਿਸੇ ਵੀ ਭਾਗ ਲੈਣ ਵਾਲੇ ਬੈਂਕ ਦੀ) ਵਿੱਚ ਕਈ ਬੈਂਕ ਖਾਤਿਆਂ ਨੂੰ ਸ਼ਕਤੀ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ, ਕਈ ਬੈਂਕਿੰਗ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ, ਸਹਿਜ ਫੰਡ ਰੂਟਿੰਗ ਅਤੇ ਵਪਾਰੀ ਭੁਗਤਾਨਾਂ ਨੂੰ ਇੱਕ ਹੁੱਡ ਵਿੱਚ ਮਿਲਾਉਂਦੀ ਹੈ। ਇਹ "ਪੀਅਰ ਟੂ ਪੀਅਰ" ਇਕੱਠਾ ਕਰਨ ਦੀ ਬੇਨਤੀ ਨੂੰ ਵੀ ਪੂਰਾ ਕਰਦਾ ਹੈ ਜਿਸ ਨੂੰ ਲੋੜ ਅਤੇ ਸਹੂਲਤ ਅਨੁਸਾਰ ਤਹਿ ਅਤੇ ਭੁਗਤਾਨ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਈ-ਵਾਲਿਟ</h3>
      <p>ਇੱਕ ਈ-ਵਾਲਿਟ ਇੱਕ ਕਿਸਮ ਦਾ ਇਲੈਕਟ੍ਰਾਨਿਕ ਕਾਰਡ ਹੈ ਜੋ ਕੰਪਿਊਟਰ ਜਾਂ ਸਮਾਰਟਫੋਨ ਰਾਹੀਂ ਆਨਲਾਈਨ ਕੀਤੇ ਗਏ ਲੈਣ-ਦੇਣ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ। ਭੁਗਤਾਨ ਕਰਨ ਲਈ ਇੱਕ ਈ-ਵਾਲਿਟ ਨੂੰ ਵਿਅਕਤੀ ਦੇ ਬੈਂਕ ਖਾਤੇ ਨਾਲ ਲਿੰਕ ਕਰਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ। ਉਦਾਹਰਨਾਂ ਵਿੱਚ Paytm, Google Pay, ਅਤੇ PhonePe ਸ਼ਾਮਲ ਹਨ।</p>
    `,
    content_hi: `
      <h3 class="font-headline text-xl font-semibold mb-2">डिजिटल भुगतान क्या हैं?</h3>
      <p class="mb-4">डिजिटल भुगतान डिजिटल या ऑनलाइन मोड का उपयोग करके किए गए लेनदेन हैं, बिना नकदी के भौतिक आदान-प्रदान के। यह मोबाइल बैंकिंग, यूपीआई और ई-वॉलेट जैसे विभिन्न तरीकों से किया जा सकता है।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">यूपीआई को समझना</h3>
      <p class="mb-4">यूनिफाइड पेमेंट्स इंटरफेस (UPI) एक ऐसी प्रणाली है जो एक ही मोबाइल एप्लिकेशन (किसी भी भाग लेने वाले बैंक के) में कई बैंक खातों को शक्ति प्रदान करती है, जिसमें कई बैंकिंग सुविधाएँ, निर्बाध फंड रूटिंग और मर्चेंट भुगतान एक ही हुड में विलय हो जाते हैं। यह "पीयर टू पीयर" संग्रह अनुरोध को भी पूरा करता है जिसे आवश्यकता और सुविधा के अनुसार निर्धारित और भुगतान किया जा सकता है।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ई-वॉलेट</h3>
      <p>एक ई-वॉलेट एक प्रकार का इलेक्ट्रॉनिक कार्ड है जिसका उपयोग कंप्यूटर या स्मार्टफोन के माध्यम से ऑनलाइन किए गए लेनदेन के लिए किया जाता है। भुगतान करने के लिए एक ई-वॉलेट को व्यक्ति के बैंक खाते से जोड़ा जाना चाहिए। उदाहरणों में पेटीएम, गूगल पे और फोनपे शामिल हैं।</p>
    `,
    content_te: `
      <h3 class="font-headline text-xl font-semibold mb-2">డిజిటల్ చెల్లింపులు అంటే ఏమిటి?</h3>
      <p class="mb-4">డిజిటల్ చెల్లింపులు నగదు భౌతిక మార్పిడి లేకుండా డిజిటల్ లేదా ఆన్‌లైన్ మోడ్‌లను ఉపయోగించి చేసే లావాదేవీలు. ఇది మొబైల్ బ్యాంకింగ్, యుపిఐ మరియు ఇ-వాలెట్‌ల వంటి వివిధ పద్ధతుల ద్వారా చేయవచ్చు.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">యుపిఐని అర్థం చేసుకోవడం</h3>
      <p class="mb-4">యూనిఫైడ్ పేమెంట్స్ ఇంటర్‌ఫేస్ (యుపిఐ) అనేది ఒకే మొబైల్ అప్లికేషన్‌లోకి (పాల్గొనే ఏ బ్యాంకుకైనా) బహుళ బ్యాంకు ఖాతాలను శక్తివంతం చేసే వ్యవస్థ, ఇది అనేక బ్యాంకింగ్ లక్షణాలను, అతుకులు లేని ఫండ్ రూటింగ్ & మర్చంట్ చెల్లింపులను ఒకే హుడ్‌లోకి విలీనం చేస్తుంది. ఇది "పీర్ టు పీర్" కలెక్ట్ అభ్యర్థనను కూడా అందిస్తుంది, దీనిని అవసరం మరియు సౌలభ్యం ప్రకారం షెడ్యూల్ చేయవచ్చు మరియు చెల్లించవచ్చు.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ఇ-వాలెట్లు</h3>
      <p>ఇ-వాలెట్ అనేది కంప్యూటర్ లేదా స్మార్ట్‌ఫోన్ ద్వారా ఆన్‌లైన్‌లో చేసే లావాదేవీలకు ఉపయోగించే ఒక రకమైన ఎలక్ట్రానిక్ కార్డ్. చెల్లింపులు చేయడానికి ఇ-వాలెట్‌ను వ్యక్తి యొక్క బ్యాంకు ఖాతాతో అనుసంధానించాలి. ఉదాహరణలలో పేటీఎం, గూగుల్ పే మరియు ఫోన్‌పే ఉన్నాయి.</p>
    `,
    quiz: {
      title: "Digital Payments",
      questions: [
        {
          question_en: 'What does UPI stand for?',
          question_pb: 'UPI ਦਾ ਪੂਰਾ ਰੂਪ ਕੀ ਹੈ?',
          question_hi: 'यूपीआई का पूरा नाम क्या है?',
          question_te: 'యుపిఐ పూర్తి రూపం ఏమిటి?',
          options_en: ['Unified Payment Interface', 'Universal Payments Integration', 'Unique Payment Identifier', 'Uniform Payment aIndex'],
          options_pb: ['ਯੂਨੀਫਾਈਡ ਪੇਮੈਂਟ ਇੰਟਰਫੇਸ', 'ਯੂਨੀਵਰਸਲ ਪੇਮੈਂਟਸ ਇੰਟੀਗ੍ਰੇਸ਼ਨ', 'ਯੂਨੀਕ ਪੇਮੈਂਟ ਆਈਡੈਂਟੀਫਾਇਰ', 'ਯੂਨੀਫਾਰਮ ਪੇਮੈਂਟ ਇੰਡੈਕਸ'],
          options_hi: ['यूनिफाइड पेमेंट इंटरफेस', 'यूनिवर्सल पेमेंट्स इंटीग्रेशन', 'यूनिक पेमेंट आइडेंटिफायर', 'यूनिफ़ॉर्म पेमेंट इंडेक्स'],
          options_te: ['యూనిఫైడ్ పేమెంట్ ఇంటర్‌ఫేస్', 'యూనివర్సల్ పేమెంట్స్ ఇంటిగ్రేషన్', 'యూనిక్ పేమెంట్ ఐడెంటిఫైయర్', 'యూనిఫాం పేమెంట్ ఇండెక్స్'],
          correctAnswerIndex: 0,
        },
      ],
    },
  },
  {
    id: '6',
    slug: 'cyber-hygiene',
    title: 'Cyber Hygiene',
    description: 'Best practices to keep your devices and data healthy and secure.',
    imageUrl: 'https://picsum.photos/seed/l6/600/400',
    imageHint: 'digital hygiene',
    content_en: `
      <h3 class="font-headline text-xl font-semibold mb-2">What is Cyber Hygiene?</h3>
      <p class="mb-4">Cyber hygiene refers to a set of practices that computer users should do regularly to maintain the health and security of their devices and data. It's like personal hygiene, but for your digital life.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">Key Practices</h3>
      <ul class="list-disc pl-5 mb-4">
        <li><strong>Update Software Regularly:</strong> Keep your operating system, web browser, and other software up to date to get the latest security patches.</li>
        <li><strong>Use Antivirus Software:</strong> Install a reputable antivirus program and keep it updated to protect against malware.</li>
        <li><strong>Back Up Your Data:</strong> Regularly back up important files to an external drive or cloud storage. This protects you from data loss due to hardware failure or ransomware.</li>
        <li><strong>Be Mindful of Wi-Fi:</strong> Avoid using public Wi-Fi for sensitive transactions. If you must, use a VPN (Virtual Private Network).</li>
      </ul>
    `,
    content_pb: `
      <h3 class="font-headline text-xl font-semibold mb-2">ਸਾਈਬਰ ਸਫਾਈ ਕੀ ਹੈ?</h3>
      <p class="mb-4">ਸਾਈਬਰ ਸਫਾਈ ਉਹਨਾਂ ਅਭਿਆਸਾਂ ਦੇ ਇੱਕ ਸਮੂਹ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ ਜੋ ਕੰਪਿਊਟਰ ਉਪਭੋਗਤਾਵਾਂ ਨੂੰ ਆਪਣੇ ਡਿਵਾਈਸਾਂ ਅਤੇ ਡੇਟਾ ਦੀ ਸਿਹਤ ਅਤੇ ਸੁਰੱਖਿਆ ਨੂੰ ਬਣਾਈ ਰੱਖਣ ਲਈ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ। ਇਹ ਨਿੱਜੀ ਸਫਾਈ ਵਾਂਗ ਹੈ, ਪਰ ਤੁਹਾਡੀ ਡਿਜੀਟਲ ਜ਼ਿੰਦਗੀ ਲਈ।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">ਮੁੱਖ ਅਭਿਆਸ</h3>
      <ul class="list-disc pl-5 mb-4">
        <li><strong>ਸੌਫਟਵੇਅਰ ਨੂੰ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਅਪਡੇਟ ਕਰੋ:</strong> ਨਵੀਨਤਮ ਸੁਰੱਖਿਆ ਪੈਚ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ, ਵੈੱਬ ਬ੍ਰਾਊਜ਼ਰ, ਅਤੇ ਹੋਰ ਸੌਫਟਵੇਅਰ ਨੂੰ ਅਪ ਟੂ ਡੇਟ ਰੱਖੋ।</li>
        <li><strong>ਐਂਟੀਵਾਇਰਸ ਸੌਫਟਵੇਅਰ ਦੀ ਵਰਤੋਂ ਕਰੋ:</strong> ਇੱਕ ਭਰੋਸੇਯੋਗ ਐਂਟੀਵਾਇਰਸ ਪ੍ਰੋਗਰਾਮ ਸਥਾਪਿਤ ਕਰੋ ਅਤੇ ਇਸਨੂੰ ਮਾਲਵੇਅਰ ਤੋਂ ਬਚਾਉਣ ਲਈ ਅਪਡੇਟ ਰੱਖੋ।</li>
        <li><strong>ਆਪਣੇ ਡੇਟਾ ਦਾ ਬੈਕਅੱਪ ਲਓ:</strong> ਮਹੱਤਵਪੂਰਨ ਫਾਈਲਾਂ ਦਾ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਇੱਕ ਬਾਹਰੀ ਡਰਾਈਵ ਜਾਂ ਕਲਾਉਡ ਸਟੋਰੇਜ 'ਤੇ ਬੈਕਅੱਪ ਲਓ। ਇਹ ਤੁਹਾਨੂੰ ਹਾਰਡਵੇਅਰ ਅਸਫਲਤਾ ਜਾਂ ਰੈਨਸਮਵੇਅਰ ਕਾਰਨ ਡੇਟਾ ਦੇ ਨੁਕਸਾਨ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।</li>
        <li><strong>Wi-Fi ਦਾ ਧਿਆਨ ਰੱਖੋ:</strong> ਸੰਵੇਦਨਸ਼ੀਲ ਲੈਣ-ਦੇਣ ਲਈ ਜਨਤਕ Wi-Fi ਦੀ ਵਰਤੋਂ ਕਰਨ ਤੋਂ ਬਚੋ। ਜੇਕਰ ਤੁਹਾਨੂੰ ਲਾਜ਼ਮੀ ਹੈ, ਤਾਂ ਇੱਕ VPN (ਵਰਚੁਅਲ ਪ੍ਰਾਈਵੇਟ ਨੈੱਟਵਰਕ) ਦੀ ਵਰਤੋਂ ਕਰੋ।</li>
      </ul>
    `,
    content_hi: `
      <h3 class="font-headline text-xl font-semibold mb-2">साइबर हाइजीन क्या है?</h3>
      <p class="mb-4">साइबर हाइजीन प्रथाओं का एक सेट है जिसे कंप्यूटर उपयोगकर्ताओं को अपने उपकरणों और डेटा के स्वास्थ्य और सुरक्षा को बनाए रखने के लिए नियमित रूप से करना चाहिए। यह व्यक्तिगत स्वच्छता की तरह है, लेकिन आपके डिजिटल जीवन के लिए।</p>
      <h3 class="font-headline text-xl font-semibold mb-2">प्रमुख अभ्यास</h3>
      <ul class="list-disc pl-5 mb-4">
        <li><strong>सॉफ़्टवेयर को नियमित रूप से अपडेट करें:</strong> नवीनतम सुरक्षा पैच प्राप्त करने के लिए अपने ऑपरेटिंग सिस्टम, वेब ब्राउज़र और अन्य सॉफ़्टवेयर को अद्यतित रखें।</li>
        <li><strong>एंटीवायरस सॉफ़्टवेयर का उपयोग करें:</strong> एक प्रतिष्ठित एंटीवायरस प्रोग्राम स्थापित करें और मैलवेयर से बचाने के लिए इसे अपडेट रखें।</li>
        <li><strong>अपने डेटा का बैकअप लें:</strong> नियमित रूप से महत्वपूर्ण फ़ाइलों का बाहरी ड्राइव या क्लाउड स्टोरेज पर बैकअप लें। यह आपको हार्डवेयर विफलता या रैंसमवेयर के कारण डेटा हानि से बचाता है।</li>
        <li><strong>वाई-फाई का ध्यान रखें:</strong> संवेदनशील लेनदेन के लिए सार्वजनिक वाई-फाई का उपयोग करने से बचें। यदि आपको करना ही है, तो वीपीएन (वर्चुअल प्राइवेट नेटवर्क) का उपयोग करें।</li>
      </ul>
    `,
    content_te: `
      <h3 class="font-headline text-xl font-semibold mb-2">సైబర్ హైజీన్ అంటే ఏమిటి?</h3>
      <p class="mb-4">సైబర్ హైజీన్ అనేది కంప్యూటర్ వినియోగదారులు తమ పరికరాలు మరియు డేటా యొక్క ఆరోగ్యం మరియు భద్రతను నిర్వహించడానికి క్రమం తప్పకుండా చేయవలసిన అభ్యాసాల సమితిని సూచిస్తుంది. ఇది వ్యక్తిగత పరిశుభ్రత లాంటిది, కానీ మీ డిజిటల్ జీవితం కోసం.</p>
      <h3 class="font-headline text-xl font-semibold mb-2">కీలక అభ్యాసాలు</h3>
      <ul class="list-disc pl-5 mb-4">
        <li><strong>సాఫ్ట్‌వేర్‌ను క్రమం తప్పకుండా నవీకరించండి:</strong> తాజా భద్రతా ప్యాచ్‌లను పొందడానికి మీ ఆపరేటింగ్ సిస్టమ్, వెబ్ బ్రౌజర్ మరియు ఇతర సాఫ్ట్‌వేర్‌లను తాజాగా ఉంచండి.</li>
        <li><strong>యాంటీవైరస్ సాఫ్ట్‌వేర్‌ను ఉపయోగించండి:</strong> మాల్వేర్ నుండి రక్షించడానికి ఒక ప్రసిద్ధ యాంటీవైరస్ ప్రోగ్రామ్‌ను ఇన్‌స్టాల్ చేయండి మరియు దానిని నవీకరించండి.</li>
        <li><strong>మీ డేటాను బ్యాకప్ చేయండి:</strong> ముఖ్యమైన ఫైల్‌లను క్రమం తప్పకుండా బాహ్య డ్రైవ్ లేదా క్లౌడ్ నిల్వకు బ్యాకప్ చేయండి. ఇది హార్డ్‌వేర్ వైఫల్యం లేదా ransomware కారణంగా డేటా నష్టం నుండి మిమ్మల్ని రక్షిస్తుంది.</li>
        <li><strong>Wi-Fi పట్ల శ్రద్ధ వహించండి:</strong> సున్నితమైన లావాదేవీల కోసం పబ్లిక్ Wi-Fiని ఉపయోగించడం మానుకోండి. మీరు తప్పనిసరిగా ఉపయోగిస్తే, VPN (వర్చువల్ ప్రైవేట్ నెట్‌వర్క్)ని ఉపయోగించండి.</li>
      </ul>
    `,
    quiz: {
      title: "Cyber Hygiene",
      questions: [
        {
          question_en: 'Which practice is crucial for protecting against new security threats?',
          question_pb: 'ਨਵੇਂ ਸੁਰੱਖਿਆ ਖਤਰਿਆਂ ਤੋਂ ਬਚਾਉਣ ਲਈ ਕਿਹੜਾ ਅਭਿਆਸ ਮਹੱਤਵਪੂਰਨ ਹੈ?',
          question_hi: 'नए सुरक्षा खतरों से बचाने के लिए कौन सी प्रथा महत्वपूर्ण है?',
          question_te: 'కొత్త భద్రతా బెదిరింపుల నుండి రక్షించడానికి ఏ అభ్యాసం కీలకం?',
          options_en: ['Backing up data', 'Updating software', 'Using a firewall', 'Clearing browser history'],
          options_pb: ['ਡੇਟਾ ਦਾ ਬੈਕਅੱਪ ਲੈਣਾ', 'ਸਾਫਟਵੇਅਰ ਨੂੰ ਅਪਡੇਟ ਕਰਨਾ', 'ਫਾਇਰਵਾਲ ਦੀ ਵਰਤੋਂ ਕਰਨਾ', 'ਬ੍ਰਾਊਜ਼ਰ ਇਤਿਹਾਸ ਨੂੰ ਸਾਫ਼ ਕਰਨਾ'],
          options_hi: ['डेटा का बैकअप लेना', 'सॉफ्टवेयर अपडेट करना', 'फ़ायरवॉल का उपयोग करना', 'ब्राउज़र इतिहास साफ़ करना'],
          options_te: ['డేటాను బ్యాకప్ చేయడం', 'సాఫ్ట్‌వేర్‌ను నవీకరించడం', 'ఫైర్‌వాల్‌ను ఉపయోగించడం', 'బ్రౌజర్ చరిత్రను క్లియర్ చేయడం'],
          correctAnswerIndex: 1,
        },
      ],
    },
  },
];

const today = new Date();
const yesterday = new Date();
yesterday.setDate(today.getDate() - 1);

export const students: Student[] = [
  {
    id: '1',
    name: 'Anmol Gupta',
    class: '8th Grade',
    avatarUrl: 'https://picsum.photos/seed/s1/100/100',
    progress: 85,
    status: 'Exceeding',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '2',
    name: 'Priya Kaur',
    class: '7th Grade',
    avatarUrl: 'https://picsum.photos/seed/s2/100/100',
    progress: 60,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'absent' },
    ],
  },
  {
    id: '3',
    name: 'Ravi Singh',
    class: '8th Grade',
    avatarUrl: 'https://picsum.photos/seed/s3/100/100',
    progress: 45,
    status: 'Needs Help',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'absent' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '4',
    name: 'Simran Jeet',
    class: '9th Grade',
    avatarUrl: 'https://picsum.photos/seed/s4/100/100',
    progress: 78,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '5',
    name: 'Harman Preet',
    class: '7th Grade',
    avatarUrl: 'https://picsum.photos/seed/s5/100/100',
    progress: 92,
    status: 'Exceeding',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '6',
    name: 'Manish Kumar',
    class: '8th Grade',
    avatarUrl: 'https://picsum.photos/seed/s6/100/100',
    progress: 72,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '7',
    name: 'Jasleen Kaur',
    class: '9th Grade',
    avatarUrl: 'https://picsum.photos/seed/s7/100/100',
    progress: 88,
    status: 'Exceeding',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '8',
    name: 'Vikramjit Singh',
    class: '7th Grade',
    avatarUrl: 'https://picsum.photos/seed/s8/100/100',
    progress: 35,
    status: 'Needs Help',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'absent' },
      { date: yesterday.toISOString().split('T')[0], status: 'absent' },
    ],
  },
  {
    id: '9',
    name: 'Gurleen Chahal',
    class: '10th Grade',
    avatarUrl: 'https://picsum.photos/seed/s9/100/100',
    progress: 55,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '10',
    name: 'Rahul Verma',
    class: '9th Grade',
    avatarUrl: 'https://picsum.photos/seed/s10/100/100',
    progress: 68,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '11',
    name: 'Aarav Sharma',
    class: '10th Grade',
    avatarUrl: 'https://picsum.photos/seed/s11/100/100',
    progress: 80,
    status: 'Exceeding',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '12',
    name: 'Ishita Reddy',
    class: '9th Grade',
    avatarUrl: 'https://picsum.photos/seed/s12/100/100',
    progress: 75,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '13',
    name: 'Sai Prasad',
    class: '8th Grade',
    avatarUrl: 'https://picsum.photos/seed/s13/100/100',
    progress: 40,
    status: 'Needs Help',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'absent' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
  {
    id: '14',
    name: 'Neha Patel',
    class: '7th Grade',
    avatarUrl: 'https://picsum.photos/seed/s14/100/100',
    progress: 65,
    status: 'On Track',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'absent' },
    ],
  },
  {
    id: '15',
    name: 'Rohan Joshi',
    class: '10th Grade',
    avatarUrl: 'https://picsum.photos/seed/s15/100/100',
    progress: 95,
    status: 'Exceeding',
    attendance: [
      { date: today.toISOString().split('T')[0], status: 'present' },
      { date: yesterday.toISOString().split('T')[0], status: 'present' },
    ],
  },
];

export const performanceData = [
    { subject: 'Computers', '7th Grade': 68, '8th Grade': 75, '9th Grade': 72, '10th Grade': 80, progress: 74 },
    { subject: 'Typing', '7th Grade': 75, '8th Grade': 82, '9th Grade': 85, '10th Grade': 88, progress: 82 },
    { subject: 'Safety', '7th Grade': 55, '8th Grade': 60, '9th Grade': 65, '10th Grade': 70, progress: 62 },
    { subject: 'MS Office', '7th Grade': 62, '8th Grade': 70, '9th Grade': 75, '10th Grade': 78, progress: 71 },
    { subject: 'Payments', '7th Grade': 60, '8th Grade': 65, '9th Grade': 70, '10th Grade': 75, progress: 68 },
];

export const users: User[] = [
  {
    id: 'user-teacher-01',
    name: 'Teacher',
    role: 'teacher',
    avatarUrl: 'https://picsum.photos/seed/user/100/100',
    email: 'teacher@example.com'
  },
  {
    id: 'user-admin-01',
    name: 'Admin',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
    email: 'admin@example.com'
  },
  {
    // This is the student that the parent user is linked to.
    id: 'student-anmol-01', 
    name: 'Anmol Gupta',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/s1/100/100',
    email: 'anmol@example.com'
  },
  {
    id: 'user-parent-01',
    name: 'Mr. Gupta',
    role: 'parent',
    avatarUrl: 'https://picsum.photos/seed/p1/100/100',
    email: 'parent@example.com',
    // This is the link. This array contains the ID of this parent's child.
    studentIds: ['student-anmol-01'] 
  }
];

export const mockTest: Quiz = {
  title: 'Mock Test',
  questions: [
    {
      question_en: 'Which of the following is considered a "phishing" attack?',
      question_pb: '', question_hi: '', question_te: '',
      options_en: [
        'An email with a virus attached.',
        'A fake website that looks like a real one to steal your password.',
        'A software that tracks your keyboard.',
        'An unauthorized person accessing a Wi-Fi network.',
      ],
      options_pb: [], options_hi: [], options_te: [],
      correctAnswerIndex: 1,
    },
    {
      question_en: 'What is the primary function of an Operating System (OS)?',
      question_pb: '', question_hi: '', question_te: '',
      options_en: [
        'To create spreadsheets.',
        'To manage hardware and software resources.',
        'To browse the internet.',
        'To write and send emails.',
      ],
      options_pb: [], options_hi: [], options_te: [],
      correctAnswerIndex: 1,
    },
     {
      question_en: 'In Microsoft Excel, what do you use to perform calculations?',
      question_pb: '', question_hi: '', question_te: '',
      options_en: [
        'A Chart',
        'A Cell',
        'A Formula',
        'A Slide',
      ],
      options_pb: [], options_hi: [], options_te: [],
      correctAnswerIndex: 2,
    },
     {
      question_en: 'What is the best way to back up important files?',
      question_pb: '', question_hi: '', question_te: '',
      options_en: [
        'Save them on your computer\'s desktop.',
        'Send them to yourself in an email.',
        'Print them out.',
        'Use a cloud storage service or an external drive.',
      ],
      options_pb: [], options_hi: [], options_te: [],
      correctAnswerIndex: 3,
    }
  ]
}
