import type { FaqItem } from '../types';

/**
 * Searchable trilingual FAQ dataset.
 * Replace with GET /api/faq when connected to the backend CMS.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-overstay-ban',
    category: 'multa',
    question: {
      EN: 'What happens if I overstay my South African visa?',
      PT: 'O que acontece se eu ultrapassar o prazo do meu visto na África do Sul?',
      ZU: 'Kwenzekani uma ngidlulisa isikhathi se-visa yami eNingizimu Afrika?',
    },
    answer: {
      EN: 'You may be declared "undesirable" via Form 19 at the border and banned from re-entering South Africa for 1 to 5 years depending on the overstay length. If you had a pending VFS renewal or emergency reason, you can email an appeal to overstayappeals@dha.gov.za within 10 working days of departure.',
      PT: 'Pode ser declarado "indesejável" através do Form 19 na fronteira e impedido de regressar à SA por 1 a 5 anos. Se tinha uma renovação pendente na VFS ou emergência comprovada, pode recorrer para overstayappeals@dha.gov.za em até 10 dias úteis.',
      ZU: 'Ungase umenyezelwe njengomuntu "ongafuneki" nge-Form 19 emngceleni uvinjelwe iminyaka engu-1 kuya kwemi-5. Uma ubenesicelo esilindile kwa-VFS noma isimo esiphuthumayo, ungafaka isikhalazo ku-overstayappeals@dha.gov.za ezinsukwini ezi-10 zokusebenza.',
    },
  },
  {
    id: 'faq-moz-multa',
    category: 'multa',
    question: {
      EN: 'How do I avoid a multa when crossing back into Mozambique?',
      PT: 'Como evitar pagar multa ao regressar a Moçambique?',
      ZU: 'Ngiyigwema kanjani i-multa lapho ngibuyela eMozambique?',
    },
    answer: {
      EN: 'Check the exact expiry date stamped in your passport when entering South Africa or Mozambique — do not assume you received a full 30 days. Carry your pending VFS receipt if you are renewing a visa, and renew before expiry whenever possible.',
      PT: 'Confira sempre a data exata carimbada no seu passaporte ao entrar — não presuma que recebeu 30 dias completos. Caso esteja a renovar, leve o recibo da VFS e tente renovar antes da data de validade.',
      ZU: 'Hlola usuku lokuphelelwa yisikhathi olusesitembini sakho sepasipoti njalo lapho ungena — ungacabangi ukuthi uthole izinsuku ezi-30 ezigcwele. Phatha irisidi le-VFS uma uvuselela.',
    },
  },
  {
    id: 'faq-passport-time',
    category: 'passports',
    question: {
      EN: 'How long does passport renewal take?',
      PT: 'Quanto tempo demora a renovação do passaporte?',
      ZU: 'Kuthatha isikhathi esingakanani ukuvuselela ipasipoti?',
    },
    answer: {
      EN: 'Processing times are approximate: South African passports via DHA Rosebank or partner banks usually take 4–8 weeks. Mozambican passport renewals lodged via the High Commission in Pretoria or Consulate in Johannesburg typically take 6–12 weeks.',
      PT: 'Os prazos são aproximados: passaportes sul-africanos na DHA Rosebank ou bancos parceiros costumam demorar 4–8 semanas. Passaportes moçambicanos via Alta Comissão ou Consulado geralmente levam 6–12 semanas.',
      ZU: 'Izikhathi ziyalinganiselwa: amapasipoti ase-SA kwa-DHA Rosebank noma emabhange avame ukuthatha amasonto angu-4–8. AwaseMozambique ngeHhovisi ePitoli noma e-Consulate e-JHB athatha amasonto angu-6–12.',
    },
  },
  {
    id: 'faq-book-rosebank',
    category: 'passports',
    question: {
      EN: 'How do I book an appointment at DHA Rosebank?',
      PT: 'Como faço marcação na DHA Rosebank?',
      ZU: 'Ngibhuka kanjani isikhathi e-DHA Rosebank?',
    },
    answer: {
      EN: 'Use the official eHomeAffairs / BABS online booking portal (services.dha.gov.za) before visiting. South African citizens can also submit Smart ID and passport renewals at participating bank branches. Never pay informal fixers outside the building.',
      PT: 'Use o portal oficial eHomeAffairs / BABS (services.dha.gov.za) antes de ir. Cidadãos sul-africanos também podem renovar em agências bancárias parceiras. Nunca pague intermediários informais fora do edifício.',
      ZU: 'Sebenzisa i-portal esemthethweni ye-eHomeAffairs / BABS (services.dha.gov.za) ngaphambi kokuhamba. Ungalokothi ukhokhele abantu abangagunyaziwe ngaphandle kwehhovisi.',
    },
  },
  {
    id: 'faq-minors-travel',
    category: 'travel',
    question: {
      EN: 'What extra documents are needed when traveling with minors?',
      PT: 'Que documentos adicionais são necessários para viajar com menores?',
      ZU: 'Yimiphi imibhalo eyengeziwe edingekayo uma uhamba nezingane?',
    },
    answer: {
      EN: 'When crossing SA/Mozambique borders with children under 18, carry the child’s valid passport and unabridged birth certificate. If only one parent or a guardian is traveling, carry a certified parental consent affidavit plus copies of the absent parent’s ID/passport.',
      PT: 'Ao cruzar a fronteira com menores de 18 anos, leve o passaporte válido da criança e a certidão de nascimento completa. Se apenas um dos pais viajar, leve autorização autenticada e cópia do documento de identidade do outro progenitor.',
      ZU: 'Uma weqa umngcele nengane engaphansi kweminyaka eyi-18, phatha ipasipoti yengane nesitifiketi sokuzalwa esigcwele. Uma kuhamba umzali oyedwa, phatha incwadi yemvume eqinisekisiwe nekhophi ye-ID yomunye umzali.',
    },
  },
  {
    id: 'faq-pr-vs-citizenship',
    category: 'pr',
    question: {
      EN: 'What is the difference between PR and Naturalisation (Citizenship)?',
      PT: 'Qual é a diferença entre Residência Permanente (RP) e Naturalização?',
      ZU: 'Uyini umehluko phakathi kwe-PR nobuzwe (Naturalisation)?',
    },
    answer: {
      EN: 'Permanent Residency (PR) lets you live and work indefinitely in South Africa without needing visa renewals, but you keep your original nationality and do not get an SA passport or voting rights. Naturalisation grants South African citizenship (usually after holding PR for 5+ additional years).',
      PT: 'A Residência Permanente (RP) permite viver e trabalhar indefinidamente na SA sem renovar vistos, mas mantém a nacionalidade original e não dá passaporte SA nem direito de voto. A Naturalização concede cidadania sul-africana (geralmente 5+ anos após a RP).',
      ZU: 'I-PR ikuvumela ukuhlala nokusebenza unomphela e-SA ngaphandle kokuvuselela ama-visa, kodwa awutholi ipasipoti yase-SA noma ilungelo lokuvota. Ubuzwe (Naturalisation) bukunika ubuzwe base-SA (ngokuvamile iminyaka emi-5+ ngemva kwe-PR).',
    },
  },
  {
    id: 'faq-vfs-receipt',
    category: 'visas',
    question: {
      EN: 'Can I stay legally while waiting for my VFS Global visa outcome?',
      PT: 'Posso permanecer legalmente enquanto aguardo a decisão da VFS Global?',
      ZU: 'Ngingahlala ngokusemthethweni ngesikhathi ngilinde isinqumo se-VFS?',
    },
    answer: {
      EN: 'If you submitted your renewal before your previous visa expired, keep the official VFS submission receipt with your passport at all times. Avoid international travel without checking current DHA directives regarding pending-renewal travellers.',
      PT: 'Se submeteu a renovação antes de o visto anterior expirar, ande sempre com o recibo oficial da VFS junto ao passaporte. Evite viagens internacionais sem confirmar as diretivas atuais da DHA.',
      ZU: 'Uma ufake isicelo sokuvuselela ngaphambi kokuba i-visa yakho iphelelwe yisikhathi, phatha njalo irisidi le-VFS nepasipoti yakho. Gwema ukuhamba phesheya ngaphandle kokuqinisekisa imithetho ye-DHA yamanje.',
    },
  },
];
