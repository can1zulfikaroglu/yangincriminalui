interface SubItem {
  title: string;
  path: string;
}

interface NavItem {
  id: number;
  title: string;
  path: string;
  subItems?: SubItem[];
}
interface MyService {
  id: number;
  title: string;
  desc: string;
}

interface FAQData {
  id: number;
  question: string;
  answer: string;
}

export interface KnowledgeBaseItem {
  id: string;
  title: string;
  description: string;
  sections?: KnowledgeBaseSection[];
  imageUrl?: string;
  slug?: string;
}

interface SectionItem {
  title: string;
  desc: string;
}

interface KnowledgeBaseSection {
  heading?: string;
  text?: string;
  items?: SectionItem[];
  quote?: string;
}

interface CaseItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  images?: string[];
  description: string;
  date: string;
}

export const APP_CONFIG = {
  GLOBAL: {
    TITLE: 'Yangın Kriminal',
    VERSION: '1.0.0',
  },

  HOME_PAGE_TEXT: {
    HERO_TITLE: 'Yangın ve Deprem Kriminal İncelemesinde',
    HERO_TITLE1: 'Biz Kimiz?',
    HERO_TITLE2: 'Güvenilir Çözüm Ortağınız',
    HERO_SUBTITLE: 'Modern teknolojimiz ve uzman kadromuzla; yangın kökenlerini aydınlatıyor, yapıların deprem dayanıklılığını analiz ediyor ve acil durum süreçlerini yönetiyoruz. Kriminal incelemelerde sunduğumuz kesin ve hızlı raporlama çözümleriyle, teknik veriyi adaletin hizmetine sunuyoruz.',
    SERVİCE_AREAS_TİTLE: 'Hizmet Alanlarımız',
  },

  NAV_ITEMS: {
    MAIN_MENU: [
      { id: 1, title: 'Ana Sayfa', path: '/' },
      {
        id: 2, title: 'Kriminal İncelemeler', path: '/kriminal-incelemeler',
        subItems: [
          { title: 'Yangın Kriminali', path: '/hizmetler/yangin-mahali-analizi' },
          { title: 'Elektrik Kaynaklı Yangın Analizi', path: '/hizmetler/elektrik-kaynakli-yangin-analizi' },
          { title: 'Kimyasal Yangın ve Yanıcı Madde Analizi', path: '/hizmetler/kimyasal-yangin-ve-yanici-madde-analizi' },
          { title: 'Hızlandırıcı Kullanım Analizi', path: '/hizmetler/hizlandirici-accelerant-kullanim-analizi' },
        ]
      },
      {
        id: 3, title: 'Kriminal Laboratuvar İncelemeleri', path: '/istatistikler',
        subItems: [
          { title: 'Kusur ve Sorumluluk Analizi', path: '/hizmetler/kusur-ve-sorumluluk-analizi' },
          { title: 'Mevzuat ve Yönetmelik Uygunluk Analizi', path: '/hizmetler/mevzuat-ve-yonetmelik-uygunluk-analizi' },
          { title: 'Delil Bütünlüğü ve Kriminal Uyum Analizi', path: '/hizmetler/delil-butunlugu-ve-kriminal-uyum-analizi' },
          { title: 'Adli Belge İnceleme ve Sahtecilik Analizi', path: '/hizmetler/adli-belge-inceleme-ve-sahtecilik-analizi' },
        ]

      },
      {
        id: 4, title: 'Deprem Afet Yönetimi', path: '/deprem-afet-yonetimi',
        subItems: [
          { title: 'Deprem Kondisyonu ve Risk Analizi', path: '/hizmetler/deprem-kondisyonu-ve-risk-analizi' },
          { title: 'Karot Alma ve Zemin Etütü', path: '/hizmetler/karot-alma-ve-zemin-etutu' },
          { title: 'Deprem Risk Analizi ve Raporlaması', path: '/hizmetler/deprem-risk-analizi-ve-raporlamasi' },
        ]
      },
      {
        id: 6, title: 'Bilgi Merkezi', path: '/bilgi-merkezi',
        subItems: [
          { title: 'Sıkça Sorulan Sorular', path: '/sikca-sorulan-sorular' },
          { title: 'Bilgi Bankası', path: '/bilgi-bankasi' },
          { title: 'Vaka Analizi', path: '/vakalar' },


        ]
      },
      { id: 7, title: 'İletişim', path: '/iletisim' },



    ] as NavItem[],
  },

  MY_SERVICES: {
    SERVICES_LIST: [
      { id: 1, title: "Yangın Mahali Analizi", desc: "Yangın sonrası olay yerinde teknik inceleme, yanma paternlerinin değerlendirilmesi ve ilk bulguların kriminal açıdan yorumlanması." },
      { id: 2, title: "Elektrik Kaynaklı Yangın Analizi", desc: "Elektrik tesisatı, kısa devre, ark oluşumu ve ekipman kaynaklı yangın ihtimallerinin teknik ve mühendislik esaslarına göre incelenmesi." },
      { id: 3, title: "Kimyasal Yangın ve Yanıcı Madde Analizi", desc: "Petrol türevleri, solventler, gazlar ve diğer yanıcı/reaktif kimyasalların yangın üzerindeki etkilerinin değerlendirilmesi." },
      { id: 4, title: "Hızlandırıcı (Accelerant) Kullanım Analizi", desc: "Yangında benzin, tiner vb. uçucu maddelerin kullanılıp kullanılmadığının hem sahada hem de laboratuvar verileriyle değerlendirilmesi." },
      { id: 5, title: "Yangın Yayılım Analizi ", desc: "Yangının gelişim süreci, sıcaklık dağılımı, oksijen etkisi ve yapı içindeki ilerleme şeklinin teknik olarak incelenmesi." },
      { id: 6, title: "Sirayet ve Zincirleme Hasar Analizi", desc: "Yangının komşu mahallere, araçlara veya yapılara sıçrama mekanizmasının değerlendirilmesi." },
      { id: 7, title: "Araç Yangınları Teknik Analizi", desc: "Motor bölmesi, elektrik sistemi ve yakıt hattı kaynaklı yangınların ayrıştırılması ve teknik kökenin belirlenmesi." },
      { id: 8, title: "Kusur ve Sorumluluk Analizi", desc: "Tarafların teknik yükümlülükleri, ihmal ve tedbirsizlik durumları ile illiyet bağının kurulması ve kusur oranlarının belirlenmesi." },
      { id: 9, title: "Mevzuat ve Yönetmelik Uygunluk Analizi", desc: "Binaların Yangından Korunması Hakkında Yönetmelik başta olmak üzere ilgili mevzuata uygunluk denetimi." },
      { id: 10, title: "Delil Bütünlüğü ve Kriminal Uyum Analizi", desc: "Olay yeri bulguları, laboratuvar sonuçları ve tanık beyanlarının birlikte değerlendirilmesi." },
      { id: 11, title: "Risk Analizi", desc: "İTÜ Afet Koordinasyon Birimi denetimi ve onayı ile gerçekleştirilen, yapıların yangın ve afet risklerinin belirlenmesine yönelik kapsamlı teknik analiz ve değerlendirme hizmeti." },
      { id: 12, title: "Tahliye Planı Hazırlama", desc: "İTÜ Afet Koordinasyon Birimi denetimi ve onayı ile hazırlanan, acil durumlarda güvenli ve hızlı tahliyeyi sağlayacak planların oluşturulması ve uygulanabilirliğinin değerlendirilmesi." },
      { id: 13, title: "Deprem Performans ve Yapısal Analiz", desc: "İTÜ Afet Koordinasyon Merkezi denetimi ve onayı ile binaların zemin ve taşıyıcı sistemlerinin deprem performansının incelenmesi, statik uygunluk değerlendirmesi ve olası risklerin raporlanması." },
      { id: 14, title: "Adli Belge İnceleme", desc: "Sahte yazı, imza ve belge tespiti kapsamında gerçekleştirilen kriminal analizler ile belgelerin doğruluğunun bilimsel yöntemlerle değerlendirilmesi." }
    ] as MyService[],
  },



  FOOTER: {
    SLOGAN: 'Her detayında özen, her adımında bir amaç.',
    RIGHTS: 'Yangın Kriminal. Tüm hakları saklıdır.'
  },

  FOOTER_LİNKS: {
    CORPORATE: [
      { id: 101, title: 'Hakkımızda', path: '/#' },
      { id: 102, title: 'İletişim', path: '/iletisim' },
    ] as NavItem[],

    SERVICES: [
      { id: 201, title: 'Yangın Kriminali', path: '/hizmetler/yangin-mahali-analizi' },
      { id: 202, title: 'Hızlandırıcı Kullanım Analizi', path: '/hizmetler/hizlandirici-accelerant-kullanim-analizi' },
      { id: 203, title: 'Mevzuat ve Yönetmelik Uygunluk Analizi', path: '/hizmetler/mevzuat-ve-yonetmelik-uygunluk-analizi' },
      { id: 204, title: 'Delil Bütünlüğü ve Kriminal Uyum Analizi', path: '/hizmetler/delil-butunlugu-ve-kriminal-uyum-analizi' },
      { id: 205, title: 'Adli Belge İnceleme ve Sahtecilik Analizi', path: '/hizmetler/adli-belge-inceleme-ve-sahtecilik-analizi' },


    ] as NavItem[],

    LEGAL: [
      { id: 301, title: 'Gizlilik Politikası', path: '/gizlilik-politikasi#gizlilik' },
      { id: 302, title: 'Kullanım Şartları', path: '/gizlilik-politikasi#kullanimsartlari' },
      { id: 303, title: 'Çerez Politikası', path: '/gizlilik-politikasi#cerezpolitikasi' },
    ] as NavItem[],
  },

  CONTACT_INFO: [
    {
      id: 1,
      icon: "📍",
      label: "Adres",
      value: " Tepeli Yangın Danışmanlık Ticaret A.Ş.\n Gümüşsuyu Mah. Sıraselviler Cad. Taner Palas apt. No:9 K2 D:5 Taksim Beyoğlu İstanbul",
    },
    {
      id: 2,
      icon: "📞",
      label: "Telefon",
      value: "(0532) 158 74 89",
      href: "tel:+905321587489",
    },
    {
      id: 3,
      icon: "✉️",
      label: "E-posta",
      value: "info@yanginkriminal.com",
      href: "mailto:info@yanginpatlama.com.tr",
    },
    {
      id: 4,
      icon: "🕐",
      label: "Çalışma Saatleri",
      value: "Pazartesi – Cuma: 09:00 – 18:00",
    },
    {
      id: 5,
      icon: "📞",
      label: "Sabit Telefon Hattı",
      value: "(0212) 245 29 72",
      href: "tel:+902122452972",
    },
  ],

  CONTACT_PAGE_TEXT: {
    HERO_TITLE: 'Bize Ulaşın',
    HERO_TITLE1: 'İletişim',
    HERO_SUBTITLE: 'Hukuki sorularınız için bizimle iletişime geçin. En kısa sürede size dönüş yapacağız.',
    CONTACT_INFORMATION: 'İletişim Bilgileri',
    SENT_MESSAGE: 'Mesaj Gönderin',
    LOCATION: 'Konum'
  },

  FREQUENTLY_ASKED_QUESTIONS_TEXT: {
    FREQUENTLYASKEDQUESTIONS: 'Sıkça Sorulan Sorular',
    HERO_SUBTITLE: 'Yangın Kriminal platformunun kullanımı, veri güvenliği ve süreçler hakkında merak edilen tüm detaylar.',
    HERO_SUBTITLEBOTTOM: 'Aradığınız cevabı bulamadınız mı ?',
    HERO_SUBTITLEBOTTOM2: 'Teknik Destek Ekibiyle İletişime Geçin'
  },


  LEGAL: [
    { id: 301, title: 'Gizlilik Politikası', path: '/gizlilik-politikasi' },
    { id: 302, title: 'Kullanım Şartları', path: '/kullanim-sartlari' },
    { id: 303, title: 'Çerez Politikası', path: '/cerez-politikasi' },
  ] as NavItem[],

  FAQDATA: [
    {
      id: 1,
      question: 'Kimler kriminal inceleme talebinde bulunabilir?',
      answer: 'Yangın sonrası mağdur olan şahıslar, şüpheli sıfatı taşıyan kişiler, taraf avukatları, sigorta şirketleri, tesis yöneticileri ve kurumsal firmalar, olayın aydınlatılması amacıyla uzman mütalaası (özel inceleme) talebinde bulunabilirler.'
    },
    {
      id: 2,
      question: 'İnceleme talebinde bulunmak için dava açılmış olması gerekir mi?',
      answer: 'Hayır, dava açılmış olması zorunlu değildir. Dava öncesi süreçte, yangının gerçek nedenini tespit etmek, sigorta hasar ve rücu işlemlerini başlatmak veya olası bir yasal süreç için güçlü bir delil hazırlığı yapmak amacıyla da inceleme talebinde bulunabilirsiniz.'
    },
    {
      id: 3,
      question: 'Hazırlanan raporlar mahkemede kullanılabilir mi?',
      answer: 'Kesinlikle. Hazırladığımız "Uzman Görüşü" (Bilimsel Mütalaa) raporları, Ceza Muhakemesi Kanunu (CMK md. 67) ve Hukuk Muhakemeleri Kanunu (HMK md. 293) kapsamında yasal delil niteliği taşımaktadır ve mahkemelerde, savcılıklarda veya sigorta tahkim komisyonlarında güvenle sunulabilir.'
    },
    {
      id: 4,
      question: 'Gizlilik ve veri güvenliği nasıl sağlanmaktadır?',
      answer: 'Tarafımıza sunulan tüm dosyalar, olay yeri verileri ve kişisel bilgiler KVKK standartlarına uygun olarak şifreli ortamlarda muhafaza edilir. Dosyalara sadece ilgili uzmanlar erişebilir ve sürecin her aşamasında katı bir gizlilik ilkesi uygulanır. Talep halinde resmi gizlilik sözleşmesi (NDA) imzalanmaktadır.'
    },
    {
      id: 5,
      question: 'Bilirkişi raporu ile uzman görüşü arasındaki fark nedir?',
      answer: '"Bilirkişi raporu", doğrudan mahkeme hakimi veya savcı tarafından resmi olarak atanan kişilerce hazırlanan rapordur. "Uzman görüşü" ise, davanın taraflarının kendi iddialarını bilimsel olarak desteklemek veya eksik/hatalı bilirkişi raporlarını çürütmek amacıyla bağımsız uzmanlardan aldıkları bilimsel ve hukuki dayanağı olan rapordur.'
    },
    {
      id: 6,
      question: 'Yangın üzerinden uzun zaman geçmiş olsa bile inceleme yapılabilir mi?',
      answer: 'Evet yapılabilir. Olay yeri tamamen temizlenmiş veya onarılmış olsa dahi; itfaiye raporları, olay anı ve hemen sonrasına ait fotoğraflar, kamera kayıtları, tanık ifadeleri, laboratuvar sonuçları ve dava dosyasındaki diğer belgeler üzerinden kapsamlı bir "dosya üzerinden kriminal inceleme" gerçekleştirilebilir.'
    },
    {
      id: 7,
      question: 'Kundaklama (kasıtlı yangın) şüphesi olan durumlarda nasıl bir yol izleniyor?',
      answer: 'Kasıt şüphesi olan olaylarda; olay yerinde hızlandırıcı kimyasal madde (benzin, tiner vb.) kalıntıları aranır, V ve U şeklindeki yanma izleri analiz edilir ve yangının birden fazla bağımsız noktada aynı anda başlayıp başlamadığı incelenir. Elde edilen bilimsel bulgularla kundaklama hipotezi doğrulanır veya kesin olarak çürütülür.'
    },
    {
      id: 8,
      question: 'Elektrik kaynaklı yangınların tespiti nasıl yapılıyor?',
      answer: 'Elektrik panoları, kablo tesisatları, prizler ve sigortalar üzerinde oluşan ark (kısa devre) izleri, erime boncukları ve izolasyon hasarları makroskobik ve mikroskobik yöntemlerle incelenir. Elektriksel hasarın yangının sebebi mi yoksa yangının bir sonucu (ikincil hasar) mu olduğu özel mühendislik testleriyle belirlenir.'
    },
    {
      id: 9,
      question: 'Yangın çıkış nedeni tespitinde uluslararası standartlar kullanılıyor mu?',
      answer: 'Tüm inceleme ve raporlama süreçlerimiz, dünya çapında kabul gören NFPA 921 (Yangın ve Patlama İncelemeleri Kılavuzu) ve NFPA 1033 (Yangın Soruşturmacısı Mesleki Nitelik Standardı) normlarına uygun olarak, bilimsel metodoloji (Scientific Method) çerçevesinde yürütülmektedir.'
    },
    {
      id: 10,
      question: 'İnceleme süreci ve raporun teslim edilmesi ne kadar sürer?',
      answer: 'Süreç, olayın büyüklüğüne, dosya içeriğine ve laboratuvar analizlerine bağlı olarak değişiklik gösterir. Standart bir dosya üzerinden inceleme ve uzman görüşü raporunun hazırlanması genellikle olay yeri keşfi veya dosya tesliminden itibaren 7 ila 14 iş günü içerisinde tamamlanmaktadır.'
    }
  ] as FAQData[],

  KNOWLEDGEBASEDATA: [
    {
      id: 'yangin-kriminali',
      title: 'Yangın Kriminali Nedir?',
      description: 'Yangınların çıkış nedenlerini bilimsel yöntemlerle araştıran uzmanlık dalı.',
      imageUrl: '/assets/InformationBankImage/yangin(1).jpg',
      slug: 'yangin-kriminali-nedir',
      sections: [
        {
          heading: "Geniş Kapsamlı Tanımı ve Analiz Süreçleri",
          text: "Yangın Kriminali (Yangın İncelemesi ve Olay Yeri Analizi); meydana gelen bir yangının ardından, yangın mahallindeki fiziksel kanıtları, yanma şablonlarını, duman ve kurum izlerini bilimsel metotlarla inceleyen multi-disipliner (çok disiplinli) bir uzmanlık ve bilim dalıdır. Sadece bir yangının 'ne zaman' söndürüldüğüyle değil, 'nasıl, nerede ve neden' başladığıyla ilgilenir. Bir yangın kriminali uzmanı; modern bilimin sunduğu kimya, fizik, malzeme bilimi ve mühendislik prensiplerini bir araya getirerek, küller ve enkaz altındaki görünmez ipuçlarını deşifre eder."
        },
        {
          heading: "Yangın Kriminalinin Temel Odak Noktaları ve Metotları",
          text: "Bir yangın incelemesi esnasında laboratuvar ve saha çalışmalarında şu kritik unsurlar analiz edilir:",
          items: [
            {
              title: "Başlangıç Noktasının (O-A Noktası / Origin-Area) Tespiti",
              desc: "Yangının ilk alev aldığı tam lokasyonu bulmak, nedenini çözmenin ilk şartıdır. Uzmanlar, ısı ve alevin yayılım yönünü geriye doğru takip ederek merkez noktayı izole eder."
            },
            {
              title: "Yanma Şablonları ve V-Formasyonu (V-Pattern Analysis)",
              desc: "Yangınlar doğası gereği yukarı ve dışarı doğru (koni şeklinde) yayılma eğilimindedir. Duvarlarda veya dikey yüzeylerde oluşan 'V' şeklindeki yanma ve kurum izleri, o V harfinin tabanında yangını başlatan bir ısı kaynağı ya da hızlandırıcı olduğuna dair en güçlü fiziksel kanıttır."
            },
            {
              title: "Duman ve Kurum İzi Analizleri",
              desc: "Dumanın yoğunluğu, rengi ve yüzeylerde bıraktığı kalıntılar, hangi malzemelerin (plastik, ahşap, kimyasal) hangi sırayla ve ne kadar yüksek bir ısıda yandığını fısıldar."
            }
          ]
        },
        {
          heading: "Kaza mı, Sabotaj mı? (Kundaklama Ayrımı)",
          text: "Yangın kriminalinin en hayati misyonu, olayın arkasındaki gerçeği ortaya çıkarmaktır. İncelemeler neticesinde yangınlar genellikle iki ana kategoriye ayrılır:",
          items: [
            {
              title: "Doğal ve Kazara Yangınlar",
              desc: "Elektrik arkları (kısa devre), aşırı ısınan cihazlar, gaz kaçakları, bacalardaki yapısal kusurlar veya yıldırım düşmesi gibi insan kasıtı barındırmayan durumlar."
            },
            {
              title: "Kundaklama (Kasıtlı Yangınlar / Arson)",
              desc: "Sigorta dolandırıcılığı, delil karartma veya zarar verme amacıyla bilerek çıkarılan yangınlar. Yangın kriminali, bu noktada devreye girerek sıvı hızlandırıcı (akaryakıt) kalıntılarını gaz kromatografisi (GC-MS) gibi laboratuvar cihazlarıyla tespit eder, birden fazla bağımsız başlangıç noktası bulursa kundaklamayı tesciller."
            }
          ]
        },
        {
          heading: "Neden Multi-Disipliner Bir Bilimdir?",
          text: "Yangın yeri, delillerin ısı ve su (söndürme çalışmaları) nedeniyle en çok tahrif olduğu, en kaotik olay yeridir. Bu nedenle süreç; sıvı analizleri için kimyayı, eriyen metallerin sıcaklığını ölçmek için malzeme bilimini, elektrik tesisatlarını incelemek için elektrik mühendisliğini ve alevlerin hava akımıyla nasıl hareket ettiğini hesaplamak için akışkanlar mekaniğini (fiziği) harmanlamak zorundadır.",
          quote: "Özetle; Yangın kriminali, harabe haline gelmiş bir yangın alanını bilimsel bir laboratuvara dönüştürerek hukuki süreçlere, sigorta hasar tespitlerine ve adli makamlara yanıltılamaz, somut ve bilimsel deliller sunar."
        }
      ]
    },
    {
      id: 'bilirkisi-uzman-farki',
      title: 'Bilirkişi ile Uzman Arasındaki Fark Nedir?',
      description: 'Hukuki süreçlerdeki rollerin, yasal statülerin ve yetki alanlarının temel ayrımı.',
      imageUrl: '/assets/InformationBankImage/bilirkisiuzmangorusu.png',
      slug: 'bilirkisi-uzman-farki',
      sections: [
        {
          heading: "Yargılama Sürecindeki Rollerin Tanımı",
          text: "Hukuk sistemimizde, teknik ve uzmanlık gerektiren karmaşık konuların çözümü için bilimsel görüşlere başvurulur. Bu noktada en çok karıştırılan iki kavram 'Bilirkişi' ve 'Uzman' (Uzman Mütalaası / Görüşü veren kişi) rolleridir. İki rol de teknik bilgi sunsa da, mahkeme karşısındaki yasal konumları, atanma biçimleri ve raporlarının hukuki ağırlığı tamamen birbirinden farklıdır."
        },
        {
          heading: "Bilirkişi Kimdir? (Mahkemenin Tarafsız Gözü)",
          text: "Bilirkişi, çözümü özel veya teknik bir bilgiyi gerektiren hallerde, oy ve görüşünün alınmasına hakim veya mahkeme tarafından karar verilen tarafsız bir teknik profesyoneldir.",
          items: [
            {
              title: "Atanma Biçimi",
              desc: "Doğrudan mahkeme (hakim) veya savcılık makamı tarafından, adli yargı ilk derece mahkemesi adalet komisyonlarınca hazırlanan resmi bilirkişi listelerinden seçilerek atanır."
            },
            {
              title: "Hukuki Konumu",
              desc: "Tamamen tarafsız olmak zorundadır. Mahkemenin bir uzantısı gibi hareket eder. Taraflara eşit mesafededir ve yalan beyanda bulunması halinde cezai sorumluluğu (hapis cezası) vardır."
            },
            {
              title: "Raporun Niteliği",
              desc: "Hazırladığı rapor mahkeme dosyasına doğrudan resmi 'Bilirkişi Raporu' olarak girer. Hakim karara varırken bu raporu ciddi ölçüde referans alır."
            }
          ]
        },
        {
          heading: "Uzman Kimdir? (Taraf Vekili ve Teknik Denetçi)",
          text: "Uzman (Hukuk Muhakemeleri Kanunu Madde 293 uyarınca 'Uzman Görüşü / Mütalaası' sunan kişi); dava taraflarından birinin, mahkemedeki iddialarını veya savunmalarını bilimsel temellere dayandırmak amacıyla özel olarak anlaştığı teknik uzmandır.",
          items: [
            {
              title: "Atanma Biçimi",
              desc: "Mahkeme tarafından atanmaz. Dava taraflarından biri (davacı veya davalı) veya vekilleri (avukatlar) tarafından serbestçe seçilir ve görevlendirilir."
            },
            {
              title: "Hukuki Konumu",
              desc: "Hizmetini talep eden tarafın iddialarının bilimsel doğruluğunu araştırır. Ancak bilimsel etiğe sadık kalmak şartıyla, taraflı savunma mekanizmasının teknik ayağını oluşturur."
            },
            {
              title: "Raporun Niteliği",
              desc: "Hazırladığı 'Uzman Görüşü', mahkemede doğrudan bir bilirkişi raporu gibi işlem görmez; ancak mahkemeye sunulan ve resmi bilirkişi raporunu teknik/bilimsel açıdan denetleyen çok güçlü bir 'Delil ikamesi' ve iddia/savunma unsurudur."
            }
          ]
        },
        {
          heading: "Temel Farklar ve Karşılaştırma",
          text: "İki unvan arasındaki çizgiyi netleştirmek gerekirse, operasyonel ve yasal farklar şu şekilde özetlenebilir:",
          items: [
            {
              title: "Görevlendirme Yetkisi",
              desc: "Bilirkişiyi sadece kamu otoritesi (kamu adına hakim/savcı) görevlendirebilirken; Uzmanı, davanın tarafları parasını ödeyerek kendisi görevlendirir."
            },
            {
              title: "Raporu Denetleme Gücü",
              desc: "Resmi bilirkişi raporunda hatalı, eksik veya bilimsellikten uzak bir değerlendirme varsa; bunu mahkeme karşısında çürütmenin ve hakimi ikna etmenin en etkili yolu, dosyaya akademik ve teknik bir 'Uzman Görüşü' sunmaktır."
            },
            {
              title: "Yemin ve Sorumluluk",
              desc: "Bilirkişiler göreve başlamadan önce mahkeme huzurunda yemin ederler ve kanuni olarak 'kamu görevlisi' sayılırlar. Uzman mütalaası veren kişi ise kendi bilimsel yetkinliği ve imzasının sorumluluğunu taşır."
            }
          ],
          quote: "Özetle; Bilirkişi mahkemenin davanın çözümü için başvurduğu resmi bir danışman iken; Uzman Görüşü, tarafların mahkemedeki iddialarını bilimsel olarak ispatlamak veya hatalı bilirkişi raporlarına teknik olarak itiraz etmek için kullandığı en yasal ve güçlü savunma aracıdır."
        }
      ]
    },
    {
      id: 'inceleme-suresi',
      title: 'Yangın İncelemesi Ne Kadar Sürer?',
      description: 'Saha çalışmasından laboratuvar analizlerine ve resmi teknik raporlama aşamasına kadar geçen zaman dilimi.',
      imageUrl: '/assets/InformationBankImage/yangin(2).jpg',
      slug: 'yangin-incelemesi-ne-kadar-surer',
      sections: [
        {
          heading: "Süreci Belirleyen Temel Dinamikler",
          text: "Bir yangın incelemesinin ne kadar süreceği sorusunun tek bir sabit cevabı yoktur; çünkü her yangın mahalli kendine has dinamiklere, yapısal büyüklüğe ve tahribat derecesine sahiptir. İnceleme süreci; sadece olay yerinde yürütülen fiziksel saha çalışmasından ibaret olmayıp, laboratuvar analizleri, şahit/mağdur ifadelerinin teknik verilerle çelişki kontrolü ve teknik rapor yazımı gibi titizlik gerektiren kronolojik aşamalardan oluşur."
        },
        {
          heading: "Ölçeğe Göre Saha İnceleme Süreleri",
          text: "Uzman ekiplerin yangın mahallinde delil toplama, yanma şablonlarını çıkarma ve fotoğraflama/tarama işlemleri yangının büyüklüğüne göre şu şekilde değişiklik gösterir:",
          items: [
            {
              title: "Küçük Ölçekli Alanlar (Konut, Araç ve Ofis Yangınları)",
              desc: "Ortalama 2 ile 4 saat arasında bir saha çalışması yeterli olmaktadır. Odak noktası dar olduğu için başlangıç lokasyonuna (O-A noktası) ulaşmak ve elektrik tesisatı incelemelerini tamamlamak daha kısa sürer."
            },
            {
              title: "Orta Ölçekli Alanlar (Ticari İşletmeler, Depolar ve Atölyeler)",
              desc: "Alan büyüklüğü ve içerideki yanıcı madde çeşitliliği arttığı için saha çalışması genellikle 1 tam iş günü (8-12 saat) sürer. Havalandırma kanalları, makine yerleşimleri ve yangın algılama sistemlerinin log kayıtları da bu süreye dahil edilir."
            },
            {
              title: "Büyük Ölçekli Alanlar (Endüstriyel Tesisler, Fabrikalar ve Kimyasal Depolar)",
              desc: "Bu tür kompleks yapılarda saha çalışması günleri, hatta bazen haftaları bulabilir. Çöken çatı ve çelik konstrüksiyon yapıların altında kalan delillere ulaşmak için iş makineleri eşliğinde katman katman enkaz kaldırma operasyonları yürütülür."
            }
          ]
        },
        {
          heading: "Arka Plan Süreçleri ve Laboratuvar Aşaması",
          text: "Saha çalışması bittikten sonra, dosyanın resmiyet kazanması ve kesinleşmesi için arka planda teknik bir mesai başlar:",
          items: [
            {
              title: "Numune ve Kimyasal Analizler (2 - 5 İş Günü)",
              desc: "Saha incelemesinde kundaklama veya hızlandırıcı şüphesiyle alınan kül, toprak veya yanmış malzeme numuneleri laboratuvara gönderilir. Gaz kromatografisi (GC-MS) testlerinin sonuçlanması yoğunluğa göre birkaç gün sürer."
            },
            {
              title: "Veri Korelasyonu ve Dijital İncelemeler (1 - 3 İş Günü)",
              desc: "Varsa çevre kameraları, yangın paneli log dökümleri ve tanık beyanları, fiziki bulgularla karşılaştırılır. Yangının çıkış anı ile elektrik şebekesindeki dalgalanma saatleri milisaniyelik olarak eşleştirilir."
            }
          ]
        },
        {
          heading: "Nihai Raporun Teslim Süresi ve Sonuç",
          text: "Tüm bu bilimsel ve teknik veriler bir araya getirildikten sonra, adli makamlar ya da sigorta şirketleri nezdinde delil niteliği taşıyacak olan resmi teknik raporun kaleme alınması aşamasına geçilir.",
          items: [
            {
              title: "Standart Teslim Süresi",
              desc: "Herhangi bir laboratuvar aksaması veya ekstra bürokratik engel olmadığı durumlarda, yangın anından itibaren nihai ve imzalı teknik raporun hazır hale getirilmesi genellikle 7 ile 15 iş günü arasında tamamlanmaktadır."
            }
          ],
          quote: "Özetle; Doğru ve mahkemede çürütülemeyecek bir yangın kriminal raporu, aceleye getirilmeyecek kadar kritiktir. Hızlı bir saha tespiti, birkaç günlük laboratuvar titizliği ve güçlü bir mühendislik analiziyle birleştiğinde en geç iki hafta içinde kesin sonuç veren hukuki bir delile dönüşür."
        }
      ]
    },
    {
      id: 'hizlandirici-tespiti',
      title: 'Hızlandırıcı Madde Analizi Nasıl Yapılır?',
      description: 'Kundaklama şüphesi taşıyan olay yerlerinde kullanılan gelişmiş kimyasal analiz, numune alma ve laboratuvar tespit yöntemleri.',
      imageUrl: '/assets/InformationBankImage/hizlandirici.png',
      slug: 'hizlandirici-madde-analizi-nasil-yapilir',
      sections: [
        {
          heading: "Hızlandırıcı Madde Nedir ve Neden Analiz Edilir?",
          text: "Kundaklama eylemlerinde, yangının hızla büyümesini, kontrol dışına çıkmasını ve yapıya maksimum zarar vermesini sağlamak amacıyla genellikle benzin, dizel (motorin), tiner, alkol, gaz yağı veya çakmak gazı gibi sıvı veya gaz halindeki yanıcı kimyasallar kullanılır. Bu maddelere yangın literatüründe 'hizmet kolaylaştırıcı' veya 'hizmet hızlandırıcı' (accelerant) denir. Yangın kriminali, bu maddelerin küller ve kurumlar arasında kalan mikroskobik izlerini arayarak kasıt unsurunu (sabotajı) bilimsel olarak kanıtlar."
        },
        {
          heading: "Saha Çalışması: Numunelerin Toplanması",
          text: "Laboratuvar analizinin başarısı, olay yerinden doğru numunenin doğru teknikle alınmasına bağlıdır. Yangın mahallindeki devasa ısıya rağmen, gözenekli yüzeyler hızlandırıcıları koruyabilir:",
          items: [
            {
              title: "Doğru Noktaların Belirlenmesi",
              desc: "Uzmanlar; ahşap zemin çatlakları, halı altları, süpürgelik arkaları, betonun gözenekli alanları ve yanma şablonlarının (V-pattern) en dip noktalarından numune toplar. Çünkü sıvı maddeler yer çekimiyle buralara sızar ve tabandaki oksijensizlik nedeniyle tamamen yanmaktan kurtulur."
            },
            {
              title: "Hava Sızdırmaz Özel Ambalajlama",
              desc: "Toplanan kanıtlar kesinlikle plastik torbalara konulmaz; çünkü hızlandırıcılar uçucudur ve plastikle reaksiyona girebilir. Bunun yerine, kimyasal uçuculuğu sıfıra indiren özel astarlı, hava sızdırmaz metal kutular (Arson Cans) veya naylon içermeyen özel polimer torbalar kullanılır."
            }
          ]
        },
        {
          heading: "Laboratuvar Aşaması: Altın Standart GC-MS",
          text: "Laboratuvara ulaşan kanıtlar, dünyada adli kimya alanında 'altın standart' olarak kabul edilen son teknoloji cihazlarla analiz sürecine tabi tutulur:",
          items: [
            {
              title: "Katı Faz Mikroözütleme (SPME Technique)",
              desc: "Metal kutu hafifçe ısıtılarak numunenin içindeki uçucu maddelerin kutu boşluğuna gaz olarak salınması sağlanır. Özel bir fiber optik iğne (SPME) yardımıyla bu gaz emilir ve ayrıştırılmak üzere cihaza enjekte edilir."
            },
            {
              title: "Gaz Kromatografisi (GC)",
              desc: "Cihaza giren karışım, çok ince ve uzun bir tüpün (kolon) içinden geçirilir. Karışımdaki kimyasal maddeler, moleküler ağırlıklarına ve kaynama noktalarına göre bu tüpün içinden farklı sürelerde (retansiyon zamanı) çıkarak birbirlerinden tamamen ayrışır."
            },
            {
              title: "Kütle Spektrometresi (MS)",
              desc: "Ayrışan moleküller elektron bombardımanına tutularak iyonlarına parçalanır. Her kimyasal maddenin tıpkı bir insan parmak izi gibi benzersiz bir 'kütle spektrumu parmak izi' vardır. Bu sayede numunedeki maddenin benzin mi, tiner mi yoksa o odadaki sıradan bir mobilya cilası mı olduğu %100 kesinlikle ayırt edilir."
            }
          ]
        },
        {
          heading: "Analizin Hassasiyeti ve Hukuki Ağırlığı",
          text: "Modern GC-MS cihazları o kadar hassastır ki; tonlarca su ve itfaiye köpüğüyle müdahale edilmiş, üzerinden günler geçmiş bir enkazda bile milyonda bir (ppm) veya milyarda bir (ppb) seviyesindeki hidrokarbon zincirlerini (akaryakıt kalıntılarını) tespit edebilir.",
          quote: "Özetle; Hızlandırıcı madde analizi, kundakçının arkasında bıraktığı kimyasal parmak izini bulma sürecidir. Laboratuvardan alınan pozitif bir GC-MS raporu, mahkemelerde yoruma yer bırakmayan, şüpheleri ortadan kaldıran en somut adli delillerin başında gelir."
        }
      ]
    },
    {
      id: 'elektriksel-ark-izleri',
      title: 'Elektriksel Ark mı Sebep mi Sonuç mu?',
      description: 'Yangın mahallinde bulunan kısa devre izlerinin yangını başlatan ana unsur mu (neden) yoksa yangın ısısıyla sonradan oluşan bir hasar mı (sonuç) olduğunun tespiti.',
      imageUrl: '/assets/InformationBankImage/elektrikselark.png',
      slug: 'elektriksel-ark-mi-sebep-mi-sonuc-mi',
      sections: [
        {
          heading: "Elektrik Kaynaklı Yangınlarda En Büyük Yanılgı",
          text: "Yangın raporlarında en sık karşılaşılan kolaycı yaklaşımlardan biri, enkazda yanmış veya erimiş bir kablo görüldüğünde yangının nedenini doğrudan 'elektrik kontağı' olarak rapora geçirmektir. Oysa elektrik kabloları, yangın başka bir sebepten (örneğin mum devrilmesi veya sabotaj) çıksa bile, alevlerin yalıtkanı (plastik kılıfı) eritmesi sonucu birbirine değerek kısa devre yapabilir. Yangın kriminalinin en kritik görevlerinden biri, bu arkın yangından önce mi (yangının sebebi) yoksa yangın esnasında mı (yangının sonucu) meydana geldiğini bilimsel olarak ayırt etmektir."
        },
        {
          heading: "Ark Türleri: Primer Ark vs. Sekonder Ark",
          text: "Bakır veya alüminyum iletkenlerde meydana gelen elektriksel erime izleri, oluştukları zaman dilimine göre iki ana kategoriye ayrılır:",
          items: [
            {
              title: "Primer Ark (Neden / Yangını Başlatan Olay)",
              desc: "Yangın henüz başlamadan önce, normal oda sıcaklığında ve normal atmosferik koşullarda meydana gelen kısa devredir. Tesisat hatası, aşırı yüklenme veya kablo aşınması nedeniyle oluşan bu ilk kıvılcım, çevredeki yanıcı maddeleri tutuşturarak yangını başlatır."
            },
            {
              title: "Sekonder Ark (Sonuç / Yangın Esnasında Oluşan Olay)",
              desc: "Başka bir nedenden dolayı halihazırda başlamış ve büyümüş olan yangının, kabloların dışındaki plastik koruyucu izole tabakayı eritmesi sonucu iletkenlerin birbirine temasıyla meydana gelen kısa devredir. Bu ark, yangının doğrudan bir sonucudur."
            }
          ]
        },
        {
          heading: "Laboratuvarda Bilimsel Ayrım Nasıl Yapılır?",
          text: "Saha çalışmalarında toplanan erimiş kablo uçları (beads/kürecikler), metalurji laboratuvarlarında mikroskobik (SEM - Taramalı Elektron Mikroskobu) ve metalografik analizlere tabi tutulur. Ayrım şu bilimsel verilere dayanır:",
          items: [
            {
              title: "Mikro Yapısal Boşluklar ve Gaz Kabarcıkları",
              desc: "Kısa devre anında bakır milisaniyeler içinde binlerce dereceye ulaşır ve erir. Eğer ark yangından önce (normal odada) oluştuysa, eriyen bakır hızla soğurken havadaki oksijeni içine hapseder ve küreciğin içinde pürüzsüz, mikroskobik gaz boşlukları oluşturur."
            },
            {
              title: "Oksit Tabakası ve Karbon Sızması",
              desc: "Eğer ark yangın esnasında (Sekonder) oluştuysa, ortamda zaten yoğun bir duman, karbonmonoksit ve yüksek ısı vardır. Bu kaotik ortamda oluşan küreciğin kristal yapısında yoğun karbon infiltrasyonu (sızması) ve kalın bir bakır-oksit tabakası tespit edilir. Bu durum, arkın oksijeni tükenmiş, dumanlı ve sıcak bir ortamda gerçekleştiğini kanıtlar."
            }
          ]
        },
        {
          heading: "Analizin Hukuki ve Finansal Önemi",
          text: "Bu ayrım, adli davalarda suçlunun kim olduğunun belirlenmesinde ve sigorta şirketlerinin hasar tazminatı ödemelerinde devrimsel bir öneme sahiptir.",
          items: [
            {
              title: "Sorumluluk Tespiti",
              desc: "Yapılan analizde arkın 'Sekonder' (sonuç) olduğu ortaya çıkarsa, mal sahibi veya kiracının 'yangın elektrikten çıktı, benim suçum yok' savunması çöker ve yangının asıl gizli nedeni (ihmal, sabotaj vb.) aranmaya devam edilir."
            }
          ],
          quote: "Özetle; Her eriyen kablo yangının suçlusu değildir, bazen sadece yangının kurbanıdır. Metallerin mikroskobik hafızasını inceleyen yangın kriminali, bakır küreciklerin kristal yapısını çözerek adalet mekanizmasına 'asla yanıltılamaz' teknik kanıtlar sunar."
        }
      ]
    },
    {
      id: 'flashover-olayi',
      title: 'Flashover Nedir ve Neden Tehlikelidir?',
      description: 'Kapalı bir alandaki yangının, kontrol edilebilir bir aşamadan çıkıp tüm odanın aynı anda alevlere teslim olduğu o kritik ve ölümcül ani tutuşma evresi.',
      imageUrl: '/assets/InformationBankImage/Flashover.jpg',
      slug: 'flashover-nedir',
      sections: [
        {
          heading: "Flashover Fenomeninin Bilimsel Tanımı",
          text: "Flashover; kapalı bir mahalde (oda, ofis, depo vb.) devam eden yangında, ortamdaki tüm yanıcı malzemelerin yüzey sıcaklıklarının, açığa çıkan devasa radyasyon (ışınım) ısısı nedeniyle aynı anda tutuşma sıcaklığına ulaşıp aniden, saniyeler içinde hep birlikte alev alması olayıdır. Bu bir patlama değil, termal bir dengesizlik ve geçiş evresidir. Yangın bu ana kadar 'yakıt kontrollü' (yani yanan nesne kadar büyük) ilerlerken, Flashover gerçekleştikten sonra artık tamamen 'havalandırma/oksijen kontrollü' hale gelir ve odadaki her şey tek bir dev alev kütlesine dönüşür."
        },
        {
          heading: "Flashover Aşamasına Nasıl Ulaşılır? (Kronolojik Süreç)",
          text: "Bir odadaki küçük bir alevin Flashover seviyesine gelmesi, odadaki malzeme türüne ve hava akımına bağlı olarak dakikalar içinde şu aşamalarla gerçekleşir:",
          items: [
            {
              title: "Termal Radyasyon ve Isı Birikmesi",
              desc: "Yatak, koltuk veya masa gibi ilk tutuşan nesneden çıkan duman ve sıcak gazlar (karbonmonoksit vb.) hafif oldukları için hızla tavana yükselir. Tavanda biriken bu sıcak gaz tabakası (thermal layer), odanın tabanına doğru devasa bir radyan ısı (ısı dalgası) yansıtmaya başlar."
            },
            {
              title: "Piroliz (Gazlaşma) Süreci",
              desc: "Tavandan aşağı doğru vuran bu yoğun radyasyon ısısı, odanın diğer ucunda duran ve henüz alevle temas etmemiş olan mobilyaların, perdelerin ve plastiklerin kimyasal yapısını bozarak yanıcı gazlar salmasına (piroliz) neden olur."
            },
            {
              title: "Kritik Eşik: 500°C - 600°C",
              desc: "Tavan sıcaklığı yaklaşık 500°C ile 600°C arasına ulaştığında ve tabana vuran ısı akısı (heat flux) belirli bir gücü (ortalama 20 kW/m²) geçtiğinde, odadaki tüm nesneler saniyeler içinde, hiçbir kıvılcım değmeden kendi kendine (spontan olarak) parlar."
            }
          ]
        },
        {
          heading: "Flashover Neden Bu Kadar Tehlikelidir?",
          text: "Yangın kriminali ve itfaiye ekipleri için Flashover aşaması, geri dönüşü olmayan bir kırılma noktasıdır:",
          items: [
            {
              title: "Hayatta Kalma Süresi Sıfıra İner",
              desc: "Flashover gerçekleştikten sonra oda içindeki sıcaklık aniden 800°C ile 1000°C'nin üzerine fırlar. Bu ortamda modern itfaiyeci kıyafetleri dahil hiçbir koruyucu ekipman dayanamaz, içerideki canlıların hayatta kalma şansı tamamen ortadan kalkar."
            },
            {
              title: "Yapısal Çökme Riski Başlar",
              desc: "Aşırı yüksek termal yük, betonun çatlamasına, çelik konstrüksiyonların mukavemetini kaybederek bükülmesine ve taşıyıcı kolonların zarar görmesine yol açarak binanın çökme riskini tetikler."
            },
            {
              title: "Yangının Diğer Alanlara Sıçraması",
              desc: "Flashover sonrası odadan taşan devasa alevler ve aşırı sıcak gazlar, kapıların altından veya pencerelerden çıkarak binanın diğer odalarını ve koridorlarını da jet hızıyla ateşe verir."
            }
          ]
        },
        {
          heading: "Yangın Kriminali Açısından Flashover İncelemesi",
          text: "Bir yangın yerini inceleyen adli uzmanlar için Flashover'ın gerçekleşip gerçekleşmediğini anlamak davanın gidişatını değiştirebilir:",
          items: [
            {
              title: "Delil Tahrifatı ve Maskeleme",
              desc: "Flashover, odadaki her şeyi homojen bir şekilde kavurduğu için yangının ilk başladığı asıl noktayı (O-A noktasını) gizleyebilir. Uzmanlar, Flashover öncesi oluşan derin yanma izleri ile Flashover sonrası oluşan yüzeysel kavrulmaları mikroskobik olarak ayırmak zorundadır."
            },
            {
              title: "Zaman Çizelgesi (Timeline) Oluşturma",
              desc: "Odadaki eşyaların türüne bakılarak Flashover'ın kaçıncı dakikada gerçekleştiği matematiksel yangın modelleriyle simüle edilir. Bu sayede 'itfaiye geç mi geldi?' ya da 'yangın söndürme sistemleri zamanında çalıştı mı?' gibi hukuki sorular kesin olarak yanıtlanır."
            }
          ],
          quote: "Özetle; Flashover, yangının canavarlaştığı andır. Bu kritik eşikten önce yangın yerel bir olayken, bu eşikten sonra tüm yapıyı tehdit eden küresel bir felakete dönüşür. Yangın kriminali, enkazdaki ısıl hasar katmanlarını inceleyerek bu dehşet anının kronolojisini saniye saniye ortaya çıkarır."
        }
      ]
    },
    {
      id: 'spontan-yanma',
      title: 'Spontan Yanma Mümkün mü?',
      description: 'Dışarıdan bir alev, kıvılcım veya yapay ısı kaynağı olmaksızın, maddelerin kendi iç kimyasal reaksiyonlarıyla yangın başlatma potansiyeli.',
      imageUrl: '/assets/InformationBankImage/Yangin-Cesitleri-Nelerdir_1.jpg',
      slug: 'spontan-yanma-mumkun-mu',
      sections: [
        {
          heading: "Spontan Yanmanın Bilimsel Altyapısı",
          text: "Halk arasında 'kendi kendine yanma' olarak bilinen spontan yanma, tamamen gerçek ve bilimsel bir olgudur. Dışarıdan bir kibrit, çakmak veya elektrik arkı müdahalesi olmaksızın, bir maddenin kendi içinde meydana gelen ekzotermik (ısı veren) kimyasal veya biyolojik reaksiyonlar sonucu ürettiği ısının, ortamdan uzaklaşamayarak birikmesiyle başlar. Biriken bu iç ısı, maddenin kendi kendine tutuşma sıcaklığına (auto-ignition temperature) ulaştığı an alan aniden alev alır. Eğer ortamda bu ısıyı dağıtacak yeterli hava sirkülasyonu yoksa, spontan yanma kaçınılmaz bir felakete dönüşür."
        },
        {
          heading: "Spontan Yanmayı Tetikleyen En Yaygın Maddeler",
          text: "Endüstriyel tesislerde, depolarda ve hatta evlerde kendi kendine tutuşma riski en yüksek olan materyaller şunlardır:",
          items: [
            {
              title: "Keten Tohumu Yağı ve Yağlı Bezler",
              desc: "Özellikle mobilya imalathanelerinde, oto boyacılarında veya restoranlarda kullanılan bitkisel/endüstriyel yağ bulaşmış temizlik bezleri en büyük risk grubudur. Bu yağlar havayla temas ettiğinde oksitlenmeye başlar. Oksitlenme ekzotermik bir süreçtir. Bezler üst üste yığılıp bir kova içine atıldığında, içeride oluşan ısı kaçamaz ve bezleri kendi kendine tutuşturur."
            },
            {
              title: "Biyolojik Atıklar, Gübre ve Saman Yığınları",
              desc: "Tarımsal depolarda veya çiftliklerde nemli bırakılan saman balyaları ve büyük gübre yığınları, içlerindeki bakterilerin ve mikroorganizmaların hızla üremesiyle biyolojik olarak ısınır. Bu organik aktivite iç sıcaklığı 70°C - 80°C üzerine çıkardığında kimyasal süreçler devreye girer ve saman yığını merkezinden yanmaya başlar."
            },
            {
              title: "Kömür Depoları ve Silolar",
              desc: "Yığın halindeki kömürler, havadaki oksijeni yavaşça absorbe ederek yüzeyde düşük seviyeli bir yanma (oksidasyon) başlatır. Devasa kömür depolarının tabanında biriken bu ısı, basınçla birleştiğinde kömürün aniden içten içe korlanmasına ve ardından alevlenmesine neden olur."
            }
          ]
        },
        {
          heading: "Kriminal İncelemede Kundaklama ile Ayrımı",
          text: "Spontan yanma yangınları, olay yeri inceleme ekipleri tarafından sıklıkla yanlış değerlendirilerek 'kundaklama veya sabotaj' olarak kayda geçebilir. Çünkü yangının görünürde hiçbir mantıklı (elektrik, ocak vb.) sebebi yoktur. Yangın kriminali uzmanları ayrımı şu teknik bulgularla yapar:",
          items: [
            {
              title: "Merkezkaç Yanma Şablonu (İçten Dışa Doğru Yanma)",
              desc: "Klasik bir kundaklamada yangın, hızlandırıcının döküldüğü yüzeyin dışından içeri doğru ilerler. Spontan yanmada ise tam tersi bir şablon görülür; yığının (bezlerin veya samanın) tam merkez noktası tamamen küle dönmüşken, dış katmanlar daha az hasar almıştır. Yani yangın içten dışa doğru büyümüştür."
            },
            {
              title: "Kimyasal Analiz (GC-MS Kontrolü)",
              desc: "Yangın mahallinden alınan numuneler laboratuvarda test edilir. Eğer ortamda benzin, tiner gibi harici bir akaryakıt (hızlandırıcı) izine rastlanmaz, aksine sadece doymamış yağ asitlerinin (keten tohumu yağı vb.) oksidasyon türevleri bulunursa, olayın sabotaj değil spontan yanma olduğu tescillenir."
            }
          ],
          quote: "Özetle; Spontan yanma, doğanın kendi kendine çıkardığı gizli bir yangın türüdür. Harabe halindeki olay yerinde, enkazın altındaki maddelerin iç dünyasını ve yanma yönünü (içten dışa) doğru okuyan yangın kriminali, masum bir işletme sahibini haksız bir kundaklama suçlamasından veya sigorta mağduriyetinden kurtarabilir."
        }
      ]
    },
    {
      id: 'yangin-yukü-hesabi',
      title: 'Yangın Yükü Analizi Ne İşe Yarar?',
      description: 'Bir yapı içerisindeki tüm yanıcı malzemelerin toplam termal enerji potansiyelinin hesaplanması ve adli olay yeri analizindeki rolü.',
      imageUrl: '/assets/InformationBankImage/yangin-yuku.jpg',
      slug: 'yangin-yuku-analizi-ne-ise-yarar',
      sections: [
        {
          heading: "Yangın Yükü Nedir? (Termal Enerji Havuzu)",
          text: "Yangın yükü; kapalı bir alanda veya yapıda bulunan mobilyalar, zemin kaplamaları, tekstil ürünleri, dekorasyon malzemeleri ve hatta binanın yapısal ahşap/plastik bileşenleri dahil olmak üzere, yanma potansiyeli olan tüm maddelerin toplam ağırlığının ve bunların yanma ısılarının (MJ/m² veya kcal/m² cinsinden) matematiksel ifadesidir. Basit bir anlatımla; yangın yükü, o odanın yangın esnasında üretebileceği toplam 'termal enerji havuzunu' ve ısı miktarını gösterir. Bir yapıda yangın yükü ne kadar yüksekse, yangının çıkaracağı ısı enerjisi, süresi ve çevreye vereceği tahribat o kadar büyük olur."
        },
        {
          heading: "Kriminal İncelemede Yangın Yükünün Kritik Rolü",
          text: "Adli yangın inceleme uzmanları, harabe haline gelmiş bir enkazda sadece gözlemsel kanıt toplamazlar; alanı matematiksel olarak simüle ederler. Yangın yükü analizi burada 3 temel amaca hizmet eder:",
          items: [
            {
              title: "Anormal Yangın Davranışının Tespiti (Sabotaj Şüphesi)",
              desc: "Bir yapının içindeki eşyaların normal şartlarda ne kadar sürede ve ne kadar yüksek ısıda yanacağı (ısı salınım oranı - HRR) bellidir. Eğer bir odadaki yangının büyüme ve yayılma hızı, o odadaki mevcut yangın yükünün teorik limitlerinden çok daha yüksekse; uzmanlar hemen dışarıdan bir müdahale, yani yanma sürecini yapay olarak hızlandıran sıvı akaryakıtlar (benzin, tiner vb.) kullanıldığından şüphelenir."
            },
            {
              title: "Süre ve Yoğunluk Korelasyonu",
              desc: "Enkazda eriyen metallerin (örneğin alüminyum pencere kasaları veya çelik kirişler) durumuna bakılarak o odanın kaç dereceye ulaştığı tahmin edilir. Yangın yükü hesabı yapılarak, odadaki malzemelerin bu sıcaklığı tek başına üretip üretemeyeceği hesaplanır. Eğer odadaki iki koltuk ve bir halı, çelik kirişi eritecek termal gücü üretemiyorsa, gizli bir ısı kaynağının varlığı kesinleşir."
            },
            {
              title: "Yangın Güvenlik Sistemlerinin Denetimi",
              desc: "Özellikle endüstriyel tesis ve fabrika yangınlarında, projelendirme aşamasında beyan edilen yangın yükü ile yangın anındaki gerçek yangın yükü kıyaslanır. Tesis, ruhsatta belirttiğinden çok daha fazla yanıcı hammadde depoladıysa ve bu yüzden sprinkler (otomatik söndürme) sistemi yetersiz kaldıysa, hukuki kusur ve sigorta sorumluluğu doğrudan işletmeye yüklenir."
            }
          ]
        },
        {
          heading: "Matematiksel Modelleme Nasıl Yapılır?",
          text: "Yangın kriminalinde bu analiz, bilgisayar destekli gelişmiş CFD (Hesaplamalı Akışkanlar Dinamiği) yazılımları ile simüle edilir. Süreç şu adımlarla ilerler:",
          items: [
            {
              title: "Malzeme Envanteri Çıkarılması",
              desc: "Yangın öncesi yerleşim planlarından, faturalardan veya tanık beyanlarından odadaki malzemelerin cinsi ve kütlesi (kg) belirlenir."
            },
            {
              title: "Isıl Değer Çarpımı",
              desc: "Her malzemenin (örn: ahşap için ~18 MJ/kg, poliüretan sünger için ~24 MJ/kg) net ısıl değeri toplam kütle ile çarpılarak odanın toplam megajoule (MJ) değeri hesaplanır ve taban alanına bölünerek metrekare başına düşen yangın yükü bulunur."
            }
          ],
          quote: "Özetle; Yangın yükü analizi, küllerin ardındaki matematiği çözmektir. Yangının yayılma hızı ile binadaki mevcut enerji potansiyeli arasındaki uyumu inceleyen yangın kriminali uzmanları, bir yangının doğal akışında mı büyüdüğünü yoksa kundaklama amaçlı kimyasallarla mı canavarlaştırıldığını bu formüller sayesinde kesin olarak kanıtlar."
        }
      ]
    },
    {
      id: 'deprem-afet-yonetimi',
      title: 'Deprem Afet Yönetimi Nedir?',
      description: 'Deprem öncesi, esnası ve sonrasında can ve mal kaybını en aza indirmek amacıyla yürütülen bilimsel, stratejik ve operasyonel süreçlerin bütünü.',
      imageUrl: '/assets/InformationBankImage/deprem.jpeg',
      slug: 'deprem-afet-yonetimi-nedir',
      sections: [
        {
          heading: "Deprem Afet Yönetiminin Dört Kritik Evresi",
          text: "Modern afet yönetimi, sadece sarsıntı anında ne yapılacağı ile ilgilenmez; birbirini takip eden ve sürekli bir döngü halinde olan 4 temel aşamadan oluşur. Bu aşamaların her biri, afetin yıkıcı etkilerini azaltmada hayati bir zincirin halkasıdır."
        },
        {
          heading: "Operasyonel Aşamalara Göre Alınacak Önlemler",
          text: "Deprem riskini yönetmek, kriz anını beklemek yerine proaktif bir planlama yapmayı gerektirir. Süreç şu şekilde kategorize edilir:",
          items: [
            {
              title: "Zarar Azaltma ve Mitigasyon (Deprem Öncesi - 1. Aşama)",
              desc: "Tehlikelerin analiz edilerek risklerin minimize edilmesi sürecidir. Yapısal olarak binaların sismik yönetmeliklere uygun inşa edilmesi, kentsel dönüşüm çalışmaları, zemin etütlerinin doğru yapılması ve sigorta sistemlerinin (DASK) yaygınlaştırılması bu aşamanın en güçlü unsurlarıdır."
            },
            {
              title: "Hazırlık Evresi (Deprem Öncesi - 2. Aşama)",
              desc: "Afet anında hızlı ve etkili müdahale edebilmek için yapılan tüm hazırlıkları kapsar. Erken uyarı sistemlerinin kurulması, kurumsal ve bireysel afet acil durum planlarının hazırlanması, lojistik depoların oluşturulması ve halka yönelik arama-kurtarma/ilkyardım eğitimlerinin verilmesi bu evrede yürütülür."
            },
            {
              title: "Afete Müdahale (Deprem Esnası ve Hemen Sonrası - 3. Aşama)",
              desc: "Depremin meydana geldiği andan itibaren başlayan zamana karşı yarış sürecidir. Haberleşme hatlarının açık tutulması, organize arama-kurtarma operasyonlarının başlatılması, triyaj (yaralı önceliklendirmesi) ve acil tıbbi müdahale, yangın/gaz sızıntısı gibi ikincil afetlerin önlenmesi ve geçici barınma (çadır/konteyner kent) alanlarının kurulmasını içerir."
            },
            {
              title: "İyileştirme ve Yeniden Yapılanma (Deprem Sonrası - 4. Aşama)",
              desc: "Etkilenen topluluğun yaşam standartlarını deprem öncesinden daha güvenli bir seviyeye getirmeyi amaçlar. Altyapının (su, elektrik, kanalizasyon) hızla onarılması, psikososyal destek hizmetlerinin başlatılması, kalıcı deprem konutlarının sismik izolasyon teknolojileriyle güvenli alanlara yeniden inşa edilmesi bu aşamadadır."
            }
          ]
        },
        {
          heading: "Kriminal ve Mühendislik Açısından Deprem Sonrası Analiz",
          text: "Afet yönetimi, meydana gelen yıkımlardan ders çıkararak geleceği inşa etmeyi de zorunlu kılar. Bu noktada adli ve mühendislik kriminali devreye girer:",
          items: [
            {
              title: "Yapısal Kusur ve Malzeme Analizi",
              desc: "Yıkılan binalardan alınan karot (beton numunesi) örnekleri, demir kalitesi taramaları ve zemin laboratuvar sonuçları incelenerek yıkımın mühendislik hatasından mı, malzeme çalınmasından mı yoksa kaçak kat gibi usulsüzlüklerden mi kaynaklandığı bilimsel olarak raporlanır."
            },
            {
              title: "Hukuki Kusur ve Sorumluluk Tespiti",
              desc: "Hazırlanan teknik raporlar doğrultusunda adli makamlara, müteahhitlerin, fenni mesullerin (yapı denetim uzmanlarının) veya ruhsat veren otoritelerin yasal sorumluluk oranları net olarak sunulur."
            }
          ],
          quote: "Özetle; Deprem afet yönetimi, doğanın kaçınılmaz gücüne karşı bilimin ve planlamanın oluşturduğu en koruyucu kalkandır. Depremi engellemek mümkün değildir ancak öncesinde alınacak mühendislik tedbirleri ve sonrasında yürütülecek bilimsel analizlerle depremin bir felakete dönüşmesi kesin olarak engellenebilir."
        }
      ]
    }
  ] as KnowledgeBaseItem[],

  KNOWLEDGEBASETEXT: {
    HERO_TITLE: 'Bilgi Bankası',
    HERO_SUBTITLE: 'Yangın kriminali ve hukuki süreçler hakkında merak ettiğiniz teknik detaylara aşağıdan ulaşabilirsiniz.',
    DETAIL_BUTTON: 'Detayları Gör',
  },

  INFORMANTİON_DETAILTEXT: {
    BACK_LINK: 'Bilgi Bankası',
    DETAIL_REVIEW: 'Detaylı İnceleme',
  },

  LEGAL_DATA: [
    {
      id: 'gizlilik-politikasi',
      title: 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
      description: 'Yangın Kriminal Platformu kullanıcılarının kişisel verilerinin korunması ve işlenme şartları.',
      imageUrl: '/assets/LegalImage/privacy.jpg',
      slug: 'gizlilik',
      sections: [
        {
          heading: "1. Veri Sorumlusunun Kimliği",
          text: "Yangın Kriminal Platformu olarak, kullanıcılarımızın kişisel verilerinin güvenliği ve gizliliği hususuna azami hassasiyet göstermekteyiz. 6698 sayılı KVKK uyarınca muhatap Veri Sorumlusu İstanbul merkezli platform yönetimimizdir."
        },
        {
          heading: "2. İşlenen Kişisel Verileriniz ve Toplanma Yöntemi",
          text: "Platformumuzu ziyaretiniz sırasında, tamamen veya kısmen otomatik yollarla (çerezler, log kayıtları) ya da tarafınızca formlar aracılığıyla paylaşılan; Kimlik (Ad, Soyad), İletişim (E-posta, Telefon) ve İşlem Güvenliği (IP adresi, site içi gezinme logları) verileriniz işlenmektedir."
        },
        {
          heading: "3. Kişisel Verilerin İşlenme Amaçları",
          text: "Toplanan kişisel verileriniz; platform üzerinden sunulan veri/bilgi bankası süreçlerinin yürütülmesi, analiz sistemlerinin geliştirilmesi, bilgi talep formlarına geri dönüş yapılması ve 5651 sayılı Kanun uyarınca siber güvenliğin sağlanması amacıyla işlenmektedir."
        },
        {
          heading: "4. KVKK Uyarınca Haklarınız",
          text: "Kanun'un 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, verilerin düzeltilmesini ellerinde bulundurma, silinmesini isteme haklarına sahipsiniz. Taleplerinizi bilgi@yanginkriminal.com adresine iletebilirsiniz."
        }
      ]
    },
    {
      id: 'kullanim-sartlari',
      title: 'Kullanım Şartları Sözleşmesi',
      description: 'Platform üzerindeki verilerin, analiz metodolojilerinin ve arayüzün kullanımına ilişkin kurallar.',
      imageUrl: '/assets/LegalImage/terms.jpg',
      slug: 'kullanimsartlari',
      sections: [
        {
          heading: "1. Kabul ve Şartlar",
          text: "Yangın Kriminal UI platformuna erişim sağlayarak veya platformdaki verileri inceleyerek, işbu kullanım şartlarını tamamen okuduğunuzu, anladığınızı ve kabul ettiğinizi beyan etmiş sayılırsınız."
        },
        {
          heading: "2. Fikri Mülkiyet ve Telif Hakları",
          text: "Platformda yer alan tüm yangın analizi metodolojileri, rapor şablonları, veri yapıları, marka kimliği, arayüz tasarımları ve kodlar platformun mülkiyetindedir. Yazılı izin alınmaksızın kopyalanamaz, çoğaltılamaz veya ticari amaçla kullanılamaz."
        },
        {
          heading: "3. Sorumluluk Sınırları",
          text: "Platformda sunulan veriler, bilgi ve analiz amaçlıdır. Adli veya kriminal vakalarda resmi rapor niteliği taşımamaktadır. Bu verilerin kullanımından doğabilecek maddi/manevi zararlardan platform yönetimi sorumlu tutulamaz."
        }
      ]
    },
    {
      id: 'cerez-politikasi',
      title: 'Çerez (Cookie) Politikası',
      description: 'Kullanıcı deneyimini iyileştirmek ve platform güvenliğini sağlamak amacıyla kullanılan çerezler hakkında bilgilendirme.',
      imageUrl: '/assets/LegalImage/cookies.jpg',
      slug: 'cerezpolitikasi',
      sections: [
        {
          heading: "1. Çerez Nedir?",
          text: "Çerezler, ziyaret ettiğiniz internet siteleri tarafından tarayıcınız aracılığıyla cihazınıza veya ağ sunucusuna depolanan küçük metin dosyalarıdır."
        },
        {
          heading: "2. Kullanım Amaçlarımız",
          text: "Sitemizde çerezler; kullanıcı deneyimini iyileştirmek, platformun performans optimizasyonunu sağlamak, oturum güvenliğini korumak ve istatistiksel analizler (ziyaretçi trafiği vb.) gerçekleştirmek amacıyla kullanılmaktadır."
        },
        {
          heading: "3. Çerezleri Nasıl Kontrol Edersiniz?",
          text: "Tarayıcınızın ayarlarını değiştirerek çerezlere ilişkin tercihlerinizi kişiselleştirme hakkına sahipsiniz. Çerezlerin engellenmesi, platformun bazı dinamik özelliklerinin ve grafik ekranlarının stabil çalışmasını engelleyebilir."
        }
      ]
    }
  ],

  SERVICES_DATA: [
    {
      id: 'yangin-mahali-analizi',
      title: 'Yangın Mahali Analizi',
      category: 'Kriminal İnceleme',
      description: 'Yangının çıkış nedenini, odak noktasını ve yayılma seyrini bilimsel yöntemlerle belirleme sürecidir. Uzman ekibimiz, fiziksel ve kimyasal delilleri titizlikle inceleyerek adli raporlama standartlarına uygun sonuçlar üretir.',
      imageUrl: '/assets/ServicesImage/yanginmahali.jpeg',
      slug: 'yangin-mahali-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Olay yerine bağlı (Ort. 2-5 Gün)' },
        { label: 'Raporlama', value: 'Adli ve Resmi Standartlara Uygun' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Geniş Kapsamlı Tanımı ve Analiz Süreçleri",
          text: "Yangın mahali analizi; meydana gelen bir yangının ardından olay yerinde kalan fiziksel ve kimyasal bulguların, uluslararası kriminalistik standartlara göre incelenmesidir. Uzman kadromuz, yangının kaotik yapısı altındaki gizli ipuçlarını deşifre ederek, adli makamların ve kurumların ihtiyaç duyduğu kesin, bilimsel cevapları üretir."
        },
        {
          heading: "Yapılan İncelemeler ve Süreç",
          text: "Bir yangın mahallinde gerçekleştirilen saha ve laboratuvar çalışmalarımız şu kritik operasyonel adımlardan oluşmaktadır:",
          items: [
            {
              title: "Odak Noktası Tespiti (Origin Analysis)",
              desc: "Yangının ilk başladığı bölge (orijin); yanma derinliği, kütle kaybı, yapısal deformasyonlar ve ısı akısı yönü analiz edilerek yüksek hassasiyetle belirlenir."
            },
            {
              title: "Delil Toplama ve Laboratuvar Analizi",
              desc: "Yangını hızlandırıcı maddelerin (benzin, tiner, alkol, solvent vb.) kalıntılarını saptamak amacıyla olay yerinden karbonize numuneler titizlikle toplanır ve kromatografik yöntemlerle incelenir."
            },
            {
              title: "Sanal Modelleme ve Raporlama",
              desc: "Elde edilen veriler ışığında yangının yayılma simülasyonu (FDS modellemeleri) yapılarak; yargı mercileri, adli makamlar ve sigorta kurumları için uluslararası standartlarda kriminal rapor hazırlanır."
            }
          ]
        },
        {
          heading: "Neden Profesyonel Analiz?",
          text: "Yangın yerleri, söndürme çalışmaları ve yüksek ısı nedeniyle delillerin en hızlı tahrif olduğu alanlardır. Zaman kaybetmeden yapılacak uzman bir inceleme, hak kayıplarının önüne geçer.",
          quote: "Özetle; Yangın mahali analizi, küllerin ardındaki gerçeği bilimsel metotlarla aydınlatarak adli süreçlere ve hasar tespitlerine yanıltılamaz, somut kanıtlar sunar."
        }
      ]
    },
    {
      id: 'elektrik-kaynakli-yangin-analizi',
      title: 'Elektrik Kaynaklı Yangın Analizi',
      category: 'Kriminal İnceleme',
      description: 'Elektrik tesisatları, cihazlar ve aşırı yüklenmelerden kaynaklanan yangınların kök nedenlerini bilimsel yöntemlerle belirleme sürecidir. Uzman ekibimiz, elektriksel ark, kısa devre ve erime izlerini inceleyerek adli standartlarda raporlar üretir.',
      imageUrl: '/assets/ServicesImage/elektrik-kaynakli-yanginlar.png',
      slug: 'elektrik-kaynakli-yangin-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Laboratuvar analizine bağlı (Ort. 3-6 Gün)' },
        { label: 'Raporlama', value: 'Adli, Resmi ve Sigorta Standartlarına Uygun' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Elektriksel Yangınların Kök Neden Analizi",
          text: "Elektrik kaynaklı yangın analizi; yangın sonrasında olay yerinde kalan kablolar, sigorta kutuları, şalterler ve elektronik cihazlar üzerindeki elektriksel anomalilerin incelenmesidir. Uzman kadromuz, yangının bir elektrik arızasından mı çıktığını, yoksa yangın ısısı nedeniyle mi elektriksel hasar oluştuğunu (primary vs. secondary arcing) bilimsel olarak ayırt eder."
        },
        {
          heading: "Gerçekleştirilen Teknik İncelemeler ve Süreç",
          text: "Elektriksel yangın şüphelerinde laboratuvar ve saha ekiplerimiz tarafından yürütülen kritik operasyonel adımlar şunlardır:",
          items: [
            {
              title: "Ark ve Kısa Devre İncelemesi (Arc Mapping)",
              desc: "Kablolar ve bağlantı noktalarındaki mikroskobik erime incileri (beading) analiz edilerek, arızanın yangından önce mi (yangına sebep olan) yoksa yangın sırasında mı meydana geldiği yüksek hassasiyetle belirlenir."
            },
            {
              title: "Termal ve Aşırı Yük Analizi",
              desc: "Tesisat üzerindeki gevşek bağlantılar, uygunsuz kablo kesitleri ve aşırı yüklenme kaynaklı ısı artışlarının (omik ısınma) izleri, metalurjik laboratuvar testleri ve mikroskobik incelemelerle taranır."
            },
            {
              title: "Koruma Elemanları ve Cihaz İncelemesi",
              desc: "Sigortalar, Kaçak Akım Röleleri ve şalterlerin yangın anındaki pozisyonları, açma yapıp yapmadıkları ve görevlerini yerine getirip getirmedikleri teknik otopsi yöntemleriyle raporlanır."
            }
          ]
        },
        {
          heading: "Neden Elektriksel Analiz Yapılmalı?",
          text: "Birçok yangın, gerçek neden bulunamadığında kolayca 'elektrik kontağı' denilerek geçiştirilmektedir. Oysa sigorta rücu süreçlerinde ve adli yargılamalarda, kusurlu ürün veya hatalı işçilik tespiti için bu inceleme hayati önem taşır.",
          quote: "Özetle; Elektrik kaynaklı yangın analizi, eriyen metallerin ve kömürleşen devrelerin dilini çözerek, adli makamlara ve sigorta kurumlarına yanıltılamaz, teknik ve hukuki kanıtlar sunar."
        }
      ]
    },
    {
      id: 'kimyasal-yangin-ve-yanici-madde-analizi',
      title: 'Kimyasal Yangın ve Yanıcı Madde Analizi',
      category: 'Kriminal İnceleme',
      description: 'Kimyasal reaksiyonlar, tehlikeli maddeler ve yanıcı/parlayıcı sıvıların (akseleran) dahil olduğu yangınların kök nedenlerini belirleme sürecidir. Laboratuvar analizlerimizle kundaklama ve endüstriyel kaza ayrımını kesin olarak ortaya koyuyoruz.',
      imageUrl: '/assets/ServicesImage/kimyasalyangin.jpg',
      slug: 'kimyasal-yangin-ve-yanici-madde-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Kromatografi analizine bağlı (Ort. 4-7 Gün)' },
        { label: 'Raporlama', value: 'Adli, Endüstriyel ve Resmi Standartlara Uygun' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Kimyasal ve Endüstriyel Yangınların Kriminalistik Analizi",
          text: "Kimyasal yangın ve yanıcı madde analizi; endüstriyel tesislerde, depolama alanlarında veya şüpheli yangın mahallerinde kimyasal reaksiyonların ve hızlandırıcı maddelerin rolünü tespit etme sürecidir. Uzman kadromuz, olay yerinden alınan numuneler üzerinde hassas testler gerçekleştirerek; yangının kendiliğinden ısınma (ekzotermik reaksiyon), yanlış depolama veya harici bir parlayıcı madde kullanımı (kundaklama) sonucu çıkıp çıkmadığını bilimsel olarak kanıtlar."
        },
        {
          heading: "Gerçekleştirilen Laboratuvar İncelemeleri ve Süreç",
          text: "Kimyasal ve parlayıcı madde şüphelerinde uzman ekiplerimiz ve akredite laboratuvar süreçlerimiz şu kritik adımlardan oluşmaktadır:",
          items: [
            {
              title: "Akseleran (Hızlandırıcı) ve Kalıntı Tespiti",
              desc: "Yangın mahallindeki gözenekli yüzeylerden, ahşap, tekstil ve beton kalıntılarından alınan numuneler; benzin, tiner, gaz yağı veya alkol gibi hidrokarbon bazlı yanıcı maddelerin izlerini saptamak amacıyla GC-MS (Gaz Kromatografisi-Kütle Spektrometrisi) cihazlarıyla analiz edilir."
            },
            {
              title: "Kendiliğinden Yanma ve Kimyasal Uyumluluk Testleri",
              desc: "Özellikle endüstriyel tesis yangınlarında; depolanan kimyasalların birbirleriyle reaksiyona girme riskleri, nem ve sıcaklık etkisiyle oluşan ekzotermik (ısı veren) bozunmalar ve kendi kendine tutuşma dinamikleri simüle edilerek kök neden saptanır."
            },
            {
              title: "Zehirli Gaz ve Piroliz Ürünleri Analizi",
              desc: "Yangın esnasında açığa çıkan gazların yayılım rotası ve malzemelerin ısıl bozunma (piroliz) ürünleri incelenerek; yangının patlama ile mi başladığı, yoksa yangın sonrası mı patlama evresine geçildiği teknik olarak raporlanır."
            }
          ]
        },
        {
          heading: "Neden Kimyasal ve Akseleran Analizi?",
          text: "Kundaklama vakalarında suçlular genellikle delilleri yok etmek için yüksek ısılı yanıcılar kullanırlar. Ancak modern kriminalistik yöntemler, küllerin ve karbonize olmuş katmanların altındaki kimyasal mikroskobik izleri (petrol türevlerini) tamamen yok edilemez kilar. Bu tespit adli yargılamanın seyrini doğrudan değiştirir.",
          quote: "Özetle; Kimyasal yangın ve yanıcı madde analizi, moleküler düzeydeki kanıtları deşifre ederek, adli makamlara, endüstriyel tesislere ve sigorta otoritelerine şüpheye yer bırakmayan bilimsel raporlar sunar."
        }
      ]
    },
    {
      id: 'hizlandirici-accelerant-kullanim-analizi',
      title: 'Hızlandırıcı (Accelerant) Kullanım Analizi',
      category: 'Kriminal İnceleme',
      description: 'Yangını başlatmak veya hızlandırmak amacıyla kullanılan parlayıcı ve yanıcı sıvıların (benzin, gaz yağı, tiner, alkol vb.) olay yerindeki kalıntılarını moleküler düzeyde tespit etme ve kundaklama delillerini raporlama sürecidir.',
      imageUrl: '/assets/ServicesImage/hizlandiricimadde.png',
      slug: 'hizlandirici-accelerant-kullanim-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Laboratuvar Odaklı (Ort. 2-4 Gün)' },
        { label: 'Raporlama', value: 'Adli ve Kriminal Standartlara Uygun (Kesin Kanıt)' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Kasıtlı Yangınların (Kundaklama) Maddi Delillerle Tespiti",
          text: "Hızlandırıcı (Accelerant) kullanım analizi; kundaklama şüphesi taşıyan yangınlarda, olayın kasıtlı bir eylem olup olmadığını ortaya koyan en radikal kriminalistik süreçtir. Yangın suçluları genellikle iz bırakmadıklarını düşünseler de, kullanılan sıvı hızlandırıcılar yüksek ısıda bile tamamen yok olmaz; beton gözeneklerine, taban tahtalarının altına, halı liflerine veya kül katmanlarının derinliklerine nüfuz eder. Uzman ekibimiz, bu gizli hidrokarbon parmak izlerini adli tıp standartlarında açığa çıkarır."
        },
        {
          heading: "Saha Taraması ve Gelişmiş Laboratuvar Metotları",
          text: "Olay yerinden numune alınmasından mahkemeye sunulacak kesin rapora kadar geçen operasyonel süreç şu teknik adımlardan oluşur:",
          items: [
            {
              title: "Saha Ön Taraması ve Doğru Numune Seçimi",
              desc: "Fotoiyonizasyon dedektörleri (PID) ve taşınabilir gaz tarama cihazları kullanılarak, sıvı hızlandırıcıların en yoğun olabileceği 'orijin' noktalarındaki gözenekli yüzeyler (ahşap, beton, tekstil kalıntıları) tespit edilir ve hava sızdırmaz özel adli numune torbalarına alınır."
            },
            {
              title: "Headspace ve SPME (Katı Faz Mikroözütleme) Teknikleri",
              desc: "Laboratuvarda numuneler açılmadan özel sistemlerle ısıtılarak, malzemeye emilmiş olan yanıcı sıvıların buharlaşması (uçucu organik bileşikler) sağlanır. Bu buharlar, SPME lifleri veya aktif karbon filtreler tarafından yakalanarak analiz aşamasına hazırlanır."
            },
            {
              title: "GC-MS ile Hidrokarbon Parmak İzi Eşleştirmesi",
              desc: "Elde edilen özütler Gaz Kromatografisi-Kütle Spektrometrisi cihazına enjekte edilir. Çıkan grafikler (kromatogramlar), ham petrol türevlerinin ve ticari çözücülerin kütüphane verileriyle eşleştirilerek hızlandırıcının markası ve türü (örn: kurşunsuz benzin, tiner) %100 kesinlikle belirlenir."
            }
          ]
        },
        {
          heading: "Neden Hızlandırıcı Analizi Yaptırılmalıdır?",
          text: "Sigorta şirketleri, kundaklama kanıtlanmadığı sürece hasar tazminatı ödemekle yükümlüdür. Aynı şekilde adli yargılamada bir şüphelinin mahkum edilebilmesi için yangının doğal yollarla değil, harici bir ajanla (hızlandırıcıyla) başlatıldığının bilimsel olarak ispatlanması gerekir. Bu analiz, hukuki sürecin kaderini belirler.",
          quote: "Özetle; Hızlandırıcı kullanım analizi, yangının kaotik külleri arasında saklanan kimyasal imzaları bularak, kundaklama suçlarını şüpheye yer bırakmayacak şekilde gün yüzüne çıkarır."
        }
      ]
    },

    {
      id: 'kusur-ve-sorumluluk-analizi',
      title: 'Kusur ve Sorumluluk Analizi',
      category: 'Kriminal Laboratuvar İncelemeleri',
      description: 'Meydana gelen hasar, kaza, çökme veya sistem arızalarında; tasarım, imalat, montaj ya da kullanım aşamalarındaki teknik hataları ve tarafların kusur oranlarını adli mühendislik yöntemleriyle belirleme sürecidir.',
      imageUrl: '/assets/ServicesImage/kusur.png',
      slug: 'kusur-ve-sorumluluk-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Vakanın boyutuna bağlı (Ort. 5-10 Gün)' },
        { label: 'Raporlama', value: 'Adli Mahkemeler ve Sigorta Tahkim Uygunluklu' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Adli Mühendislik ve Kusur Paylaşımı Tespiti",
          text: "Kusur ve sorumluluk analizi; bir yapıda, endüstriyel tesiste, iş makinesinde veya üretim hattında meydana gelen majör hasarların ardından gerçekleştirilen adli mühendislik (forensic engineering) çalışmasıdır. Uzman kadromuz, olay yerindeki fiziksel yıkımı ve sistem verilerini geriye dönük inceleyerek; olayın bir mücbir sebepten mi, malzeme yorulmasından mı, tasarım hatasından mı yoksa kullanıcı ihmalinden mi kaynaklandığını teknik ve hukuki sorumluluk sınırlarıyla çizer."
        },
        {
          heading: "Kök Neden ve Metalurjik/Mekanik İnceleme Süreci",
          text: "Sorumluluk zincirindeki kırılma noktasını bulmak amacıyla laboratuvar ve saha ekiplerimiz şu operasyonel adımları izlemektedir:",
          items: [
            {
              title: "Malzeme ve Metalurji Otopsisi (Failure Analysis)",
              desc: "Kırılan, çatlayan veya deforme olan metal, kompozit ya da betonarme parçalar laboratuvar ortamında elektron mikroskopları (SEM) ile incelenerek; hatanın üretim esnasındaki mikro döküm boşluklarından mı yoksa aşırı yüklemeden mi kaynaklandığı kesinleştirilir."
            },
            {
              title: "Tasarım ve Standartlara Uygunluk Kontrolü",
              desc: "Sistem veya yapının orijinal projeleri, CAD çizimleri ve statik hesaplamaları; ulusal ve uluslararası (ISO, EN, ASTM) standartlara göre yeniden simüle edilerek tasarım aşamasında bir mühendislik kusuru olup olmadığı denetlenir."
            },
            {
              title: "Bakım, Montaj ve Kullanıcı Protokolleri Analizi",
              desc: "Sistemin geçmişe dönük bakım günlükleri, SCADA/otomasyon log kayıtları ve montaj kılavuzları taranarak; operatör hataları, ihmal edilen periyodik bakımlar veya yetkisiz müdahaleler kronolojik olarak listelenir ve kusur payı çıkartılır."
            }
          ]
        },
        {
          heading: "Neden Kusur ve Sorumluluk Analizi?",
          text: "Milyonlarca liralık endüstriyel hasarlarda ya da can kayıplı iş kazalarında, taraflar doğal olarak sorumluluğu birbirine atma eğilimindedir. Haklıyı haksızdan ayırmak, sigorta rücu davalarında tazminat haklarını korumak veya ceza mahkemelerinde sanık/müşteki konumunu teknik delillerle savunmak ancak bu bağımsız adli raporla mümkündür.",
          quote: "Özetle; Kusur ve sorumluluk analizi, karmaşık kazaların ve yapısal kırılmaların arka planındaki teknik ihmalleri deşifre ederek, yargı mercilerine ve sigorta otoritelerine hatasız bir sorumluluk haritası sunar."
        }
      ]
    },
    {
      id: 'mevzuat-ve-yonetmelik-uygunluk-analizi',
      title: 'Mevzuat ve Yönetmelik Uygunluk Analizi',
      category: 'Kriminal Laboratuvar İncelemeleri',
      description: 'Meydana gelen olay, kaza veya hasarlar sonrasında; ilgili tesis, yapı ya da ürünlerin ulusal mevzuatlara, İSG yönetmeliklerine ve teknik şartnamelere uygunluğunu denetleyerek yasal sorumluluk sınırlarını belirleme sürecidir.',
      imageUrl: '/assets/ServicesImage/mevzuat.png',
      slug: 'mevzuat-ve-yonetmelik-uygunluk-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Dokümantasyon hacmine bağlı (Ort. 4-8 Gün)' },
        { label: 'Raporlama', value: 'Adli Makamlar, Resmi Kurumlar ve İSG Standartlarına Uygun' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Yasal Mevzuat ve Teknik Standartların Adli Denetimi",
          text: "Mevzuat ve yönetmelik uygunluk analizi; herhangi bir yangın, iş kazası veya yapısal hasarın ardından, işletmenin ya da sorumluların yasal yükümlülüklerini yerine getirip getirmediğini ortaya koyan hukuki-teknik bir incelemedir. Uzman kadromuz; yürürlükteki kanunları, iş sağlığı ve güvenliği (İSG) yönetmeliklerini, imar mevzuatlarını ve 'Binaların Yangından Korunması Hakkında Yönetmelik' gibi spesifik yasal kodları baz alarak, olay anındaki mevzuat ihlallerini ve gap (uygunsuzluk) analizlerini bilimsel olarak raporlar."
        },
        {
          heading: "Mevzuat Uygunluk Değerlendirmesi ve İnceleme Aşamaları",
          text: "Yasal sorumlulukların ve teknik ihlallerin tespiti amacıyla uzman ekiplerimiz tarafından yürütülen kronolojik süreç şu adımlardan oluşur:",
          items: [
            {
              title: "Yasal ve Teknik Dokümantasyon Otopsisi (Regulatory Audit)",
              desc: "İşletmeye veya yapıya ait ruhsatlar, periyodik muayene formları, İSG risk analizleri, acil durum eylem planları ve personel eğitim sertifikaları, olayın gerçekleştiği tarihteki güncel mevzuat yükümlülüklerine göre titizlikle taranır."
            },
            {
              title: "Saha ve Fiziki Şartların Kod Uygunluk Testi (Code Compliance)",
              desc: "Olay yerindeki fiziki şartlar; yangın kapılarının ölçülerinden kaçış yollarının genişliğine, elektrik panolarının topraklama raporlarından havalandırma kapasitelerine kadar ilgili tüm yönetmelik maddeleri ve uluslararası (TSE, EN, NFPA) standartlarla saha ölçümleri yapılarak karşılaştırılır."
            },
            {
              title: "Nedensellik Bağı ve İhlal Raporlaması (Causality Analysis)",
              desc: "Saptanan mevzuat veya yönetmelik ihlallerinin, meydana gelen kazaya ya da hasara doğrudan bir etkisi olup olmadığı (nedensellik bağı) adli tıp ve adli mühendislik ilkeleriyle analiz edilerek mahkemelerde delil niteliği taşıyacak resmi rapora dönüştürülür."
            }
          ]
        },
        {
          heading: "Neden Mevzuat Uygunluk Analizi?",
          text: "Bir kazanın veya hasarın meydana gelmiş olması tek başına cezai bir sorumluluk doğurmaz. Asıl belirleyici unsur; kazanın öngörülebilir ve önlenebilir olup olmadığı, yasal mevzuatın emrettiği somut tedbirlerin zamanında alınıp alınmadığıdır. Ceza mahkemelerinde asli/tali kusur durumunun netleşmesi ve sigorta tazminat süreçlerinin rücu hakkı kapsamında yürütülmesi ancak bu bağımsız teknik denetim raporuyla mümkündür.",
          quote: "Özetle; Mevzuat ve yönetmelik uygunluk analizi, karmaşık yasal maddeler ile teknik gerçekler arasında köprü kurarak, adli süreçlerde tarafların hukuki ve cezai sorumluluk sınırlarını şüpheye yer bırakmadan çizer."
        }
      ]
    },
    {
      id: 'delil-butunlugu-ve-kriminal-uyum-analizi',
      title: 'Delil Bütünlüğü ve Kriminal Uyum Analizi',
      category: 'Kriminal Laboratuvar İncelemeleri',
      description: 'Olay yerinden toplanan fiziksel, kimyasal veya dijital delillerin adli standartlara uygunluğunu, delil zinciri prosedürlerini ve tahrifata uğrayıp uğramadıklarını inceleyerek mahkemede hukuki geçerlilik kazanmasını sağlayan analiz sürecidir.',
      imageUrl: '/assets/ServicesImage/delilbutunlugu.png',
      slug: 'delil-butunlugu-ve-kriminal-uyum-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Delil hacmine bağlı (Ort. 2-5 Gün)' },
        { label: 'Raporlama', value: 'Yargıtay ve CMK Standartlarına Tam Uyumlu' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Adli Süreçlerde Delil Zinciri ve Kriminal Uyumun Önemi",
          text: "Delil bütünlüğü ve kriminal uyum analizi; bir davanın kaderini belirleyen maddi bulguların, olay yerinden mahkeme salonuna kadar geçen süreçte korunduğunu ispatlayan adli tıp ve kriminalistik metodolojisidir. Uzman kadromuz; delillerin toplanma biçimini, paketlenmesini, taşınmasını ve depolanmasını mercek altına alarak; manipülasyon, kontaminasyon (bulaşma) veya usulsüzlük bulunup bulunmadığını teknik ve yasal normlar çerçevesinde doğrular."
        },
        {
          heading: "Delil Güvencesi ve Laboratuvar Doğrulama Süreci",
          text: "Bulguların ceza ve hukuk mahkemelerinde 'kesin delil' niteliğini koruması amacıyla gerçekleştirilen denetim ve analiz adımları şunlardır:",
          items: [
            {
              title: "Delil Zinciri ve Prosedür Denetimi (Chain of Custody Audit)",
              desc: "Delilin ilk tespit edildiği andan itibaren el değiştiren tüm aktörlerin, zaman damgalarının ve transfer tutanaklarının kronolojik analizi yapılır. Süreçteki herhangi bir kayıt dışı zaman dilimi veya yetkisiz müdahale açığı raporlanır."
            },
            {
              title: "Fiziki Mühür ve Dijital Hash Doğrulaması",
              desc: "Fiziksel delillerin özel adli torba barkodları ve mühür bütünlükleri incelenir. Dijital delillerde ise (imajlar, loglar, video kayıtları) verinin ilk günkü haliyle aynı olduğunu kanıtlayan MD5 ve SHA-256 algoritma değerleri (hash) matematiksel olarak doğrulanır."
            },
            {
              title: "CMK ve Adli Geçerlilik Uyumluluk Testi",
              desc: "Toplanan delillerin Ceza Muhakemesi Kanunu (örn: CMK 134. Madde dijital veri el koyma usulleri) ve uluslararası ISO/IEC 27037 standartlarına uygun olarak elde edilip edilmediği denetlenerek, savunma veya iddia makamı için yasal uygunluk haritası çıkarılır."
            }
          ]
        },
        {
          heading: "Neden Delil Bütünlüğü Analizi Yapılmalıdır?",
          text: "Dünyanın en güçlü kanıtına (parmak izi, DNA, parlayıcı sıvı kalıntısı veya kamera kaydı) sahip olsanız bile, eğer o delilin olay yerinden laboratuvara gelişi adli standartlara uygun olarak belgelenmemişse, mahkemece 'hukuka aykırı delil' sayılarak tamamen reddedilebilir. Karşı tarafın delili karartma veya usulsüz toplama iddialarını çürütmek ancak bu profesyonel uyum analiziyle mümkündür.",
          quote: "Özetle; Delil bütünlüğü ve kriminal uyum analizi, maddi bulguların yasal zırhıdır. Gerçeği ortaya çıkaran delillerin adli süreçte birer 'hukuki kanıta' dönüşmesini sağlayarak hak kayıplarını mutlak olarak engeller."
        }
      ]
    },
    {
      id: 'adli-belge-inceleme-ve-sahtecilik-analizi',
      title: 'Adli Belge İnceleme ve Sahtecilik Analizi',
      category: 'Kriminal Laboratuvar İncelemeleri',
      description: 'Senet, çek, sözleşme, vasiyetname gibi resmi veya özel belgeler üzerindeki imza, yazı, mühür ve tahrifatların laboratuvar ortamında optik, fiziksel ve kimyasal yöntemlerle incelenerek sahtecilik unsurlarının tespit edildiği adli süreçtir.',
      imageUrl: '/assets/ServicesImage/adlibelge.png',
      slug: 'adli-belge-inceleme-ve-sahtecilik-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Belge sayısına bağlı (Ort. 2-4 Gün)' },
        { label: 'Raporlama', value: 'HMK ve CMK Standartlarına Tam Uyumlu Uzman Görüşü' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Yazı, İmza ve Belge İncelemelerinde Bilimsel Yaklaşım",
          text: "Adli belge inceleme; sahtecilik, dolandırıcılık veya hak sahipliği ihtilaflarında maddi gerçeğin ortaya çıkarılmasını sağlayan en kritik kriminalistik disiplinlerinden biridir. Uzman kadromuz; şüpheli belgeleri, Grafoloji (yazı bilimi) ve adli belge inceleme metodolojilerini kullanarak mikroskobik ve spektral (ışık analizleri) düzeyde mercek altına alır. Amaç, belgenin orijinal olup olmadığını veya üzerinde sonradan bir müdahale yapılıp yapılmadığını kesin verilerle ispatlamaktır."
        },
        {
          heading: "Laboratuvar İnceleme Teknikleri ve Analiz Aşamaları",
          text: "Belgelerin adli makamlar önünde kesin kanıt niteliği taşıyabilmesi amacıyla laboratuvarımızda gerçekleştirilen temel analiz ve denetim adımları şunlardır:",
          items: [
            {
              title: "Grafometrik İmza ve Yazı Aidiyeti Analizi",
              desc: "Şüpheli imza ve yazılar; kişinin bilinen samimi (mukayese) imza ve yazılarıyla baskı derecesi, tersim tarzı (başlangıç ve bitiş noktaları), hız, eğim, alışkanlıklar ve kaligrafik özellikler yönünden mikroskobik ortamda karşılaştırılır."
            },
            {
              title: "Tahrifat, Montaj ve Sürşarj Tespiti (VSC Analizi)",
              desc: "Belge üzerinde kazıma, silme, kimyasal elementlerle yok etme veya sonradan ekleme (sürşarj) yapılıp yapılmadığı farklı dalga boylarındaki ışık kaynakları (UV, IR) altında incelenir. Bu sayede belgenin altına sızdırılmış farklı mürekkepler veya montaj izleri net olarak ortaya çıkarılır."
            },
            {
              title: "Mühür, Kaşe ve Belge Yaşı (Mürekkep) İncelemesi",
              desc: "Resmi veya özel belgelerde kullanılan mühür/kaşe izlerinin orijinal kalıplarla uyumu, matbaa/yazıcı baskı teknolojileri ve imza-yazı-mühür arasındaki kronolojik kesişme sırası (hangisinin önce basıldığı) incelenerek kronolojik sahtecilikler tespit edilir."
            }
          ]
        },
        {
          heading: "Neden Profesyonel Adli Belge İncelemesi Yapılmalıdır?",
          text: "Ticari ve hukuki ilişkilerde en sık karşılaşılan hak kayıpları; açığa atılan imzanın kötüye kullanılması, senet üzerinde tahrifat (rakam ekleme) veya sahte imza iddialarından kaynaklanır. Mahkeme aşamasında resmi bilirkişi raporlarındaki hatalı değerlendirmelerin önüne geçmek ya da haklılığınızı Hukuk Muhakemeleri Kanunu (HMK 293) kapsamında bilimsel bir mütalaa ile desteklemek ancak bu derinlemesine laboratuvar analiziyle mümkündür.",
          quote: "Özetle; Yazı ve imza, bireyin fiziksel davranışlarının kağıda dökülmüş eşsiz izleridir. Adli belge inceleme analizi, bu izleri bilimsel yöntemlerle deşifre ederek sahtecilik zırhını deler ve adaletin doğru tecelli etmesini sağlar."
        }
      ]
    },
    {
      id: 'deprem-kondisyonu-ve-risk-analizi',
      title: 'Binanın Deprem Kondisyonu ve Risk Analizi',
      category: 'Deprem Afet Yönetimi',
      description: 'Mevcut binaların deprem yükleri altındaki davranışlarını, malzeme kalitesini ve yapısal eleman bütünlüğünü adli ve teknik mühendislik standartlarına uygun olarak inceleyen; yapının deprem risk profilini belirleyen analiz sürecidir.',
      imageUrl: '/assets/ServicesImage/deprem.jpeg',
      slug: 'deprem-kondisyonu-ve-risk-analizi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Yapı büyüklüğüne bağlı (Ort. 3-7 Gün)' },
        { label: 'Raporlama', value: 'Deprem Yönetmeliği ve Adli Standartlara Tam Uyumlu' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Deprem Güvenliğinde Yapısal Kondisyon Analizinin Önemi",
          text: "Bir yapının deprem karşısındaki direnci, yalnızca projedeki verilerle değil; zaman içinde uğradığı yıpranma, malzeme yaşlanması ve varsa usulsüz müdahalelerle doğrudan ilişkilidir. Uzman mühendis kadromuz; binanın taşıyıcı sistemini, zemin yapısını ve malzeme kalitesini modern tahribatlı/tahribatsız test yöntemleriyle inceleyerek; yürürlükteki Türkiye Bina Deprem Yönetmeliği (TBDY) ve yasal normlar çerçevesinde yapının gerçek güvenlik durumunu raporlar."
        },
        {
          heading: "Laboratuvar ve Saha Testleri ile Risk Doğrulama Süreci",
          text: "Yapıların olası bir depremde can ve mal güvenliğini koruyup koruyamayacağını tespit etmek amacıyla gerçekleştirilen saha içi denetim ve laboratuvar analiz adımları şunlardır:",
          items: [
            {
              title: "Karot Örneği Alımı ve Beton Dayanım Testleri",
              desc: "Yapının taşıyıcı kolon ve perdelerinden standartlara uygun hidrolik sistemlerle beton numuneleri (karot) alınır. Yapı laboratuvarımızda gerçekleştirilen basınç testleri ile betonun gerçek basınç dayanımı (MPa) ve kalitesi matematiksel olarak raporlanır."
            },
            {
              title: "Donatı Detay Analizi ve Röntgen Spektrumu",
              desc: "Taşıyıcı elemanlardaki çelik donatıların (demirlerin) miktarı, çapı, korozyon (paslanma) durumu ve etriye sıklaştırmaları yapı radarları (röntgen cihazları) ile tahribatsız olarak görüntülenir. Projeye uygunluk veya yapısal zafiyet haritası çıkarılır."
            },
            {
              title: "3D Yapısal Modelleme ve Deprem Simülasyonu",
              desc: "Sahadan elde edilen beton dayanımı, donatı haritası ve zemin etüt verileri gelişmiş mühendislik yazılımlarına aktarılır. Bina dijital ortamda üç boyutlu olarak modellenerek, olası bir deprem senaryosunda hangi noktaların kırılma veya çökme riski taşıdığı simüle edilir."
            }
          ]
        },
        {
          heading: "Neden Bina Deprem Kondisyon Analizi Yapılmalıdır?",
          text: "Gözlemsel olarak sağlam görünen bir bina; gizli korozyon, eksik donatı veya düşük beton kalitesi nedeniyle büyük bir risk barındırıyor olabilir. Alım-satım süreçlerinde hak kayıplarını engellemek, kentsel dönüşüm uyuşmazlıklarında adli makamlara bilimsel dayanak sunmak veya yaşanabilecek afetlerde can güvenliğini garanti altına almak ancak bu profesyonel mühendislik tespitiyle mümkündür.",
          quote: "Özetle; Deprem kondisyon analizi, yapıların yapısal Check-Up sürecidir. Olası riskleri afet gerçekleşmeden önce tespit ederek, binaların hukuki ve fiziki olarak güvenli kalmasını sağlar."
        }
      ]
    },
    {
      id: 'karot-alma-ve-zemin-etutu',
      title: 'Karot Alma ve Zemin Etütü',
      category: 'Deprem Afet Yönetimi',
      description: 'Binaların taşıyıcı sistemlerinden beton numunesi alınması (karot) ve yapının üzerine inşa edildiği toprağın taşıma kapasitesini, sismik davranışını ve risk faktörlerini belirleyen zemin mekaniği çalışmalarının bir arada yürütüldüğü teknik inceleme sürecidir.',
      imageUrl: '/assets/ServicesImage/karot.png',
      slug: 'karot-alma-ve-zemin-etutu',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Saha çalışması 1-2 Gün (Laboratuvar dahil Ort. 3-5 Gün)' },
        { label: 'Raporlama', value: 'TBDY, Çevre ve Şehircilik Bakanlığı ve Adli Normlara Uyumlu' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Beton ve Zemin Parametrelerinin Yapı Güvenliğindeki Rolü",
          text: "Karot alma ve zemin etütü, bir yapının hem mevcut mukavemetini hem de gelecekteki afetlere karşı duruşunu belirleyen en temel iki zemin ve yapı mühendisliği adımıdır. Sadece üstyapının (betonarme elemanlar) kalitesi değil, o yapının bastığı zeminin deprem dalgalarına vereceği tepki de hayati önem taşır. Uzman jeoloji, jeofizik ve inşaat mühendislerimiz; saha sondajları ve hassas karot kesim ekipmanları kullanarak yapının risk profilini temelden çatıya kadar mikro düzeyde analiz eder."
        },
        {
          heading: "Saha Operasyonları ve Laboratuvar Test Süreçleri",
          text: "Yapının ve zeminin fiziki durumunu net ve değiştirilemez verilerle ortaya koymak amacıyla laboratuvar ve saha ortamında uygulanan temel operasyonlar şunlardır:",
          items: [
            {
              title: "Profesyonel Karot Kesimi ve Yapısal Güvenlik",
              desc: "Binanın taşıyıcı elemanlarına zarar vermeyecek doğru noktalardan, özel elmas uçlu karot makineleriyle silindirik beton numuneleri alınır. Alım yapılan boşluklar, yapının taşıyıcı bütünlüğünü korumak amacıyla yüksek mukavemetli yapısal tamir harçlarıyla (grout) hemen doldurulur."
            },
            {
              title: "Saha Sondajı ve Zemin Mekaniği Laboratuvar Analizleri",
              desc: "Arazide belirli derinliklere sismik sondaj kuyuları açılarak zemin profili çıkarılır ve numuneler toplanır. Akredite laboratuvarımızda gerçekleştirilen elek analizi, Atterberg limitleri ve üç eksenli basınç testleri ile zeminin taşıma kapasitesi, oturma riski ve sıvılaşma potansiyeli matematiksel olarak hesaplanır."
            },
            {
              title: "Sismik Jeofizik Ölçümler (MASW / ReS)",
              desc: "Yere uygulanan yapay sarsıntılar ve jeofizik cihazlar yardımıyla sismik P ve S dalgalarının hızı ($V_s30$) ölçülür. Bu ölçümler, deprem esnasında zeminin binaya uygulayacağı yükü büyütebilecek gevşek katmanların yerini tam olarak tayin etmemizi sağlar."
            }
          ]
        },
        {
          heading: "Neden Karot ve Zemin Etütü Hizmeti Alınmalıdır?",
          text: "Bir yapının ne kadar beton kalitesine sahip olduğunu veya deprem anında altındaki toprağın bir sıvı gibi davranıp davranmayacağını (zemin sıvılaşması) gözle inceleyerek anlamak imkansızdır. Kentsel dönüşüm başvurularında, binaların hasar tespit süreçlerinde veya mülk alım-satım uyuşmazlıklarında yasal olarak kabul gören, Çevre ve Şehircilik Bakanlığı ile adli makamlarca zorunlu tutulan kesin teknik verileri elde etmenin tek yolu bu iki çalışmanın entegre yürütülmesidir.",
          quote: "Özetle; Karot ve zemin etütü, yapının kemik yapısını ve bastığı toprağın karakterini ortaya çıkaran bilimsel bir check-up sürecidir. Güvenli bir gelecek, doğru mühendislik verileriyle inşa edilen sağlam zeminlerde yükselir."
        }
      ]
    },
    {
      id: 'deprem-risk-analizi-ve-raporlamasi',
      title: 'Deprem Risk Analizi ve Raporlaması',
      category: 'Deprem Afet Yönetimi',
      description: 'Yapının mimari-statik özellikleri, güncel zemin parametreleri ve bölgesel sismik verilerin bir arada simüle edilerek; olası bir deprem senaryosunda binanın görebileceği hasar derecesini ve yasal risk durumunu belirleyen bütüncül mühendislik analizidir.',
      imageUrl: '/assets/ServicesImage/deprem2.jpg',
      slug: 'deprem-risk-analizi-ve-raporlamasi',
      sidebarInfo: [
        { label: 'Hizmet Süresi', value: 'Bina ölçeğine bağlı (Ort. 4-6 Gün)' },
        { label: 'Raporlama', value: '6306 Sayılı Kentsel Dönüşüm Kanunu ve TBDY Uyumlu' },
        { label: 'Kapsam', value: 'Tüm Türkiye' }
      ],
      sections: [
        {
          heading: "Bütüncül Deprem Risk Analizi ve Güvenlik Matrisi",
          text: "Deprem risk analizi; sadece betonun kalitesini ölçmekle kalmayan, binanın mimari düzensizliklerini (kısa kolon, yumuşak kat, kütle eksantrisitesi vb.), bulunduğu bölgenin canlı fay hatlarına mesafesini ve zemin-yapı ortak davranışını bütüncül bir matematiksel modelde birleştiren ileri düzey bir mühendislik çalışmasıdır. Uzman ekibimiz, mevcut yapınızın sismik sarsıntılar karşısındaki kırılganlık eğrilerini çıkararak, binanın can güvenliğini tehdit edip etmediğini yasal ve teknik normlar ışığında kesinleştirir."
        },
        {
          heading: "Sismik Değerlendirme ve Risk Tespit Metodolojisi",
          text: "Mevcut yapının sismik performansını doğrulamak ve yasal mevzuatlara uygun raporlama hazırlamak adına uyguladığımız analitik adımlar şunlardır:",
          items: [
            {
              title: "Bölgesel Sismisite ve En Büyük Yer İvmesi (PGA) Analizi",
              desc: "Yapının coğrafi koordinatları Türkiye Deprem Tehlike Haritası sistemine işlenir. Bölgedeki aktif fay hatlarının üretebileceği maksimum deprem büyüklükleri ve yapı zeminine ulaşacak En Büyük Yer İvmesi (PGA) değerleri hesaplanarak analiz girdisi oluşturulur."
            },
            {
              title: "6306 Sayılı Kanun Kapsamında Riskli Yapı Tespiti (RYTE)",
              desc: "Kentsel dönüşüm teşvikleri, yasal muafiyetler veya idari/adli süreçler için Çevre, Şehircilik ve İklim Değişikliği Bakanlığı mevzuatına uygun olarak 'Riskli Yapı Tespit Raporu' hazırlanır. Bu süreç binanın resmi olarak hukuki güvence altına alınmasını veya yenilenmesini sağlar."
            },
            {
              title: "Doğrusal Olmayan (Non-Linear) Yapısal Performans Analizi",
              desc: "Binanın bilgisayar ortamındaki 3D modeline yapay deprem yükleri etki ettirilerek 'İtme (Pushover) Analizi' gerçekleştirilir. Kolon ve kirişlerin süneklik kapasiteleri, katlar arası yer değiştirmeler hesaplanarak yapının Kesintisiz Kullanım (KK), Can Güvenliği (CG) veya Göçmenin Önlenmesi (GÖ) performans seviyelerinden hangisinde olduğu net olarak tayin edilir."
            }
          ]
        },
        {
          heading: "Neden Kapsamlı Deprem Risk Analizi Yaptırılmalıdır?",
          text: "Deprem risk analizi yaptırmak; sadece bir afet önlemi değil, aynı zamanda mülk sahipleri, şirketler ve hukuki taraflar için bir sorumluluk ve varlık koruma kalkanıdır. Kat malikleri arasındaki kentsel dönüşüm ihtilaflarında, kurumsal şirketlerin iş güvenliği (İSG) denetimlerinde veya ticari gayrimenkul yatırımlarının risk fizibilitesinde yasal mevzuatlara (TBDY) tam uyumlu, mahkemelerde ve resmi kurumlarda geçerli bir risk raporuna sahip olmak, tüm hak kayıplarını ve idari yaptırımları mutlak olarak engeller.",
          quote: "Özetle; Deprem risk analizi, yapının gelecekteki sismik sınava karşı vereceği yanıtın bugünden yazılan simülasyonudur. Bilimsel verilerle belgelenmiş bir risk raporu, belirsizlikleri ortadan kaldırarak canı ve yatırımları güvence altına alır."
        }
      ]
    }
  ],

  MY_CASES: {
    MY_CASES_LIST: [
      {
        id: 'kucukcekmece-yangini-analizi',
        title: 'Küçükçekmece Tekstil Fabrikası Yangın Analizi',
        category: 'Yangın Kriminalistik',
        imageUrl: '/assets/CaseImages/kucukcekmece1.png',
        description: 'Florasan patlamasıyla başlayıp tüplerin infilak etmesiyle büyüyen tekstil fabrikası yangınında; mühre rağmen önlem almayan kiracı Makroser ve mülk sahibi Akit Medya Grubu kısmen kusurlu bulunmuştur.',
        date: '01.05.2023'
      },
      {
        id: 'dilovasi-kozmetik-fabrikasi-patlama-analizi',
        title: 'Dilovası Kozmetik Fabrikası Patlaması ve Yangın İncelemesi',
        category: 'Yangın Kriminalistik',
        imageUrl: '/assets/CaseImages/dilovasikozmetik2.png',
        description: 'Kozmetik fabrikasındaki alkol aktarımında statik elektrik veya kontak kaynaklı patlamanın; ex-proof altyapı, havalandırma ve otomatik söndürme eksiklikleri yönünden teknik mekanizma analizidir.',
        date: '28.11.2025'
      },
      {
        id: 'kozmetik-tesisi-kimyasal-patlama-raporu',
        title: 'Kozmetik Tesisi Kimyasal Patlama ve Yangın Analizi',
        category: 'Yangın Kriminalistik',
        imageUrl: '/assets/CaseImages/kozmetikyangini3.png',
        description: 'Etil alkol aktarımı sırasında arıza yapan rezistans probunun parlayıcı buharı ateşlemesiyle oluşan deflagrasyon patlaması ve teknik ihmallerin analizidir.',
        date: '08.11.2025'
      },
      {
        id: 'ikitelli-osb-kimyasal-yangin-analizi',
        title: 'İkitelli OSB Endüstriyel Kimyasal Yangın Analizi',
        category: 'Yangın Kriminalistik',
        imageUrl: '/assets/CaseImages/ikitelliobsyangin4.png',
        description: 'Kimyasal aktarım motorundaki elektriksel ısınmanın parlayıcı alkol buharını ateşlemesi, IBC tank patlamaları ve hatalı suyla müdahale sonucu 71 iş yerine yayılan yangının kriminal analizidir.',
        date: '31.08.2021'
      },
      {
        id: 'ikitelli-osb-haksiz-fiil-tazminat-analizi',
        title: 'İkitelli OSB Kimyasal Yangını Haksız Fiil Tazminat Analizi',
        category: 'Yangın Kriminalistik',
        imageUrl: '/assets/CaseImages/tazminatraporu5.png',
        description: 'Kimyasal fabrikada başlayan yangının sirayet ettiği komşu işletmelerde yol açtığı maddi hasarın, Asliye Hukuk Mahkemesi haksız fiil tazminat davası kapsamında teknik kusur ve sorumluluk analizidir.',
        date: '13.10.2023'
      },
      {
        id: 'riva-konaklari-villa-yangini-kusur-analizi',
        title: 'Riva Konakları Villa Yangını Gizli Ayıp ve Kusur Analizi',
        category: 'Yangın Kriminalistik',
        imageUrl: '/assets/CaseImages/İlgiliMakamasunulmakuzereuzmangorusumutala6.png',
        images: [
          '/assets/CaseImages/İlgiliMakamasunulmakuzereuzmangorusumutala6.png',
          '/assets/CaseImages/rivafoto6-1.png',
          '/assets/CaseImages/rivafoto6-2.png',
          '/assets/CaseImages/rivafoto6-3.png'
        ],
        description: 'Beykoz Riva Konakları\'nda triplex villada çıkan yangının, alçıpan arkasındaki gizli elektrik tesisatından kaynaklandığının tespiti; yapısal projelendirme hataları, kaçak akım rölesi eksikliği ve mevzuat çerçevesinde kiracının kusursuzluğunun teknik uzman mütalaası ile ispatıdır.',
        date: '08.03.2026'
      },
      {
        id: 'louversey-kisrak-ve-tay-degerleme-mütalaasi',
        title: 'Louversey Kısrak ve Dişi Tayı Soy Kütüğü ve Değerleme Mütalaası',
        category: 'Veteriner Bilirkişilik & Değerleme',
        imageUrl: '/assets/CaseImages/karpuz-danismanlik-mutala7.png',
        description: 'Çorlu Olimpos At Çiftliği\'nde bulunan safkan İngiliz kısrak Louversey ile Angel Blue soyundan gelen dişi tayının pedigri gücü, üreme takvimi ve klinik muayene (taydaki umbilikal fıtık tespiti) bulgularının değerlendirilerek serbest piyasa rayiç değerleri ve zorunlu tasfiye/açık artırma bedellerinin tespiti raporudur.',
        date: '13.02.2026'
      },
      {
        id: 'eksen-mimarlık-minimal-proje-konkordato-stok-analizi',
        title: 'Eksen Mimarlık ve Minimal Proje Konkordato Stok Kıymet Takdiri',
        category: 'Kimya & Yapı Malzemeleri Değerleme',
        imageUrl: '/assets/CaseImages/konkordato2026-277ESSSrapor8.png',
        description: 'İstanbul Anadolu 3. Asliye Ticaret Mahkemesi konkordato dosyası kapsamında; Jotun ve Ardex başta olmak üzere boya, yapı kimyasalları ve yalıtım stoklarının yerinde incelenerek fiziki kondisyon tespiti, döviz bazlı ithal girdi maliyetleri ile yaz sezonu mevsimsel talep artışına bağlı %30 oranındaki piyasa değer artışının ve %80 oranındaki likidasyon değerinin hesaplanması raporudur.',
        date: '17.04.2026'
      },
      {
        id: 'aktan-plastik-makina-konkordato-stok-analizi',
        title: 'Aktan Plastik Makina Konkordato Stok Kıymet Takdiri ve Analizi',
        category: 'Kimya & Petrokimya Değerleme',
        imageUrl: '/assets/CaseImages/konkordatoRAPOR9.png',

        description: 'İstanbul Anadolu 3. Asliye Ticaret Mahkemesi dosyası kapsamında; Zeytinburnu tesislerinde tek kullanımlık plastik tabak üreten firmaya ait PP/PS orijinal ham maddeler, ambalaj malzemeleri, yarı mamul ve mamul stoklarının yerinde incelenerek küresel petrokimya piyasası ve maliyet artışları doğrultusunda 64.7M TL rayiç değer ile %20 iskontolu 51.8M TL likidasyon değerinin tespiti raporudur.',
        date: '13.04.2026'
      },
      {
        id: 'avrupa-konutlari-4-mekanik-tesisat-korozyon-mutaalasi',
        title: 'Avrupa Konutları 4 Sitesi Mekanik Tesisat Korozyon ve Revizyon Teknik Mütalaası',
        category: 'Mekanik Tesisat & Korozyon Analizi',
        imageUrl: '/assets/CaseImages/mütalaaraporu10.png',

        description: 'Avrupa Konutları 4 Sitesi ortak kullanım sıcak/soğuk su hatlarında kullanılan galvanizli borulardaki korozyon, tortu ve mukavemet kayıplarının incelendiği teknik mütalaadır. Çinko kaplamanın özelliğini yitirmesiyle başlayan elektrokimyasal paslanmanın, 7 bar hidrofor işletme basıncı altında ani delinme ve su baskını riski oluşturduğu; lokal tamirlerin yetersiz kalacağı ve TS EN 806 / KMK 634 standartları uyarınca sistemin komple polimer esaslı (PP-R/PPRC) borularla revizyonunun teknik bir zorunluluk olduğu tespit edilmiştir.',
        date: '12.05.2026'
      },
      {
  id: 'msc-grup-savunma-sanayi-boya-teknik-gorusu',
  title: 'MSC Grup Savunma Sanayi Kimyasal Üretim ve Kaplama Sistemleri Teknik Uzman Görüşü',
  category: 'Kimya & Savunma Sanayi Değerleme',
  imageUrl: '/assets/CaseImages/savunmasanayiiboyasistemineiliskntalepmutalaa11.png',

  description: 'MSC Grup Teknoloji ve Savunma Sanayi Tic. A.Ş.\'nin askeri hava, kara ve deniz platformlarına yönelik geliştirdiği ileri teknoloji mühimmat, kompozit, yangın geciktirici ve özel polyester macun sistemlerinin kimyasal formülasyon ve Ar-Ge süreçlerinin incelendiği teknik rapordur. TM631 aktif NCAGE/NATO üretici kodu ve AS/EN 9100 havacılık kalitesine sahip, günlük 2.700 kg endüstriyel kapasiteli tesisin; özel polimer formülasyonları, patentli reçete ve kurumsal Ar-Ge birikimiyle 40M - 60M TL bandında operasyonel ve teknik yatırım değeri taşıdığı tespit edilmiştir.',
  date: '20.05.2026'
},
{
  id: 'avrupa-konutlari-4-mekanik-tesisat-gorsel-eki',
  title: 'Avrupa Konutları 4 Sitesi Mekanik Tesisat Analizi Görsel Dokümantasyon Eki (EK-1)',
  category: 'Mekanik Tesisat & Korozyon Analizi',
  imageUrl: '/assets/CaseImages/YERİNDEİNCELEMEİLEELDEEDİLENGORSELLER12.png',
  images: [
    '/assets/CaseImages/YERİNDEİNCELEMEİLEELDEEDİLENGORSELLER12.png',     
    '/assets/CaseImages/suborusu12-1.png',    
    '/assets/CaseImages/suborusu12-2.png',    
    '/assets/CaseImages/suborusu12-3.png',   
    '/assets/CaseImages/suborusu12-4.png',   
  ],
  description: 'Avrupa Konutları 4 Sitesi ortak kullanım sıcak ve soğuk su hatlarındaki galvanizli çelik boruların mevcut fiziksel durumunu gösteren 6 sayfalık teknik görsel albümdür (EK-1). Saha fotoğraflarında; boru dış yüzeylerinde aktif pas kusmaları, iç yüzeylerde debi kaybına yol açan kireç ve tortu tabakaları, zayıflamış bağlantı noktaları ve geçmişte yapılan lokal kelepçe müdahaleleri yer almaktadır. Bu görseller, sistemin komple revizyon (PP-R/PPRC dönüşümü) gerekliliğine dair hazırlanan teknik mütalaanın ana fiziksel kanıtlarını oluşturmaktadır.',
  date: '12.05.2026'
}


    ] as CaseItem[],
  },
};

