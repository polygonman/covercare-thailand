// Hand-written guide text for each province page (/hospitals/[province]).
// Written Dec 2026. Hospital names used here were checked against
// Allianz Ayudhya's life-insurance hospital search on 21 Dec 2026.
// Keep claims general: no bed counts, prices or accreditation claims that
// were not checked. Always tell readers to confirm cashless cover before admission.

export interface ProvinceFaq {
  q: string
  a: string
}

export interface ProvinceGuide {
  /**
   * Optional search wording for provinces with enough Google data to target real queries.
   * Without it the page uses the shared title, heading and first paragraph.
   * {total}, {ipdDirect} and {date} are filled from hospitals-data.ts so the numbers stay in step.
   */
  search?: {
    /** Full <title>, shown without the "| CoverCare Thailand" suffix. Keep to about 60 characters. */
    title: string
    /** Meta description. Keep to about 155 characters once filled. */
    description: string
    heading: string
    lead: string
  }
  /** One line for the meta description and hero (max ~150 chars). */
  meta: string
  /** Who lives here and what the healthcare picture looks like. */
  intro: string
  /** What can be treated locally and where people go for complex care. */
  care: string
  /** Practical notes for foreigners living in or visiting the province. */
  tips: string[]
  /** Province-specific questions, added to the generated FAQ. */
  faqs?: ProvinceFaq[]
}

