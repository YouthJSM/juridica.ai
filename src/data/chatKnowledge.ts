import type { ChatKnowledgeEntry, Language, TopicId } from '../types';

/**
 * Structured trilingual Navigator knowledge base.
 * Designed so resolveChatKnowledge() can be replaced with an async AI / RAG API call
 * (e.g. POST /api/chat) without modifying NavigatorView.
 */
export const CHAT_KNOWLEDGE: ChatKnowledgeEntry[] = [
  {
    id: 'kb-passport-rosebank',
    topicId: 'passport',
    keywords: ['passport', 'passaporte', 'ipasipoti', 'rosebank', 'renew', 'renovar', 'vuselela', 'bi', 'smart id'],
    title: {
      EN: 'Passport Renewal (DHA Rosebank & Moz Embassy)',
      PT: 'Renovação de Passaporte (DHA Rosebank e Embaixada)',
      ZU: 'Ukuvuselela Ipasipoti (DHA Rosebank & Moz Embassy)',
    },
    summary: {
      EN: 'Book an official slot early before your passport hits 6 months remaining validity.',
      PT: 'Faça marcação oficial antes de o passaporte ficar com menos de 6 meses de validade.',
      ZU: 'Bhuka isikhathi esisemthethweni ngaphambi kokuba ipasipoti isale nezinyanga ezi-6.',
    },
    location: {
      EN: 'DHA Rosebank: 191 Jan Smuts Ave, JHB · Moz High Commission: 529 Edmund St, Pretoria',
      PT: 'DHA Rosebank: 191 Jan Smuts Ave, JHB · Alta Comissão Moz: 529 Edmund St, Pretória',
      ZU: 'DHA Rosebank: 191 Jan Smuts Ave, JHB · Moz High Commission: 529 Edmund St, Pretoria',
    },
    docs: {
      EN: [
        'Current or expired passport (or police affidavit if lost)',
        'Original & certified copy of SA ID or Mozambican BI',
        'Two recent colour passport photos (for consular filings)',
        'Printed booking confirmation & proof of address',
      ],
      PT: [
        'Passaporte atual ou caducado (ou participação policial em caso de perda)',
        'Original e cópia autenticada do ID SA ou BI moçambicano',
        'Duas fotos tipo passe recentes (para serviços consulares)',
        'Confirmação de agendamento impressa e comprovativo de morada',
      ],
      ZU: [
        'Ipasipoti yamanje noma ephelelwe yisikhathi (noma i-affidavit yamaphoyisa)',
        'I-ID yase-SA noma i-BI yaseMozambique yoqobo nekhophi eqinisekisiwe',
        'Izithombe ezimbili ze-passport ezintsha',
        'Incwadi yokubhuka ephrintiwe nobufakazi bekheli',
      ],
    },
    costAndTimeline: {
      EN: 'Approx. R600 (SA) / ~R850–R1,200 (Moz consular) · 4–8 wks (DHA) or 6–12 wks (Consular)',
      PT: 'Aprox. R600 (SA) / ~R850–R1.200 (Moz consular) · 4–8 sem. (DHA) ou 6–12 sem. (Consular)',
      ZU: 'Cishe R600 (SA) / ~R850–R1,200 (Moz consular) · amasonto 4–8 (DHA) noma 6–12 (Consular)',
    },
    stepsHint: {
      EN: 'Book SA appointments at services.dha.gov.za (BABS) and never pay street fixers.',
      PT: 'Agende serviços SA em services.dha.gov.za (BABS) e nunca pague intermediários informais.',
      ZU: 'Bhuka izinsizakalo ze-SA ku-services.dha.gov.za (BABS); ungakhokheli abantu emgwaqweni.',
    },
  },
  {
    id: 'kb-multa-overstay',
    topicId: 'multa',
    keywords: ['multa', 'overstay', 'fine', 'ban', 'form 19', 'excesso', 'coima', 'nhlawulo', 'appeal', 'recorrer', 'undesirable'],
    title: {
      EN: 'Visa Overstay & Multa Avoidance',
      PT: 'Evitar Multa e Excesso de Permanência',
      ZU: 'Ukugwema i-Multa Nokuphelelwa Yi-visa',
    },
    summary: {
      EN: 'Always inspect the expiry date stamped in your passport on entry and file renewals before expiry to prevent a 1–5 year ban.',
      PT: 'Confira sempre a data carimbada na entrada e renove antes de expirar para evitar interdições de 1 a 5 anos.',
      ZU: 'Hlola usuku olusesitembini ngokushesha lapho ungena bese uvuselela ngaphambi kwesikhathi ukugwema ukuvinjelwa iminyaka engu-1–5.',
    },
    location: {
      EN: 'Overstay Appeals Desk: overstayappeals@dha.gov.za · Lebombo / Ressano Garcia border',
      PT: 'Recursos DHA: overstayappeals@dha.gov.za · Fronteira Lebombo / Ressano Garcia',
      ZU: 'Izikhalazo DHA: overstayappeals@dha.gov.za · Umngcele Lebombo / Ressano Garcia',
    },
    docs: {
      EN: [
        'Copy of passport bio page & all entry/exit stamps',
        'VFS renewal submission receipt (if application is pending)',
        'Copy of Form 19 declaration (if issued at departure)',
        'Medical/emergency proof & signed appeal letter',
      ],
      PT: [
        'Cópia da página do passaporte e todos os carimbos de entrada/saída',
        'Recibo de renovação da VFS (se pendente)',
        'Cópia da declaração Form 19 (se emitida na saída)',
        'Comprovativo médico/emergência e carta de recurso assinada',
      ],
      ZU: [
        'Ikhophi yekhasi lepasipoti nezitembu zokungena nokuphuma',
        'Irisidi le-VFS (uma usalinde ukuvuselela)',
        'Ikhophi ye-Form 19 (uma iyikhishiwe)',
        'Ubufakazi bezimo eziphuthumayo nencwadi yesikhalazo',
      ],
    },
    costAndTimeline: {
      EN: 'DHA appeal email is free · Must submit within 10 working days of Form 19',
      PT: 'O recurso via email DHA é gratuito · Enviar em até 10 dias úteis após Form 19',
      ZU: 'Ukufaka isikhalazo nge-imeyili kumahhala · Thumela ezinsukwini ezi-10 zokusebenza',
    },
    stepsHint: {
      EN: 'If travelling with a pending VFS receipt, verify current DHA border directives before leaving SA.',
      PT: 'Se viajar com recibo VFS pendente, confirme primeiro as diretivas atuais da DHA.',
      ZU: 'Uma ufuna ukuhamba nerisidi le-VFS, qinisekisa imithetho ye-DHA yamanje kuqala.',
    },
  },
  {
    id: 'kb-pr-naturalisation',
    topicId: 'pr',
    keywords: ['pr ', 'pr', 'rp ', 'rp', 'permanent', 'naturalis', 'citizen', 'cidadan', 'ubuzwe', 'residên', 'residen'],
    title: {
      EN: 'Permanent Residency (PR) vs Naturalisation',
      PT: 'Residência Permanente (RP) vs Naturalização',
      ZU: 'I-PR vs Ubuzwe (Naturalisation)',
    },
    summary: {
      EN: 'PR allows indefinite living and working in South Africa without renewing visas. Naturalisation grants SA citizenship and passport rights later.',
      PT: 'A RP permite viver e trabalhar indefinidamente na SA sem renovar vistos. A Naturalização concede cidadania e passaporte sul-africano mais tarde.',
      ZU: 'I-PR ikuvumela ukuhlala nokusebenza unomphela e-SA. Ubuzwe (Naturalisation) bukunika ipasipoti yase-SA namalungelo okhetho.',
    },
    location: {
      EN: 'VFS Global PR Desk (Sandton / Pretoria) · DHA Head Office: 230 Johannes Ramokhoase St',
      PT: 'Balcão de RP VFS Global (Sandton / Pretória) · Sede DHA em Pretória',
      ZU: 'Ideski le-PR kwa-VFS Global (Sandton / Pretoria) · Ihhovisi elikhulu le-DHA',
    },
    docs: {
      EN: [
        'Proof of 5+ continuous years on valid qualifying permits',
        'Unabridged birth certificate (sworn translation if Portuguese)',
        'Marriage certificate & cohabitation proof (if spousal route)',
        'Police clearance certificates from every country lived in since 18',
      ],
      PT: [
        'Prova de 5+ anos contínuos com permissões válidas',
        'Certidão de nascimento completa (tradução ajuramentada se em português)',
        'Certidão de casamento e prova de coabitação (se cônjuge)',
        'Registo criminal de cada país onde viveu desde os 18 anos',
      ],
      ZU: [
        'Ubufakazi beminyaka emi-5+ enepemithi esebenzayo',
        'Isitifiketi sokuzalwa esigcwele (esihunyushwe ngesiNgisi)',
        'Isitifiketi somshado (uma kuyindlela yomshado)',
        'Izincwadi zamaphoyisa emazweni owahlala kuwo kusukela eminyakeni eyi-18',
      ],
    },
    costAndTimeline: {
      EN: 'Approx. R1,520 DHA fee + VFS service fee · 12–24+ months processing',
      PT: 'Aprox. taxa DHA R1.520 + serviço VFS · 12–24+ meses de análise',
      ZU: 'Cishe R1,520 imali ye-DHA + imali ye-VFS · izinyanga ezi-12–24+',
    },
    stepsHint: {
      EN: 'Naturalisation typically requires holding PR for 5 additional years — check dual-citizenship rules beforehand.',
      PT: 'A naturalização geralmente exige manter RP por mais 5 anos — confirme regras de dupla cidadania.',
      ZU: 'Ubuzwe buvame ukudinga eminye iminyaka emi-5 uphethe i-PR.',
    },
  },
  {
    id: 'kb-visas',
    topicId: 'visa',
    keywords: ['visa', 'visto', 'work', 'study', 'trabalho', 'estudo', 'umsebenzi', 'ukufunda', 'vfs', 'spousal', 'visitor'],
    title: {
      EN: 'Work, Study & Visitor Visa Processes',
      PT: 'Processos de Vistos de Trabalho, Estudo e Visita',
      ZU: 'Izinqubo Zama-visa Omsebenzi, Okufunda Nawokuvakasha',
    },
    summary: {
      EN: 'Apply at least 60 days before expiry through VFS Global (inside SA) or the SA High Commission in Maputo.',
      PT: 'Submeta o pedido pelo menos 60 dias antes do vencimento através da VFS Global ou Alta Comissão da SA em Maputo.',
      ZU: 'Faka isicelo izinsuku ezingama-60 ngaphambi kokuphelelwa yisikhathi nge-VFS Global noma e-Maputo.',
    },
    location: {
      EN: 'VFS Global Rivonia Village (JHB) · SA High Commission: Av. Eduardo Mondlane 41, Maputo',
      PT: 'VFS Global Rivonia Village (JHB) · Alta Comissão SA: Av. Eduardo Mondlane 41, Maputo',
      ZU: 'VFS Global Rivonia Village (JHB) · SA High Commission: Av. Eduardo Mondlane 41, Maputo',
    },
    docs: {
      EN: [
        'Passport valid 30+ days past intended stay',
        'Completed DHA-1738 / DHA-84 form & 3 months bank statements',
        'Medical & radiological reports (under 6 months old)',
        'Police clearance + job contract or university acceptance letter',
      ],
      PT: [
        'Passaporte válido 30+ dias após a estadia prevista',
        'Formulário DHA-1738 / DHA-84 e 3 meses de extractos bancários',
        'Relatórios médicos e radiológicos (menos de 6 meses)',
        'Registo criminal + contrato de trabalho ou carta universitária',
      ],
      ZU: [
        'Ipasipoti esebenzayo izinsuku ezi-30+ ngemva kokuphuma',
        'Ifomu le-DHA-1738 / DHA-84 nezitatimende zasebhange zezinyanga ezi-3',
        'Imibiko yezokwelapha (engaphansi kwezinyanga ezi-6)',
        'Incwadi yamaphoyisa + inkontileka yomsebenzi noma incwadi yesikole',
      ],
    },
    costAndTimeline: {
      EN: 'Approx. VFS fee ~R1,550 + visa fee · 4–10 weeks processing',
      PT: 'Aprox. taxa VFS ~R1.550 + taxa do visto · 4–10 semanas',
      ZU: 'Cishe i-VFS ~R1,550 + imali ye-visa · amasonto 4–10',
    },
    stepsHint: {
      EN: 'Safeguard your VFS submission receipt as proof of a pending lawful application.',
      PT: 'Guarde o recibo da VFS como prova de submissão pendente dentro do prazo.',
      ZU: 'Gcina irisidi le-VFS njengobufakazi besicelo esilindile.',
    },
  },
  {
    id: 'kb-offices-booking',
    topicId: 'offices',
    keywords: ['office', 'embassy', 'embaixada', 'consulat', 'book', 'marca', 'ngibhuka', 'hour', 'horár', 'amahora', 'address', 'direction', 'maputo', 'pretoria'],
    title: {
      EN: 'Office Locations & Consular Bookings',
      PT: 'Locais de Escritórios e Marcações Consulares',
      ZU: 'Izindawo Zamahhovisi Nokubhuka',
    },
    summary: {
      EN: 'Verify counter closing hours before travelling — Mozambican consular desks usually close at 14:00–14:30.',
      PT: 'Confirme horários antes de se deslocar — os balcões consulares moçambicanos encerram geralmente às 14:00–14:30.',
      ZU: 'Qinisekisa amahora okusebenza ngaphambi kokuhamba — amahhovisi amaningi avala ngo-14:00–14:30.',
    },
    location: {
      EN: 'Moz Consulate JHB: 249 Jan Smuts Ave · High Commission: 529 Edmund St, Pretoria · DHA Rosebank: 191 Jan Smuts Ave',
      PT: 'Consulado Moz JHB: 249 Jan Smuts Ave · Alta Comissão: 529 Edmund St, Pretória · DHA Rosebank: 191 Jan Smuts Ave',
      ZU: 'Moz Consulate JHB: 249 Jan Smuts Ave · High Commission: 529 Edmund St, Pretoria · DHA Rosebank: 191 Jan Smuts Ave',
    },
    docs: {
      EN: [
        'Printed booking slip (for DHA / VFS appointments)',
        'Original ID / BI and Passport',
        'Black ink pen & neatly completed application forms',
        'Certified photocopies of supporting documents',
      ],
      PT: [
        'Comprovativo de agendamento impresso (DHA / VFS)',
        'BI / ID e Passaporte originais',
        'Caneta preta e formulários preenchidos',
        'Cópias autenticadas dos documentos de apoio',
      ],
      ZU: [
        'Incwadi yokubhuka ephrintiwe (DHA / VFS)',
        'I-ID / BI nepasipoti yoqobo',
        'Ipeni elimnyama namafomu agcwalisiwe',
        'Amakhophi aqinisekisiwe emibhalo yakho',
      ],
    },
    costAndTimeline: {
      EN: 'Free to book online via official portals · Arrive before 07:30 for enquiries',
      PT: 'Agendamento gratuito nos portais oficiais · Chegue antes das 07:30',
      ZU: 'Mahhala ukubhuka kuma-portal asemthethweni · Fika ngaphambi kuka-07:30',
    },
    stepsHint: {
      EN: 'Open the Offices & Embassies tab for one-tap Call and Google Maps Directions.',
      PT: 'Abra o separador Escritórios e Embaixadas para Ligar ou abrir Direções.',
      ZU: 'Vula ithebhu ye-Offices & Embassies ukuze ushaye ucingo noma uthole indlela.',
    },
  },
  {
    id: 'kb-laws-rights',
    topicId: 'laws',
    keywords: ['law', 'right', 'lei', 'direito', 'mthetho', 'ilungelo', 'police', 'detain', 'interpreter', 'act'],
    title: {
      EN: 'Essential Immigration Laws & Rights',
      PT: 'Leis Essenciais e Direitos de Imigração',
      ZU: 'Imithetho Ebalulekile Namalungelo',
    },
    summary: {
      EN: 'Under SA Immigration Act 13 of 2002, keep status proof accessible and know your right to written notices and an interpreter.',
      PT: 'Segundo a Lei de Imigração da SA n.º 13 de 2002, mantenha prova de estatuto e conheça o direito a intérprete e notificação escrita.',
      ZU: 'Ngaphansi koMthetho Wezokufika u-13 ka-2002, gcina ubufakazi besimo sakho wazi amalungelo akho.',
    },
    location: {
      EN: 'DHA Toll-Free: 0800 60 11 90 · Lawyers for Human Rights (Braamfontein, JHB)',
      PT: 'Linha Gratuita DHA: 0800 60 11 90 · Lawyers for Human Rights (Braamfontein, JHB)',
      ZU: 'DHA Mahhala: 0800 60 11 90 · Lawyers for Human Rights (Braamfontein, JHB)',
    },
    docs: {
      EN: [
        'Certified copy of passport bio page & valid visa/permit',
        'Digital cloud backup of all border stamps & VFS receipts',
        'Written Form 19 notice before any overstay ban applies',
      ],
      PT: [
        'Cópia autenticada do passaporte e visto/permissão válida',
        'Cópia digital na nuvem de carimbos e recibos VFS',
        'Notificação escrita Form 19 antes de qualquer interdição',
      ],
      ZU: [
        'Ikhophi eqinisekisiwe yepasipoti nephemithi esebenzayo',
        'Izithombe ze-cloud zezitembu namarisidi e-VFS',
        'Isaziso esibhaliwe (Form 19) ngaphambi kokuvinjelwa',
      ],
    },
    costAndTimeline: {
      EN: 'Free statutory helplines & pro bono migrant clinics available',
      PT: 'Linhas oficiais gratuitas e clínicas jurídicas comunitárias disponíveis',
      ZU: 'Izinombolo zosizo zamahhala nemitholampilo yezomthetho ikhona',
    },
    stepsHint: {
      EN: 'Browse the Law Firms & Agents directory to reach verified legal aid clinics.',
      PT: 'Consulte o diretório Advogados e Agentes para clínicas jurídicas verificadas.',
      ZU: 'Bheka uhlu lwe-Law Firms & Agents ukuze uthole izikliniki zezomthetho.',
    },
  },
];

export function matchChatKnowledge(query: string): ChatKnowledgeEntry {
  const q = query.toLowerCase();
  let best = CHAT_KNOWLEDGE[0];
  let bestScore = -1;

  for (const entry of CHAT_KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) {
        score += kw.length > 4 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return best;
}

export function getKnowledgeById(id?: string, fallbackTopicId?: TopicId): ChatKnowledgeEntry | undefined {
  if (id) {
    const found = CHAT_KNOWLEDGE.find((k) => k.id === id);
    if (found) return found;
  }
  if (fallbackTopicId) {
    return CHAT_KNOWLEDGE.find((k) => k.topicId === fallbackTopicId);
  }
  return undefined;
}

/**
 * Placeholder sync/async seam for future AI / RAG integration.
 * Replace implementation with `fetch('/api/chat', ...)` when backend is live.
 */
export function resolveChatReply(
  query: string,
  _lang: Language
): { knowledgeId: string; topicId: TopicId } {
  const matched = matchChatKnowledge(query);
  return {
    knowledgeId: matched.id,
    topicId: matched.topicId,
  };
}
