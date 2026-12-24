import type { EmbassyOffice } from '../types';

/**
 * Verified embassy, consulate, DHA, and VFS Global office records.
 * Swap for GET /api/offices when connecting a live backend database.
 */
export const EMBASSY_OFFICES: EmbassyOffice[] = [
  {
    id: 'dha-rosebank',
    name: {
      EN: 'DHA Rosebank',
      PT: 'DHA Rosebank',
      ZU: 'I-DHA Rosebank',
    },
    category: 'vfs_dha',
    countryLabel: {
      EN: 'South Africa',
      PT: 'África do Sul',
      ZU: 'INingizimu Afrika',
    },
    address: '191 Jan Smuts Ave, Rosebank, Johannesburg, 2196, South Africa',
    hours: {
      EN: 'Mon–Fri · 08:00–15:30',
      PT: 'Seg–Sex · 08:00–15:30',
      ZU: 'Msombuluko–Lwesihlanu · 08:00–15:30',
    },
    phone: '+27800601190',
    email: 'hacc@dha.gov.za',
    lastVerified: '2026-12-10',
    services: {
      EN: ['SA Passports & Smart IDs', 'Birth & Marriage Certificates', 'Civil Enquiries'],
      PT: ['Passaportes e Smart ID SA', 'Certidões de Nascimento e Casamento', 'Informações Civis'],
      ZU: ['Amapasipoti ne-Smart ID', 'Izitifiketi Zokuzalwa Nomshado', 'Imibuzo Yomphakathi'],
    },
    bookingNote: {
      EN: 'Book online via BABS before visiting to avoid long walk-in queues.',
      PT: 'Faça marcação online via BABS antes de ir para evitar filas longas.',
      ZU: 'Bhuka online nge-BABS ngaphambi kokuhamba ukuze ugweme imigqa emide.',
    },
  },
  {
    id: 'moz-embassy-pretoria',
    name: {
      EN: 'Mozambique High Commission (Pretoria)',
      PT: 'Alta Comissão de Moçambique (Pretória)',
      ZU: 'Ihhovisi Elikhulu leMozambique (Pretoria)',
    },
    category: 'moz',
    countryLabel: {
      EN: 'Mozambique Mission · SA',
      PT: 'Missão de Moçambique · SA',
      ZU: 'Ihhovisi leMozambique · SA',
    },
    address: '529 Edmund St, Arcadia, Pretoria, 0083, South Africa',
    hours: {
      EN: 'Mon–Fri · 08:30–14:30',
      PT: 'Seg–Sex · 08:30–14:30',
      ZU: 'Msombuluko–Lwesihlanu · 08:30–14:30',
    },
    phone: '+27124010300',
    email: 'highcommission@mozambiquemission.org.za',
    lastVerified: '2026-12-08',
    services: {
      EN: ['Mozambican Passports & BI', 'Consular Registration', 'Document Legalisation'],
      PT: ['Passaportes e BI de Moçambique', 'Registo Consular', 'Legalização de Documentos'],
      ZU: ['Amapasipoti ne-BI yaseMozambique', 'Ukubhalisa Kwe-Consular', 'Ukuqinisekisa Imibhalo'],
    },
    bookingNote: {
      EN: 'Bring original BI/passport plus certified copies; arrive early for biometrics.',
      PT: 'Leve BI/passaporte original e cópias autenticadas; chegue cedo para biometria.',
      ZU: 'Phatha i-BI/ipasipoti yoqobo namakhophi aqinisekisiwe; fika ekuseni.',
    },
  },
  {
    id: 'moz-consulate-jhb',
    name: {
      EN: 'Mozambique Consulate (Johannesburg)',
      PT: 'Consulado de Moçambique (Joanesburgo)',
      ZU: 'I-Consulate yeMozambique (Johannesburg)',
    },
    category: 'moz',
    countryLabel: {
      EN: 'Mozambique Mission · SA',
      PT: 'Missão de Moçambique · SA',
      ZU: 'Ihhovisi leMozambique · SA',
    },
    address: '249 Jan Smuts Ave, Rosebank, Johannesburg, 2196, South Africa',
    hours: {
      EN: 'Mon–Fri · 08:30–14:00',
      PT: 'Seg–Sex · 08:30–14:00',
      ZU: 'Msombuluko–Lwesihlanu · 08:30–14:00',
    },
    phone: '+27114474122',
    email: 'consulado.jhb@mozambique.org.za',
    lastVerified: '2026-12-05',
    services: {
      EN: ['Consular Declarations', 'Passport Renewals', 'Emergency Travel Docs'],
      PT: ['Declarações Consulares', 'Renovação de Passaportes', 'Documentos de Emergência'],
      ZU: ['Izitatimende Zekhonsuli', 'Ukuvuselela Amapasipoti', 'Imibhalo Yezimo Eziphuthumayo'],
    },
    bookingNote: {
      EN: 'Public counter hours close at 14:00 — confirm cash/card fee method ahead.',
      PT: 'O balcão fecha às 14:00 — confirme antes o método de pagamento.',
      ZU: 'Ihhovisi livala ngo-14:00 — qinisekisa indlela yokukhokha kusenesikhathi.',
    },
  },
  {
    id: 'vfs-jhb',
    name: {
      EN: 'VFS Global SA Visa Centre (Johannesburg)',
      PT: 'Centro de Vistos VFS Global (Joanesburgo)',
      ZU: 'Isikhungo Se-VFS Global SA (Johannesburg)',
    },
    category: 'vfs_dha',
    countryLabel: {
      EN: 'South Africa · VFS',
      PT: 'África do Sul · VFS',
      ZU: 'INingizimu Afrika · VFS',
    },
    address: 'Rivonia Village, 1st Floor, Rivonia Blvd, Sandton, Johannesburg, 2128',
    hours: {
      EN: 'Mon–Fri · 08:00–16:00 (appointment only)',
      PT: 'Seg–Sex · 08:00–16:00 (apenas marcação)',
      ZU: 'Msombuluko–Lwesihlanu · 08:00–16:00 (ngokubhuka)',
    },
    phone: '+27124253000',
    email: 'info.dhasa@vfshelpline.com',
    lastVerified: '2026-12-12',
    services: {
      EN: ['Work, Study & Spousal Visas', 'Permanent Residency Submissions', 'Biometrics & Tracking'],
      PT: ['Vistos de Trabalho, Estudo e Cônjuge', 'Residência Permanente', 'Biometria e Rastreio'],
      ZU: ['Ama-visa Omsebenzi Nokufunda', 'Izicelo ze-PR', 'Biometrics Nokulandela Isimo'],
    },
    bookingNote: {
      EN: 'Always keep your VFS receipt safe as legal proof of a pending renewal.',
      PT: 'Guarde sempre o recibo VFS como prova legal de renovação pendente.',
      ZU: 'Gcina irisidi lakho le-VFS njengobufakazi besicelo esilindile.',
    },
  },
  {
    id: 'dha-head-office',
    name: {
      EN: 'DHA Head Office (Pretoria)',
      PT: 'Sede Nacional da DHA (Pretória)',
      ZU: 'Ihhovisi Elikhulu le-DHA (Pretoria)',
    },
    category: 'sa',
    countryLabel: {
      EN: 'South Africa',
      PT: 'África do Sul',
      ZU: 'INingizimu Afrika',
    },
    address: '230 Johannes Ramokhoase St, Pretoria Central, 0002, South Africa',
    hours: {
      EN: 'Mon–Fri · 08:00–15:30',
      PT: 'Seg–Sex · 08:00–15:30',
      ZU: 'Msombuluko–Lwesihlanu · 08:00–15:30',
    },
    phone: '+27800601190',
    email: 'overstayappeals@dha.gov.za',
    lastVerified: '2026-12-09',
    services: {
      EN: ['Overstay Appeal Desk (Email)', 'Permits & Status Verification', 'Citizenship Enquiries'],
      PT: ['Recursos de Excesso (Email)', 'Verificação de Estatuto', 'Informações de Cidadania'],
      ZU: ['Izikhalazo Zokuphelelwa (Email)', 'Ukuqinisekisa Isimo', 'Imibuzo Yobuzwe'],
    },
    bookingNote: {
      EN: 'Overstay Form 19 appeals must be emailed within 10 working days of departure.',
      PT: 'Recursos Form 19 devem ser enviados por email em até 10 dias úteis.',
      ZU: 'Izikhalazo ze-Form 19 zithunyelwa nge-imeyili ezinsukwini ezi-10 zokusebenza.',
    },
  },
  {
    id: 'sa-hc-maputo',
    name: {
      EN: 'SA High Commission (Maputo)',
      PT: 'Alta Comissão da África do Sul (Maputo)',
      ZU: 'Ihhovisi Elikhulu le-SA (Maputo)',
    },
    category: 'moz',
    countryLabel: {
      EN: 'Mozambique',
      PT: 'Moçambique',
      ZU: 'IMozambique',
    },
    address: 'Av. Eduardo Mondlane 41, Maputo, Mozambique',
    hours: {
      EN: 'Mon–Thu · 08:30–13:00 (visa desk)',
      PT: 'Seg–Qui · 08:30–13:00 (balcão de vistos)',
      ZU: 'Msombuluko–Lwesine · 08:30–13:00',
    },
    phone: '+25821243000',
    email: 'maputo.consular@dirco.gov.za',
    lastVerified: '2026-12-01',
    services: {
      EN: ['SA Visa Enquiries from Moz', 'Consular Services for SA Citizens', 'Apostille / Verification'],
      PT: ['Informações de Visto SA', 'Apoio a Cidadãos SA', 'Verificação Consular'],
      ZU: ['Imibuzo Ye-visa ye-SA', 'Usizo Lwezakhamuzi ze-SA', 'Ukuqinisekisa Imibhalo'],
    },
    bookingNote: {
      EN: 'Submit long-stay SA visa applications at least 60 days prior to travel.',
      PT: 'Submeta pedidos de visto de longa duração com pelo menos 60 dias de antecedência.',
      ZU: 'Faka isicelo se-visa izinsuku ezingama-60 ngaphambi kokuhamba.',
    },
  },
];