export const provinceGuides: Record<string, ProvinceGuide> = {
  Bangkok: {
    // Search Console, 22-27 Dec 2026: "private hospital bangkok", "bangkok hospital health insurance",
    // "allianz hospital list". Some listed hospitals are government-run, so never call all of them private.
    search: {
      title: "Private Hospitals in Bangkok: Allianz Ayudhya Insurance List",
      description:
        "Which private hospitals in Bangkok bill Allianz Ayudhya health insurance directly, and where do you pay first? {total} hospitals, checked {date}.",
      heading: "Private hospitals in Bangkok for Allianz Ayudhya health insurance",
      lead:
        "{total} hospitals in Bangkok are in the Allianz Ayudhya network. Most are private, from Bumrungrad, Bangkok Hospital and Samitivej to mid-range names such as Saint Louis and Bangkok Christian. With an individual health policy, {ipdDirect} can bill inpatient stays directly. The list below shows which ones, where conditions apply, and where you pay first and claim back.",
    },
    meta: "Bangkok has Thailand's deepest choice of private hospitals for expats. Compare in-network hospitals by area, specialty and English support.",
    intro:
      "Bangkok is where most expats in Thailand live and where the country's largest private hospitals are concentrated. Sukhumvit, Silom/Sathorn, Ari and the riverside condos all have a well-known international hospital within a short taxi ride, so the real question is less 'is there a hospital nearby' and more 'which hospital fits my budget and the care I need'.",
    care:
      "Almost any treatment is available in Bangkok, including complex surgery, cancer care and cardiac procedures, and the big university hospitals on the network list, such as Siriraj, Ramathibodi and King Chulalongkorn Memorial, take referrals from across the country. Prices vary a lot between hospitals: international flagships such as Bumrungrad, Samitivej Sukhumvit and Bangkok Hospital Medical Center cost noticeably more than mid-range hospitals such as Bangkok Christian, Saint Louis or Camillian for the same procedure, which matters if your plan has a room-and-board or yearly limit.",
    tips: [
      "Traffic, not distance, decides how fast you reach a hospital. Pick a main hospital near home or work and save its emergency number in your phone.",
      "For tropical infections, fevers after travel or parasites, the Hospital for Tropical Diseases on Ratchawithi Road is a specialist option that is also in the network.",
      "If you have a per-day room limit, ask for the room price list before you are admitted. A room at a flagship hospital can use up a lower limit quickly.",
    ],
    faqs: [
      {
        q: "Which Bangkok hospital is best for expats?",
        a: "It depends on where you live, your budget and the care you need. Bumrungrad, Samitivej Sukhumvit and BNH are popular for their international patient services, while Bangkok Christian, Saint Louis and Phyathai hospitals are often chosen for good care at lower cost. We can suggest a shortlist that fits your plan's limits.",
      },
    ],
  },

  "Samut Prakan": {
    meta: "Hospitals in Samut Prakan near Suvarnabhumi Airport, Bang Na and Phra Pradaeng that are in the Allianz Ayudhya network.",
    intro:
      "Samut Prakan sits on Bangkok's south-eastern edge and covers Bang Na, Bang Phli, Suvarnabhumi Airport and the industrial estates along Bang Na–Trat Road. Many foreigners here work in manufacturing or logistics, or live in the housing estates east of Bangkok for the lower rents and easy airport access.",
    care:
      "The province has many mid-sized private hospitals, including several Chularat and Paolo hospitals, Princ Hospital Suvarnabhumi and Synphaet Theparak. They handle emergencies, routine surgery, maternity and outpatient care well. For highly specialised treatment, patients usually move to a large Bangkok hospital, which is close by road.",
    tips: [
      "If you live near the airport or the Bang Na–Trat industrial estates, Chularat 9 Airport and Chularat 3 International are the closest network options.",
      "Factory and commuting injuries are common here. Keep your insurance card and passport copy with you so the hospital can check cover quickly.",
    ],
  },

  "Pathum Thani": {
    meta: "Network hospitals in Pathum Thani, Rangsit and Lam Luk Ka, including Thammasat University Hospital, for families and staff north of Bangkok.",
    intro:
      "Pathum Thani is Bangkok's northern neighbour, home to Rangsit, Lam Luk Ka, Thammasat University's Rangsit campus and a string of universities, science parks and industrial estates. Foreign residents are often lecturers, researchers, engineers and families living in the quieter housing estates north of Don Mueang.",
    care:
      "Thammasat University Hospital and the Thammasat Advanced Medical Center are the main teaching hospitals here, and private options include Synphaet Lamlukka, CGH Lamlukka, Paolo Rangsit, Bangpakok-Rangsit 2, Phatara-Thonburi and Kasemrad Pathum Thani. Most everyday and inpatient care can be handled in the province, with central Bangkok within reach for complex cases.",
    tips: [
      "Rangsit is busy around the main roads at rush hour. A hospital on your side of Phahonyothin Road can save a lot of time in an emergency.",
      "University hospitals can be very busy. Private hospitals usually mean shorter waits for outpatient visits.",
    ],
  },

  "Chiang Mai": {
    meta: "Chiang Mai's in-network hospitals for expats, retirees and digital nomads, plus what to know about haze season and getting care in Nimman and the Old City.",
    intro:
      "Chiang Mai is Thailand's main hub for retirees and digital nomads outside Bangkok, with foreigners spread across Nimmanhaemin, the Old City, Santitham, Hang Dong and San Kamphaeng. It also serves as the medical centre for much of northern Thailand, so local hospitals are used to patients who speak English and to transfers from smaller provinces.",
    care:
      "Bangkok Hospital Chiang Mai, Chiang Mai Ram, Rajavej Chiang Mai and McCormick are the private hospitals expats use most. Chiang Mai University runs Maharaj Nakorn Chiang Mai, the north's main teaching hospital, and Sriphat Medical Center, its private-style service. Most complex care, including cardiac and cancer treatment, is available in the city, so a transfer to Bangkok is needed less often than in other provinces.",
    tips: [
      "The haze season, roughly February to April, brings heavy smoke. People with asthma or heart and lung conditions often need extra doctor visits, so check your outpatient cover before it starts.",
      "Many retirees here hold plans bought years ago. Check that your plan's age limits and renewal terms still suit you before you need a hospital.",
      "Motorbike accidents are a common reason for admission. Check whether your plan covers accidents when you ride without a Thai licence.",
    ],
    faqs: [
      {
        q: "Do I need to go to Bangkok for serious treatment if I live in Chiang Mai?",
        a: "Usually not. Chiang Mai has private and university hospitals that cover most specialties. A transfer to Bangkok is mainly for rare or very specialised procedures, and your doctor will advise if it is needed.",
      },
    ],
  },

  Chonburi: {
    meta: "Hospitals in Pattaya, Si Racha and Chonburi city in the Allianz Ayudhya network, for retirees, families and Eastern Seaboard staff.",
    intro:
      "Chonburi has two quite different expat communities: retirees and long-stay visitors in Pattaya and Jomtien, and families and engineers working on the Eastern Seaboard around Si Racha, Laem Chabang and Amata City. Si Racha in particular has a large Japanese community.",
    care:
      "In Pattaya, Bangkok Hospital Pattaya, Pattaya Memorial and Jomtien Hospital are the network options. Around Si Racha, Samitivej Sriracha, Phyathai Sriracha and Queen Savang Vadhana Memorial serve the Japanese and industrial community, and Chonburi city has Samitivej Chonburi, Aikchol, Chonburi Hospital and Burapha University Hospital. Vibharam Amatanakorn and Vibharam Laem Chabang serve the industrial estates. Most treatment can be done in the province, and Bangkok is close by motorway for anything more complex.",
    tips: [
      "If you live in Pattaya and work in Si Racha or Amata, choose a main hospital near where you spend most of your day.",
      "Retirees in Pattaya often meet age limits when buying a new plan. It is worth reviewing your options well before your next birthday.",
      "Road accidents on Sukhumvit Road and motorbike injuries are common reasons for emergency visits here.",
    ],
    faqs: [
      {
        q: "Is there a Japanese-speaking hospital in Chonburi?",
        a: "Samitivej Sriracha is well known in the Si Racha Japanese community. Ask the hospital directly about Japanese-speaking staff for your appointment, as availability can change.",
      },
    ],
  },

  "Surat Thani": {
    meta: "Network hospitals on Koh Samui and in Surat Thani town, and how island residents get to larger hospitals when they need to.",
    intro:
      "Surat Thani province includes the islands of Koh Samui, Koh Phangan and Koh Tao as well as the mainland town of Surat Thani. Most foreigners here live on the islands, where many work in tourism, diving or wellness, or have retired.",
    care:
      "On Koh Samui, Bangkok Hospital Samui, Thai International Hospital, Ban Don International, Wattanapat Samui and the government Koh Samui Hospital handle emergencies and most everyday and inpatient care. Koh Phangan has Thai International Hospital Phangan and Koh Phangan Hospital. On the mainland, Bangkok Hospital Surat, Surat Thani Hospital, Thaksin and Sri Vichai Surat Thani serve the town. For major surgery or intensive care, patients from the islands are sometimes moved to the mainland or to Bangkok.",
    tips: [
      "If you live on Koh Tao, a serious case usually means a boat transfer first. Check whether your plan covers emergency transport and evacuation.",
      "Diving and motorbike accidents are common on the islands. Check whether your plan excludes any activities you do regularly.",
    ],
    faqs: [
      {
        q: "Can I get hospital care on Koh Samui without going to the mainland?",
        a: "Yes, for most needs. Koh Samui has several private hospitals with emergency departments. Very complex cases may be transferred to Surat Thani town or Bangkok.",
      },
    ],
  },

  Phuket: {
    meta: "Phuket's in-network hospitals in Phuket Town, Patong and the west coast, for long-stay expats, families and visitors.",
    intro:
      "Phuket has one of the largest foreign populations in Thailand, from families around Phuket Town, Chalong and Rawai to long-stay visitors on the west coast beaches. It is also the main medical centre for the Andaman coast, with patients coming from Phang Nga and Krabi.",
    care:
      "Bangkok Hospital Phuket and Bangkok Hospital Siriroj, both in the Phuket Town area, are the private hospitals most expats use, with Dibuk Hospital and Mission Hospital Phuket as further private options. Vachira Phuket is the main government hospital, Patong Hospital serves the beach area, and the Phuket Provincial Administrative Organization Hospital is another public option. Most specialties are available on the island.",
    tips: [
      "From the west coast beaches to Phuket Town can take a while in high-season traffic. Know your nearest emergency department before you need it.",
      "Motorbike accidents are one of the most common reasons foreigners are admitted. Many plans limit cover if you ride without a valid licence or helmet.",
    ],
  },

  "Samut Sakhon": {
    meta: "Hospitals in Mahachai, Krathum Baen and Om Noi in Samut Sakhon that are in the Allianz Ayudhya network.",
    intro:
      "Samut Sakhon, often called Mahachai after its main town, lies just south-west of Bangkok and is an important centre for seafood processing and manufacturing. Foreign residents are mostly factory managers, engineers and workers living near Mahachai, Krathum Baen and Om Noi.",
    care:
      "The province has a strong private hospital network for its size, including Mahachai 1, 2 and 3, Ekachai, Vichaivej International Samutsakhon and Om Noi, Vibharam Samut Sakhon and Banphaeo, plus the government Samut Sakhon Hospital. Everyday care, maternity and most surgery can be done locally, and western Bangkok hospitals are close for anything more specialised.",
    tips: [
      "If you work in an industrial area, find out which hospital your employer's group plan uses, as it may differ from the one on your personal plan.",
    ],
  },

  "Ubon Ratchathani": {
    meta: "Network hospitals in Ubon Ratchathani city and Warin Chamrap for expats and families in Thailand's far east.",
    intro:
      "Ubon Ratchathani is a large province in the far east of Isan, bordering Laos and Cambodia. Foreign residents are mostly retirees and people married to Thai partners, living in and around Ubon city and Warin Chamrap.",
    care:
      "Ubon city has a solid choice for a provincial capital: Sunpasitthiprasong, the large regional government hospital, plus private options such as PRINC Hospital Ubon Ratchathani, Kasemrad International Ubon Ratchathani and Ubon Rak Thonburi, and Cheewamitra, which focuses on cancer care. Warin International serves Warin Chamrap. Many specialties are available locally, and Bangkok is about an hour away by air for the rest.",
    tips: [
      "Outside Ubon city, district hospitals have limited English support. If you live in the countryside, plan your route to a city hospital in advance.",
    ],
  },

  "Chiang Rai": {
    meta: "Chiang Rai's network hospitals, including Overbrook and Bangkok Hospital Chiang Rai, for retirees and families in Thailand's far north.",
    intro:
      "Chiang Rai is a quieter alternative to Chiang Mai, popular with retirees and families who like the slower pace, cooler hills and lower costs. Most foreigners live in or near Chiang Rai city, with smaller groups around Mae Sai, Chiang Saen and the hill areas.",
    care:
      "Bangkok Hospital Chiang Rai and Overbrook Hospital are the private hospitals most foreigners use, with Kasemrad Sriburin and the Mae Fah Luang University Medical Center as further options. Everyday and much inpatient care is available locally. For more specialised treatment, patients usually go to Chiang Mai, about three hours away by road, or fly to Bangkok.",
    tips: [
      "Haze from February to April can be as bad as in Chiang Mai. Plan ahead if you have breathing problems.",
      "If you live near the Myanmar or Laos border, the drive to Chiang Rai city can be long. Know which hospital you would go to first.",
    ],
  },

  "Khon Kaen": {
    meta: "Network hospitals in Khon Kaen, the medical hub of north-eastern Thailand, and what to know about using the university hospital.",
    intro:
      "Khon Kaen is the main business and university city of Isan and the medical centre for much of north-eastern Thailand. Foreign residents include university staff, retirees and people married to Thai partners, mostly living in and around the city.",
    care:
      "Bangkok Hospital Khon Kaen and Ratchaphruek Hospital are the main private options, and Khon Kaen Hospital is the large provincial government hospital. Srinagarind Hospital, Khon Kaen University's medical faculty hospital, is one of the most important referral hospitals in the region. In the Allianz Ayudhya list it is shown for its special private wards only, so ask before you are admitted. Most specialist care is available in the city.",
    tips: [
      "Patients from smaller Isan provinces are often referred to Khon Kaen, so it is a good fallback if you live elsewhere in the north-east.",
    ],
    faqs: [
      {
        q: "Can I use Srinagarind Hospital with Allianz Ayudhya insurance?",
        a: "Srinagarind appears in the Allianz Ayudhya hospital list for its special private wards. Confirm with the hospital's insurance desk, or ask us, before an admission.",
      },
    ],
  },

  "Nakhon Pathom": {
    meta: "Hospitals in Nakhon Pathom city and Kamphaeng Saen in the Allianz Ayudhya network, west of Bangkok.",
    intro:
      "Nakhon Pathom lies west of Bangkok and is home to Mahidol University's Salaya campus and Kasetsart University's Kamphaeng Saen campus. Foreign residents are mainly university staff, students and families who prefer the space and lower costs just outside the capital.",
    care:
      "Bangkok Sanam Chan Hospital and Bangkok Christian Nakhon Pathom are the main private options in the city, and Inter Kamphaeng Saen serves the western part of the province. Most routine and inpatient care is available locally, with western Bangkok hospitals close by for complex treatment.",
    tips: [
      "If you live in Salaya, a hospital in western Bangkok may actually be closer than one in Nakhon Pathom city.",
    ],
  },

  "Nakhon Ratchasima": {
    meta: "Network hospitals in Korat city and Pak Chong near Khao Yai, for retirees, families and weekend visitors.",
    intro:
      "Nakhon Ratchasima, usually called Korat, is Thailand's largest province by area and the gateway to Isan. Foreigners live in Korat city and, increasingly, around Pak Chong and Khao Yai, where many Bangkok residents have weekend or retirement homes.",
    care:
      "Bangkok Hospital Ratchasima is the main private hospital in the city, with P. Phatthya 1, Saint Mary's Hospital and Suranaree University of Technology Hospital as further options. Bangkok Hospital Pakchong serves the Khao Yai area, and Buayai Ruamphat serves the north of the province. Most specialist care is available in Korat city, and Bangkok is a few hours' drive for anything else.",
    tips: [
      "If you live in Pak Chong or Khao Yai, Bangkok Hospital Pakchong is much closer than Korat city for emergencies.",
    ],
  },

  "Nakhon Si Thammarat": {
    meta: "Network hospitals in Nakhon Si Thammarat city and Thung Song, and where southern residents go for specialist care.",
    intro:
      "Nakhon Si Thammarat is a large southern province on the Gulf of Thailand, known for its history and its quieter beaches around Khanom and Sichon. Foreign residents are fewer than on the islands and are often retirees or people married to Thai partners.",
    care:
      "The province has several private hospitals: Nakharin, Nakhonpat Inter and Nakhon Christian in the city, and Thonburi Thungsong in the south of the province. Maharaj Nakhon Si Thammarat is the large regional government hospital, Walailak University Hospital serves the Tha Sala area, and Sichon Hospital covers the Sichon coast. Everyday and much inpatient care is local. For some specialist treatment, people still go to Hat Yai, Surat Thani or Bangkok.",
    tips: [
      "If you live near Khanom or Sichon, check how far the nearest network hospital is, as distances in this province are long.",
    ],
  },

  Nonthaburi: {
    meta: "Network hospitals in Nonthaburi, Pak Kret and Rattanathibet, just north of Bangkok.",
    intro:
      "Nonthaburi borders Bangkok to the north-west and covers busy residential areas around Rattanathibet, Ngamwongwan, Pak Kret and Muang Thong Thani. Many foreigners live here with Thai families or because they work at the government offices and exhibition centres in the area.",
    care:
      "Nonthavej, World Medical Hospital, Vibharam Pak Kret, Krungthai, Anant Pattana 2 and the two Kasemrad hospitals on Rattanathibet Road are the private options, and the Panyananthaphikkhu Chonprathan Medical Center serves the Pak Kret area. They cover emergency, maternity, surgery and outpatient care. Bangkok's large hospitals are close if you need more specialised treatment.",
    tips: [
      "The Purple Line runs along Rattanathibet Road, which can make outpatient visits easier than driving.",
    ],
  },

  Rayong: {
    meta: "Network hospitals in Rayong, Map Ta Phut and the Eastern Seaboard industrial area, for engineers, families and retirees.",
    intro:
      "Rayong is an industrial and beach province on the Eastern Seaboard, home to Map Ta Phut and many factories, as well as the island of Koh Samet. Foreign residents are often engineers and managers in the petrochemical and automotive industries and their families, plus retirees along the coast.",
    care:
      "Bangkok Hospital Rayong is the main private hospital for foreigners, with Mongkut Rayong, Sri Rayong and Chularat Rayong as further private options. Bangkok Hospital Pluak Daeng serves the industrial estates in the north of the province, and Rayong Hospital is the main government hospital. Most routine and inpatient care is available locally. Chonburi and Bangkok are within driving distance for complex cases.",
    tips: [
      "Many employers here provide group insurance. Check how your group plan and any personal plan work together, so you know which card to show first.",
    ],
  },

  Songkhla: {
    meta: "Network hospitals in Hat Yai and Songkhla, the medical centre of southern Thailand, for residents and visitors from Malaysia.",
    intro:
      "Songkhla province includes Hat Yai, the largest city in southern Thailand and a busy shopping and business destination for visitors from Malaysia and Singapore. Foreign residents live mainly in Hat Yai and Songkhla town.",
    care:
      "Hat Yai is the medical centre of the lower south. Bangkok Hospital Hat Yai and Sikarin Hat Yai are the main private hospitals, alongside Rat Yindee (Thonburi Rajyindee). Songklanagarind Hospital, Prince of Songkla University's teaching hospital, handles complex referrals from across the region and also has a private wing, Songklanagarind Vejchavivat. Hat Yai Hospital and Songkhla Hospital are the main government hospitals. Most specialist care is available locally.",
    tips: [
      "Visitors from Malaysia should check whether a Thai plan or a travel plan suits them better, depending on how often they stay in Thailand.",
    ],
  },

  Lamphun: {
    meta: "Network hospitals in Lamphun, a short drive from Chiang Mai, for residents of Lamphun town and the northern industrial estate.",
    intro:
      "Lamphun is a small, historic province just south of Chiang Mai, home to the Northern Region Industrial Estate. Some foreigners live here for the quieter setting while working or shopping in Chiang Mai.",
    care:
      "PRINC Hospital Lamphun, Lamphun Klaimor and Hariphunchai Memorial provide private care for everyday needs, maternity and common surgery. Chiang Mai's larger hospitals are close by for anything more specialised.",
    tips: [
      "Many residents of southern Chiang Mai, such as Saraphi, are as close to Lamphun hospitals as to the city centre.",
    ],
  },

  "Nakhon Sawan": {
    meta: "Network hospitals in Nakhon Sawan (Pak Nam Pho), the main city of upper central Thailand.",
    intro:
      "Nakhon Sawan, also called Pak Nam Pho, sits where the Ping and Nan rivers meet to form the Chao Phraya, and is the main city of upper central Thailand. Foreign residents are relatively few and are often retirees or people married to Thai partners.",
    care:
      "PRINC Hospital Paknampo 1, Sri Sawan Hospital and Ruamphaet Nakhon Sawan provide private care in the city. For complex treatment, patients usually go to Bangkok or Phitsanulok.",
    tips: [
      "English is less widely spoken than in Bangkok. A Thai-speaking friend or our team can help you at your first visit.",
    ],
  },

  Ratchaburi: {
    meta: "Network hospitals in Ratchaburi and Ban Pong, west of Bangkok.",
    intro:
      "Ratchaburi lies west of Bangkok on the way to Kanchanaburi and Hua Hin, with the town of Ban Pong close to the Nakhon Pathom border. Foreign residents are a small group, often retirees or people with Thai families.",
    care:
      "Bangkok Hospital Muangraj and Mahachai Prompaet provide private care in Ratchaburi town, San Camillo Hospital serves Ban Pong, and Suan Phueng Hospital covers the hill district near the Myanmar border. Bangkok is within a couple of hours by road for specialist care.",
    tips: [
      "Before you choose a hospital here, ask us to check its current cashless status, as the province's hospital list has changed in recent years.",
    ],
  },

  "Suphan Buri": {
    meta: "Network hospitals in Suphan Buri and U Thong, north-west of Bangkok.",
    intro:
      "Suphan Buri is a mainly agricultural province north-west of Bangkok. Foreign residents are few and usually live with Thai families in or near the provincial town.",
    care:
      "Chao Phraya Yommarat is the main government hospital, and Pornchai, Suphimit, Vibhavadi Piyarath and Thonburi U-Thong provide private care for everyday needs and common inpatient treatment. For complex cases, patients go to Bangkok or Nakhon Pathom.",
    tips: [
      "Distances between districts are long. If you live outside town, know which network hospital is closest to you.",
    ],
  },

  "Udon Thani": {
    meta: "Network hospitals in Udon Thani, one of Isan's largest expat communities, near Nong Khai and the Laos border.",
    intro:
      "Udon Thani has one of the largest foreign communities in Isan, many of them retirees married to Thai partners. Its airport and position near the Laos border make it a regional hub for the upper north-east.",
    care:
      "Bangkok Hospital Udon is the main private hospital for foreigners, with Northeastern Wattana and Ek Udon (Aek Udon International) as further private options. Most routine and specialist care is available in the city, and Khon Kaen is about two hours away for more complex treatment.",
    tips: [
      "Many retirees here are covered by plans with age limits. Review your renewal terms early rather than at renewal time.",
    ],
  },

  "Prachuap Khiri Khan": {
    meta: "Hua Hin's network hospitals for retirees and long-stay visitors, plus what to know about care elsewhere in Prachuap Khiri Khan.",
    intro:
      "Prachuap Khiri Khan is a long, narrow province on the Gulf of Thailand. Most foreigners live in and around Hua Hin and Pranburi, which have a large community of retirees and long-stay visitors from Europe.",
    care:
      "Bangkok Hospital Hua Hin and San Paulo Hospital Hua Hin are the two private hospitals in the network, and both are used to foreign patients. Most everyday and inpatient care is available in Hua Hin. For complex cases, patients travel to Bangkok, around three hours by road.",
    tips: [
      "If you live south of Pranburi, the drive to Hua Hin can be long. Plan your emergency route in advance.",
      "Many Hua Hin retirees are close to the age limits for new plans. Check your options early.",
    ],
  },

  Chumphon: {
    meta: "Network hospitals in Chumphon, the gateway to Koh Tao and the upper south.",
    intro:
      "Chumphon is the gateway to the southern Gulf coast and one of the main ferry ports for Koh Tao. Foreign residents are few, but many travellers pass through on their way to the islands.",
    care:
      "Thonburi-Chumphon and Virajsilp hospitals provide private care in Chumphon town, and Chumphon Khet Udomsakdi is the main government hospital. For specialist treatment, patients usually go to Surat Thani, Hua Hin or Bangkok.",
    tips: [
      "Divers and travellers coming from Koh Tao may be brought to Chumphon first in an emergency. Make sure your plan covers sea transfer.",
    ],
  },

  Kanchanaburi: {
    meta: "Network hospitals in Kanchanaburi town, near the River Kwai, for residents and visitors.",
    intro:
      "Kanchanaburi, west of Bangkok along the River Kwai, is popular with visitors and a small community of retirees who like its rivers and national parks.",
    care:
      "Thanakan Hospital is the private network hospital in town, and Paholpolpayuhasena is the main government hospital. Somdet Phra Sangharaja 19 Hospital in Tha Muang is a further public option. Everyday and common inpatient care is local, and Bangkok is the usual choice for complex treatment.",
    tips: [
      "If you live or stay near the national parks, you may be several hours from town. Check whether your plan covers emergency transport.",
    ],
  },

  Krabi: {
    meta: "Network hospitals in Krabi town and Ao Nang for long-stay expats and visitors on the Andaman coast.",
    intro:
      "Krabi is a popular Andaman coast province, with foreigners living around Ao Nang, Krabi town and Klong Muang, and on islands such as Koh Lanta.",
    care:
      "Krabi Nakharin International Hospital and the government Krabi Hospital are in Krabi town, and Wattanapat Hospital Ao Nang serves the beach area. Everyday care and many inpatient treatments are available locally. For more complex cases, patients often go to Phuket or Bangkok.",
    tips: [
      "From the islands, an emergency usually starts with a boat transfer. Check whether your plan covers emergency evacuation.",
      "Rock climbing, diving and motorbike accidents are common here. Check whether your plan excludes any of these.",
    ],
  },

  "Lop Buri": {
    meta: "Network hospitals in Lop Buri town, north of Bangkok.",
    intro:
      "Lop Buri is a historic province north of Bangkok, known for its old temples and its monkeys. It is also home to large army bases. Foreign residents are few and often live with Thai families.",
    care:
      "Benjarom Hospital and Mueang Narai Hospital provide private care in Lop Buri town. For complex treatment, patients usually go to Bangkok.",
    tips: [
      "Monkey bites and scratches need prompt care because of rabies risk. Go to a hospital the same day.",
    ],
  },

  "Maha Sarakham": {
    meta: "Network hospitals in Maha Sarakham, a university town in central Isan.",
    intro:
      "Maha Sarakham is a university town in central Isan, home to Mahasarakham University. Foreign residents are mainly lecturers, teachers and people married to Thai partners.",
    care:
      "Mahasarakham International Hospital and Suddhavej Hospital, linked to Mahasarakham University's medical faculty, are in the network. For specialist treatment, Khon Kaen is about an hour away.",
    tips: [
      "Khon Kaen is close enough to be a practical second option for specialist appointments.",
    ],
  },

  "Nong Khai": {
    meta: "Network hospitals in Nong Khai on the Mekong, across from Vientiane.",
    intro:
      "Nong Khai sits on the Mekong River opposite Vientiane and is popular with retirees and visitors who enjoy its riverside life. It is also a common crossing point for people living or working in Laos.",
    care:
      "Nong Khai Wattana is the private network hospital in town, Nong Khai Hospital is the main government hospital, and Thabo Crown Prince Hospital serves the Tha Bo area. Udon Thani, about an hour away, has more private and specialist options.",
    tips: [
      "Many people living in Vientiane cross to Thailand for hospital care. Check whether your plan covers treatment in both countries.",
    ],
  },

  Phetchaburi: {
    meta: "Network hospitals in Phetchaburi and near Cha-am, south of Bangkok.",
    intro:
      "Phetchaburi lies between Bangkok and Hua Hin and includes the beach town of Cha-am. Foreigners here are often retirees or weekend residents with homes near the coast.",
    care:
      "Bangkok Hospital Phetchaburi and Mahachai Petcharat Hospital provide private care in the province. Hua Hin's hospitals are close for people living in Cha-am, and Bangkok is the main choice for complex treatment.",
    tips: [
      "If you live in Cha-am, compare the distance to Phetchaburi town and to Hua Hin before you choose your main hospital.",
    ],
  },

  Phitsanulok: {
    meta: "Network hospitals in Phitsanulok, the medical hub of lower northern Thailand.",
    intro:
      "Phitsanulok is a regional hub for lower northern Thailand, with a university, an airport and good road links. Foreign residents are mainly teachers, lecturers and retirees.",
    care:
      "Bangkok Hospital Phitsanulok, Pitsanuvej and Ruamphaet Phitsanulok are the private network hospitals, and the city also has Naresuan University Hospital and the large government Phitsanulok Hospital. It serves patients from surrounding provinces such as Sukhothai, Phichit and Uttaradit, so many specialties are available here.",
    tips: [
      "If you live in a nearby province, Phitsanulok is often the closest place for specialist care.",
    ],
  },

  "Phra Nakhon Si Ayutthaya": {
    meta: "Network hospitals in Ayutthaya, the old capital north of Bangkok, and its industrial estates.",
    intro:
      "Ayutthaya is the old royal capital north of Bangkok and also a major industrial area, with large estates such as Rojana and Hi-Tech. Foreign residents are often engineers and managers, many of them Japanese.",
    care:
      "Rajthanee, Rajthanee Rojana, ASIA International and Peravech hospitals provide private care in the province, with Rajthanee Rojana close to the Rojana industrial estate. Bangkok's northern hospitals are within reach for complex treatment.",
    tips: [
      "If you work in an industrial estate, check which hospital your company's group plan uses.",
    ],
  },

  Phrae: {
    meta: "Network hospitals in Phrae, a quiet province in northern Thailand.",
    intro:
      "Phrae is a quiet northern province known for its teak houses and slow pace of life. Foreign residents are few and often retirees with Thai families.",
    care:
      "Phrae-Ram Hospital and Phrae Christian Hospital provide private care in town, and Phrae Hospital is the main government hospital. For complex treatment, patients usually go to Phitsanulok, Chiang Mai or Bangkok.",
    tips: [
      "Plan ahead for specialist appointments, which may mean a few hours' drive.",
    ],
  },

  "Roi Et": {
    meta: "Network hospitals in Roi Et, in the heart of Isan.",
    intro:
      "Roi Et is in the heart of Isan, a mainly rural province where foreign residents are usually retirees married to Thai partners.",
    care:
      "Churivej Hospital and Roi Et-Thonburi Hospital provide private care in Roi Et town. For complex care, Khon Kaen is the usual choice.",
    tips: [
      "Distances to Khon Kaen are manageable by car, so it can be a practical option for specialist visits.",
    ],
  },

  "Sakon Nakhon": {
    meta: "Network hospitals in Sakon Nakhon, in the upper north-east.",
    intro:
      "Sakon Nakhon is in the upper north-east, near Nong Han lake. Foreign residents are few and are often retirees or teachers.",
    care:
      "Rak Sakon Nakhon and PRINC Hospital Sakon Nakhon are the private network hospitals, and Sakon Nakhon Hospital is the main government hospital. For complex treatment, patients may go to Udon Thani, Khon Kaen or Bangkok.",
    tips: [
      "Ask a Thai-speaking friend or our team to help at your first visit, as English support may be limited.",
    ],
  },

  Saraburi: {
    meta: "Network hospitals in Saraburi, on the main road north-east of Bangkok.",
    intro:
      "Saraburi sits on the main road between Bangkok and Isan and has cement and other industries. Foreign residents are often engineers or people living with Thai families.",
    care:
      "Kasemrad Saraburi and Mittraphap Memorial provide private care in the province, and Rajthanee Nong Khae serves the Nong Khae industrial area. Bangkok is the usual choice for complex treatment.",
    tips: [
      "Road accidents on Phahonyothin and Mittraphap roads are common. Keep your insurance card in your car.",
    ],
  },

  "Si Sa Ket": {
    meta: "Network hospitals in Si Sa Ket, in the lower north-east near the Cambodian border.",
    intro:
      "Si Sa Ket is in the lower north-east near the Cambodian border. Foreign residents are mostly retirees married to Thai partners.",
    care:
      "PRINC Hospital Si Sa Ket and Prachamark Wetchakan Hospital provide private care in town. Ubon Ratchathani, about an hour away, has more specialist options.",
    tips: [
      "Ubon Ratchathani is a practical second option for specialist appointments.",
    ],
  },

  Tak: {
    meta: "Network hospitals in Mae Sot on the Myanmar border, for aid workers, teachers and NGO staff.",
    intro:
      "Tak borders Myanmar, and its border town Mae Sot has a sizeable community of foreign aid workers, NGO staff and teachers. The provincial capital, Tak town, is further east.",
    care:
      "Nakhon Mae Sot International Hospital and Mae Sot Ram Hospital provide private care in Mae Sot, and Mae Sot Hospital is the main government hospital there. For complex treatment, patients usually go to Phitsanulok, Chiang Mai or Bangkok.",
    tips: [
      "NGO staff often have employer plans. Check whether your plan covers care in Thailand as well as across the border.",
    ],
  },

  Trang: {
    meta: "Network hospitals in Trang, on the quieter Andaman coast.",
    intro:
      "Trang is a quieter Andaman coast province with islands such as Koh Mook and Koh Kradan. Foreigners here are often retirees or long-stay visitors.",
    care:
      "Thonburi Trang and Wattanapat Trang hospitals provide private care in Trang town, with Trang Hospital as the main government hospital and Kantang Hospital on the coast. For complex treatment, patients often go to Hat Yai or Phuket.",
    tips: [
      "If you live on an island, check whether your plan covers emergency boat transfer.",
    ],
  },

  "Ang Thong": {
    meta: "Network hospital in Ang Thong, a small province north of Bangkok.",
    intro:
      "Ang Thong is a small province on the Chao Phraya River north of Bangkok. Few foreigners live here, mostly with Thai families.",
    care:
      "Ang Thong Wetchakan 2 Hospital is the private network hospital. Ayutthaya and Bangkok are the usual choices for more specialised care.",
    tips: [
      "Ayutthaya's hospitals are close enough to be a second option.",
    ],
  },

  "Buri Ram": {
    meta: "Network hospital in Buri Ram, home of the Chang International Circuit and football club.",
    intro:
      "Buri Ram in lower Isan is known for its football club and the Chang International Circuit, which bring in visitors for major events. Foreign residents are mostly retirees with Thai families.",
    care:
      "Buriram Ram Hospital is the private network hospital in town. For complex treatment, patients usually go to Nakhon Ratchasima or Bangkok.",
    tips: [
      "During big race weekends, hospitals and roads are busier than usual.",
    ],
  },

  "Chai Nat": {
    meta: "Network hospital in Chai Nat, in central Thailand.",
    intro:
      "Chai Nat is a small agricultural province in central Thailand. Few foreigners live here, mostly with Thai families.",
    care:
      "Ruam Phaet Chai Nat Hospital provides private care in town. Nakhon Sawan and Bangkok are the usual choices for specialist treatment.",
    tips: [
      "Nakhon Sawan's hospitals are the nearest larger option.",
    ],
  },

  Chaiyaphum: {
    meta: "Network hospital in Chaiyaphum, in western Isan.",
    intro:
      "Chaiyaphum is a mainly rural province in western Isan, known for its national parks and the siam tulip fields. Foreign residents are mostly retirees with Thai families.",
    care:
      "Chaiyaphum Ram and Chaiyaphum Ruamphaet hospitals provide private care in town. Khon Kaen and Nakhon Ratchasima are the usual choices for specialist care.",
    tips: [
      "Distances are long, so plan your route to a larger hospital in advance.",
    ],
  },

  Kalasin: {
    meta: "Network hospital in Kalasin, in central Isan.",
    intro:
      "Kalasin is a central Isan province near Khon Kaen. Foreign residents are mostly retirees married to Thai partners.",
    care:
      "Thonburi Hospital Kalasin and Teerawat Hospital provide private care in town. Khon Kaen is close for specialist treatment.",
    tips: [
      "Khon Kaen is a practical option for specialist appointments.",
    ],
  },

  "Kamphaeng Phet": {
    meta: "Network hospital in Kamphaeng Phet, in lower northern Thailand.",
    intro:
      "Kamphaeng Phet is a lower northern province known for its historical park. Few foreigners live here, mostly with Thai families.",
    care:
      "Ekkachon Mueang Kamphaeng Phet Hospital provides private care in town, and Kamphaeng Phet Hospital is the main government hospital. Phitsanulok and Nakhon Sawan are the nearest larger options.",
    tips: [
      "Ask a Thai-speaking friend or our team to help at your first visit.",
    ],
  },

  Lampang: {
    meta: "Network hospital in Lampang, south-east of Chiang Mai.",
    intro:
      "Lampang is a northern province south-east of Chiang Mai, known for its horse carriages and old teak buildings. Some retirees choose it for its slower pace.",
    care:
      "Khelangnakorn-Ram Hospital provides private care in Lampang town, and Lampang Hospital is the large government hospital. Chiang Mai is about an hour and a half away for more specialised treatment.",
    tips: [
      "Haze season affects Lampang too. Plan ahead if you have breathing problems.",
    ],
  },

  Loei: {
    meta: "Network hospital in Loei, in the mountains of north-eastern Thailand.",
    intro:
      "Loei is a mountainous province in the upper north-east, known for Phu Kradueng and Chiang Khan on the Mekong. Foreigners are mostly retirees and visitors.",
    care:
      "Mueang Loei Ram Hospital provides private care in Loei town. For complex cases, patients usually go to Udon Thani or Khon Kaen.",
    tips: [
      "If you live in Chiang Khan or the mountains, the drive to town can be long. Check whether your plan covers emergency transport.",
    ],
  },

  Mukdahan: {
    meta: "Network hospital in Mukdahan on the Mekong, opposite Savannakhet in Laos.",
    intro:
      "Mukdahan sits on the Mekong opposite Savannakhet in Laos, linked by a friendship bridge. Foreign residents and cross-border visitors use the town for business and shopping.",
    care:
      "Mukdahan International Hospital and PRINC Hospital Mukdahan provide private care in town, and Mukdahan Hospital is the main government hospital. For specialist treatment, patients usually go to Khon Kaen, Ubon Ratchathani or Bangkok.",
    tips: [
      "If you live in Laos and cross for care, check whether your plan covers treatment in Thailand.",
    ],
  },

  Phayao: {
    meta: "Network hospital in Phayao, on Kwan Phayao lake in the north.",
    intro:
      "Phayao is a small northern province around Kwan Phayao lake, between Chiang Rai and Lampang. Few foreigners live here, often teachers at the University of Phayao or retirees.",
    care:
      "Phayao Ram Hospital provides private care in town. Chiang Rai and Chiang Mai are the usual choices for specialist treatment.",
    tips: [
      "Chiang Rai's hospitals are the nearest larger option.",
    ],
  },

  Phetchabun: {
    meta: "Network hospital in Phetchabun, including the Khao Kho mountain area.",
    intro:
      "Phetchabun is a mountainous province in lower northern Thailand, known for Khao Kho and Phu Thap Boek. Foreigners are mostly retirees and visitors.",
    care:
      "Phetcharat Hospital provides private care in Phetchabun town. Phitsanulok is the usual choice for specialist treatment.",
    tips: [
      "Mountain roads are slow, especially in the rainy season. Plan ahead for appointments.",
    ],
  },

  Phichit: {
    meta: "Network hospital in Phichit, in lower northern Thailand.",
    intro:
      "Phichit is a small, mainly rural province south of Phitsanulok. Few foreigners live here, mostly with Thai families.",
    care:
      "Phitsanuwet Phichit and Chaiaroon Vechakarn hospitals provide private care in the province. Phitsanulok is close for specialist treatment.",
    tips: [
      "Phitsanulok is a practical second option for specialist appointments.",
    ],
  },

  "Sa Kaeo": {
    meta: "Network hospital in Aranyaprathet on the Cambodian border.",
    intro:
      "Sa Kaeo borders Cambodia, and the border town of Aranyaprathet is one of the busiest crossings, opposite Poipet. Foreigners pass through for business, travel and visa runs.",
    care:
      "Kasemrad International Hospital Aranyaprathet provides private care near the border. For complex treatment, patients usually go to Bangkok or Chonburi.",
    tips: [
      "If you live in Cambodia and cross for care, check whether your plan covers treatment in Thailand.",
    ],
  },

  Sukhothai: {
    meta: "Network hospital in Sukhothai, near the old capital's historical park.",
    intro:
      "Sukhothai is best known for its historical park, the first Thai capital. Foreigners here are mostly visitors and a small number of retirees.",
    care:
      "Phatthanawet Sukhothai and Ruamphaet Sukhothai hospitals provide private care in town. Phitsanulok is about an hour away for specialist treatment.",
    tips: [
      "Phitsanulok is the nearest larger option for specialist care.",
    ],
  },

  Trat: {
    meta: "Network hospital in Trat, the gateway to Koh Chang.",
    intro:
      "Trat is Thailand's easternmost coastal province and the gateway to Koh Chang, Koh Kood and Koh Mak. Foreigners here are mainly island residents and visitors.",
    care:
      "Bangkok Hospital Trat provides private care on the mainland, and Trat Hospital is the main government hospital. For complex cases, patients may go to Chanthaburi, Rayong or Bangkok.",
    tips: [
      "From the islands, an emergency usually means a ferry first. Check whether your plan covers emergency evacuation.",
    ],
  },

  "Uthai Thani": {
    meta: "Network hospital in Uthai Thani, a quiet province in central Thailand.",
    intro:
      "Uthai Thani is a quiet province west of Nakhon Sawan, known for the Huai Kha Khaeng wildlife sanctuary. Few foreigners live here.",
    care:
      "PRINC Hospital Uthai Thani provides private care in town. Nakhon Sawan is close for more specialised treatment.",
    tips: [
      "Nakhon Sawan's hospitals are the nearest larger option.",
    ],
  },

  Yala: {
    meta: "Network hospital in Yala, in Thailand's far south.",
    intro:
      "Yala is in Thailand's far south near the Malaysian border. Foreign residents are few.",
    care:
      "Siroros Hospital provides private care in Yala town. For specialist treatment, patients usually go to Hat Yai.",
    tips: [
      "Hat Yai is the nearest larger option for specialist care, so it is worth knowing the route.",
    ],
  },

  Yasothon: {
    meta: "Network hospital in Yasothon, known for its rocket festival, in lower Isan.",
    intro:
      "Yasothon is a small Isan province known for its rocket festival in May. Foreign residents are mostly retirees with Thai families.",
    care:
      "Ruam Phaet Yasothon Hospital provides private care in town. Ubon Ratchathani is the usual choice for specialist treatment.",
    tips: [
      "Ubon Ratchathani is the nearest larger option for specialist care.",
    ],
  },

  "Chachoengsao": {
    meta: "Network hospitals in Chachoengsao, Bang Pakong and the eastern industrial estates, just east of Bangkok.",
    intro:
      "Chachoengsao lies just east of Bangkok and Suvarnabhumi Airport, with a riverside provincial town and large industrial estates around Bang Pakong and along the roads to the Eastern Seaboard. Foreign residents are mostly engineers, managers and their families working in manufacturing.",
    care:
      "Chularat 11, Kasemrad Chachoengsao and Ruamphaet Chachoengsao provide private care for emergencies, maternity, common surgery and outpatient visits. Bangkok and the Chonburi hospitals are within driving distance for complex treatment.",
    tips: [
      "If you work in an industrial estate, check which hospital your employer's group plan uses, as it may differ from your personal plan.",
      "Traffic towards Bangkok can be heavy at rush hour. For planned treatment, a local hospital may be quicker to reach.",
    ],
  },

  "Chanthaburi": {
    meta: "Network hospitals in Chanthaburi, the gem and fruit province on Thailand's eastern coast.",
    intro:
      "Chanthaburi is an eastern coastal province known for its gem market, fruit orchards and quiet beaches. Foreign residents are a small group, often retirees and people in the gem trade, plus visitors on their way to Trat and Koh Chang.",
    care:
      "Bangkok Hospital Chanthaburi and Sirivej Hospital provide private care, and Prapokklao Hospital is the large government hospital that serves much of the eastern region. Many specialties are available in town, and Rayong or Bangkok are the usual choices for the rest.",
    tips: [
      "Prapokklao is a busy regional hospital. For outpatient visits, a private hospital usually means shorter waits.",
      "If you live near the Cambodian border, plan your route to Chanthaburi town in advance.",
    ],
  },

  "Nan": {
    meta: "Network hospital in Nan, a remote mountain province in northern Thailand.",
    intro:
      "Nan is a remote, mountainous province in the far north-east of northern Thailand, known for its old temples and slow pace. Few foreigners live here, mostly retirees, teachers and people with Thai families.",
    care:
      "Nan Hospital, the main government hospital, is the network option in the province. For specialist treatment, patients usually travel to Phrae, Phitsanulok or Chiang Mai, which can take several hours by road.",
    tips: [
      "Mountain roads are slow, especially in the rainy season. Plan ahead for specialist appointments.",
      "Check whether your plan covers emergency transport, as a serious case may mean a long transfer.",
    ],
  },

  "Narathiwat": {
    meta: "Network hospital in Narathiwat, in Thailand's far south near the Malaysian border.",
    intro:
      "Narathiwat is Thailand's southernmost coastal province, bordering Malaysia. Foreign residents are few.",
    care:
      "Rajnara Hospital is the network option in the province. Individual policies can use direct billing there for outpatient visits, and for inpatient care under Allianz Ayudhya's conditions, so confirm with the hospital before an admission. For specialist treatment, patients usually go to Hat Yai.",
    tips: [
      "Hat Yai is the nearest larger medical centre, so it is worth knowing the route.",
      "Ask the hospital or our team to confirm cashless cover before a planned stay.",
    ],
  },

  "Nakhon Nayok": {
    meta: "Network medical centre in Nakhon Nayok, near Khao Yai's southern edge and about two hours from Bangkok.",
    intro:
      "Nakhon Nayok is a small province north-east of Bangkok, known for waterfalls, the Khun Dan Prakan Chon dam and the southern edge of Khao Yai. Foreign residents are few, and many people here also use hospitals in Bangkok or Pathum Thani.",
    care:
      "The HRH Princess Maha Chakri Sirindhorn Medical Center, run by Srinakharinwirot University in Ongkharak, is the network option in the province. Under individual policies, inpatient care there can be billed directly, while outpatient visits are paid first and claimed back. For specialist or private care, patients often go to Rangsit or Bangkok.",
    tips: [
      "If you live in the south of the province, the private hospitals around Rangsit in Pathum Thani may be closer than you think.",
    ],
  },

  "Nong Bua Lam Phu": {
    meta: "Network hospital in Nong Bua Lam Phu, near Udon Thani in upper Isan.",
    intro:
      "Nong Bua Lam Phu is a small, mainly rural province in upper Isan, next to Udon Thani. Foreign residents are mostly retirees with Thai families.",
    care:
      "Veerapolkanpat Hospital provides private care in the province. Udon Thani, close by, has more private and specialist options.",
    tips: [
      "Udon Thani's hospitals are the nearest larger option for specialist care.",
    ],
  },

  "Phang Nga": {
    meta: "Network hospital in Phang Nga and Khao Lak, north of Phuket on the Andaman coast.",
    intro:
      "Phang Nga lies north of Phuket and includes Khao Lak, Phang Nga Bay and the gateway to the Similan Islands. Foreigners here are mostly long-stay visitors, dive staff and people working in tourism around Khao Lak.",
    care:
      "Takua Pa Hospital, a government hospital in the north of the province, is the network option. Phuket's private hospitals are the usual choice for more specialised care and are about an hour or two away by road from Khao Lak.",
    tips: [
      "If you live in Khao Lak, plan whether you would go to Takua Pa or to Phuket in an emergency.",
      "Diving and motorbike accidents are common here. Check whether your plan excludes any activities you do regularly.",
    ],
  },

  "Phatthalung": {
    meta: "Network hospitals in Phatthalung, between Hat Yai and Trang in the south.",
    intro:
      "Phatthalung is a quiet southern province around Thale Noi and the Songkhla lake, between Hat Yai, Trang and Nakhon Si Thammarat. Foreign residents are few.",
    care:
      "Phatthalung Hospital, the main government hospital, is the network option. Inpatient care there can be billed directly, while outpatient visits are paid first and claimed back. For specialist treatment, patients usually go to Hat Yai.",
    tips: [
      "Hat Yai is the nearest larger medical centre for specialist care.",
    ],
  },

  "Prachin Buri": {
    meta: "Network hospitals in Prachin Buri and the 304 Industrial Park, east of Bangkok.",
    intro:
      "Prachin Buri lies east of Bangkok, with large industrial parks along Route 304 and the edge of Khao Yai National Park to the north. Foreign residents are mostly engineers and managers working in the industrial estates.",
    care:
      "Chularat 304 International and Kasemrad Prachinburi provide private care, and Chao Phya Abhaibhubejhr is the main government hospital, also known for its Thai traditional medicine centre. For complex treatment, patients usually go to Bangkok or Chonburi.",
    tips: [
      "If you work in the 304 Industrial Park, Chularat 304 International is the closest network hospital.",
    ],
  },

  "Ranong": {
    meta: "Network hospital in Ranong, on the Andaman coast near the Myanmar border.",
    intro:
      "Ranong is a rainy, green province on the northern Andaman coast, across the water from Kawthaung in Myanmar. Foreigners here include visa-run travellers, island residents on Koh Phayam and Koh Chang (Ranong), and people working in fishing and trade.",
    care:
      "Ranong Hospital, the main government hospital, is the network option. For specialist treatment, patients usually go to Surat Thani, Phuket or Bangkok.",
    tips: [
      "From the islands, an emergency usually means a boat transfer first. Check whether your plan covers emergency evacuation.",
    ],
  },

  "Samut Songkhram": {
    meta: "Network hospital in Samut Songkhram, near Amphawa and Mae Klong.",
    intro:
      "Samut Songkhram is Thailand's smallest province, known for the Amphawa floating market and the Mae Klong railway market. Few foreigners live here, though many visit on weekends.",
    care:
      "Mahachai Maeklong Hospital provides private care in town. Samut Sakhon, Ratchaburi and Bangkok are close for more specialised treatment.",
    tips: [
      "Samut Sakhon's hospitals are close enough to be a second option.",
    ],
  },

  "Satun": {
    meta: "Network hospital in Satun, the gateway to Koh Lipe and Langkawi.",
    intro:
      "Satun is in Thailand's far south-west, bordering Malaysia, and is the gateway to Koh Lipe and the ferries to Langkawi. Foreigners here are mostly visitors and a small number of island residents.",
    care:
      "Satun Hospital, the main government hospital, is the network option. For specialist treatment, patients usually go to Hat Yai.",
    tips: [
      "From Koh Lipe, an emergency usually means a boat transfer first. Check whether your plan covers emergency evacuation.",
    ],
  },

  "Sing Buri": {
    meta: "Network hospitals in Sing Buri, in central Thailand.",
    intro:
      "Sing Buri is a small central province on the Chao Phraya River, north of Ang Thong. Few foreigners live here, mostly with Thai families.",
    care:
      "Sing Buri Hospital, the main government hospital, and Sing Buri Vechakarn Hospital are the network options. For specialist treatment, patients usually go to Bangkok or Nakhon Sawan.",
    tips: [
      "Ask a Thai-speaking friend or our team to help at your first visit, as English support may be limited.",
    ],
  },

  "Surin": {
    meta: "Network hospitals in Surin, the elephant province in lower Isan.",
    intro:
      "Surin is in lower Isan near the Cambodian border, known for its elephant round-up festival in November. Foreign residents are mostly retirees with Thai families.",
    care:
      "Ruamphaet (Dr. Anan) Hospital and Surin Ruamphaet Hospital provide private care in town. Under individual policies, inpatient care at Ruamphaet (Dr. Anan) can be billed directly, while at Surin Ruamphaet you pay first and claim back. Allianz Ayudhya's 1 December list also marks outpatient service at Surin Ruamphaet as paused, so check with us before a visit. For specialist treatment, patients usually go to Nakhon Ratchasima, Ubon Ratchathani or Khon Kaen.",
    tips: [
      "Check which hospital offers cashless outpatient visits before you go, as this can change.",
    ],
  },

  "Uttaradit": {
    meta: "Network hospital in Uttaradit, in lower northern Thailand.",
    intro:
      "Uttaradit is a lower northern province between Phitsanulok and Phrae, known for its langsat fruit and Sirikit Dam. Few foreigners live here.",
    care:
      "Pitsanuvej Uttaradit Hospital provides private care in town. Allianz Ayudhya's hospital search lists it for group policies only, while its 1 December list shows it as new for individual policies, so check with us before a visit. Phitsanulok is the usual choice for specialist treatment.",
    tips: [
      "Phitsanulok is the nearest larger option for specialist care.",
    ],
  },
}

export function guideFor(province: string): ProvinceGuide | undefined {
  return provinceGuides[province]
}
