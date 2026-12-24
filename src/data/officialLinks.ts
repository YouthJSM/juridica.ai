import type { OfficialLinkItem } from '../types';

/**
 * Curated official government, embassy, and legislative portals.
 * Replace with GET /api/official-links when integrating the backend.
 */
export const OFFICIAL_LINKS: OfficialLinkItem[] = [
  {
    id: 'dha-main',
    category: 'sa_gov',
    title: {
      EN: 'Department of Home Affairs (DHA)',
      PT: 'Department of Home Affairs (DHA)',
      ZU: 'Umnyango Wezasekhaya (DHA)',
    },
    description: {
      EN: 'Official South African portal for passports, IDs, civic services, immigration notices, and fee tables.',
      PT: 'Portal oficial sul-africano para passaportes, IDs, serviços civis, avisos de imigração e taxas.',
      ZU: 'Iwebhusayithi esemthethweni yase-SA yamapasipoti, ama-ID, izinsizakalo zomphakathi nezimali.',
    },
    url: 'https://www.dha.gov.za/',
    domain: 'dha.gov.za',
  },
  {
    id: 'ehomeaffairs',
    category: 'sa_gov',
    title: {
      EN: 'eHomeAffairs & BABS Booking',
      PT: 'eHomeAffairs e Agendamento BABS',
      ZU: 'I-eHomeAffairs Nokubhuka Kwe-BABS',
    },
    description: {
      EN: 'Apply online for SA Smart IDs/passports and book branch appointments at DHA offices or partner banks.',
      PT: 'Solicite Smart ID/passaporte online e agende atendimento em balcões da DHA ou bancos parceiros.',
      ZU: 'Faka isicelo se-Smart ID noma ipasipoti online futhi ubhuke isikhathi kwa-DHA.',
    },
    url: 'https://services.dha.gov.za/',
    domain: 'services.dha.gov.za',
  },
  {
    id: 'vfs-global-sa',
    category: 'sa_gov',
    title: {
      EN: 'VFS Global South Africa',
      PT: 'VFS Global África do Sul',
      ZU: 'I-VFS Global South Africa',
    },
    description: {
      EN: 'Book appointments, download checklists, and track South African visa and PR applications.',
      PT: 'Faça marcações, descarregue listas de documentos e acompanhe pedidos de visto e RP.',
      ZU: 'Bhuka isikhathi, landa uhlu lwemibhalo futhi ulandele isimo se-visa ne-PR.',
    },
    url: 'https://visa.vfsglobal.com/zaf/en/dha',
    domain: 'visa.vfsglobal.com',
  },
  {
    id: 'moz-high-commission',
    category: 'moz_missions',
    title: {
      EN: 'Mozambique High Commission — Pretoria',
      PT: 'Alta Comissão de Moçambique — Pretória',
      ZU: 'Ihhovisi Elikhulu leMozambique — Pretoria',
    },
    description: {
      EN: 'Official consular announcements, passport/BI renewal requirements, and contact hours in South Africa.',
      PT: 'Comunicados consulares oficiais, requisitos de renovação de passaporte/BI e horários na SA.',
      ZU: 'Izaziso ezisemthethweni ze-Consular, izidingo zepasipoti ne-BI, namahora okusebenza.',
    },
    url: 'https://www.embassy.gov.mz/',
    domain: 'embassy.gov.mz',
  },
  {
    id: 'moz-min-foreign',
    category: 'moz_missions',
    title: {
      EN: 'Mozambique Ministry of Foreign Affairs (MINEC)',
      PT: 'Ministério dos Negócios Estrangeiros (MINEC)',
      ZU: 'UMnyango Wezangaphandle waseMozambique (MINEC)',
    },
    description: {
      EN: 'Directory of Mozambican embassies, consulates, and official travel/visa advisories.',
      PT: 'Diretório de embaixadas e consulados de Moçambique e avisos oficiais de viagem.',
      ZU: 'Uhlu lwamanxusa aseMozambique nezeluleko ezisemthethweni zokuhamba.',
    },
    url: 'https://www.minec.gov.mz/',
    domain: 'minec.gov.mz',
  },
  {
    id: 'sa-gov-immigration',
    category: 'legislation',
    title: {
      EN: 'SA Government — Immigration & Visas',
      PT: 'Governo da SA — Imigração e Vistos',
      ZU: 'UHulumeni wase-SA — Ezokufika Nama-visa',
    },
    description: {
      EN: 'Plain-language government overview of temporary visas, permanent residency, and border entry rules.',
      PT: 'Resumo oficial sobre vistos temporários, residência permanente e regras de entrada na fronteira.',
      ZU: 'Ulwazi lukahulumeni ngama-visa esikhashana, i-PR, nemithetho yokungena emngceleni.',
    },
    url: 'https://www.gov.za/services/services-foreign-nationals',
    domain: 'gov.za',
  },
  {
    id: 'immigration-act-2002',
    category: 'legislation',
    title: {
      EN: 'SA Immigration Act 13 of 2002',
      PT: 'Lei de Imigração da SA n.º 13 de 2002',
      ZU: 'Umthetho Wezokufika wase-SA u-13 ka-2002',
    },
    description: {
      EN: 'Full statutory text governing entry, permits, overstay declarations, appeals, and rights in South Africa.',
      PT: 'Texto integral da lei que regula entrada, permissões, declarações de excesso e direitos na SA.',
      ZU: 'Umbhalo ogcwele womthetho olawula ukungena, izimvume, izikhalazo namalungelo e-SA.',
    },
    url: 'https://www.gov.za/documents/immigration-act',
    domain: 'gov.za',
  },
];
