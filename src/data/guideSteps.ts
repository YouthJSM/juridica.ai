import type { GuideStep, TopicId } from '../types';

/**
 * Step-by-step interactive Guide flows paired with each Topic/Guide ID.
 * Ready to be served by GET /api/guides/:id/steps in backend integration.
 */
export const GUIDE_STEPS: Record<TopicId, GuideStep[]> = {
  passport: [
    {
      title: {
        EN: 'Check expiry & gather core IDs',
        PT: 'Verifique a validade e reúna documentos',
        ZU: 'Hlola isikhathi bese uqoqa imibhalo',
      },
      detail: {
        EN: 'Start at least 3 months before expiry. Prepare your current passport, original SA ID or Mozambican BI, and certified copies.',
        PT: 'Comece pelo menos 3 meses antes do vencimento. Reúna o passaporte atual, ID sul-africano ou BI moçambicano e cópias autenticadas.',
        ZU: 'Qala okungenani izinyanga ezi-3 ngaphambi kokuphelelwa yisikhathi. Lungisa ipasipoti, i-ID noma i-BI namakhophi aqinisekisiwe.',
      },
      duration: { EN: 'Day 1', PT: 'Dia 1', ZU: 'Usuku 1' },
    },
    {
      title: {
        EN: 'Book your official appointment',
        PT: 'Faça o agendamento oficial',
        ZU: 'Bhuka isikhathi esisemthethweni',
      },
      detail: {
        EN: 'For DHA Rosebank, book via services.dha.gov.za (BABS) or participating banks. For Mozambican passports, confirm intake days with Pretoria/JHB missions.',
        PT: 'Para a DHA Rosebank, agende em services.dha.gov.za (BABS). Para passaportes moçambicanos, confirme dias de atendimento em Pretória ou JHB.',
        ZU: 'E-DHA Rosebank, bhuka ku-services.dha.gov.za (BABS). Ngepasipoti yaseMozambique, qinisekisa izinsuku ePitoli noma e-JHB.',
      },
      duration: { EN: '1–2 days', PT: '1–2 dias', ZU: 'Izinsuku 1–2' },
    },
    {
      title: {
        EN: 'Attend biometrics & pay official fee',
        PT: 'Compareça para biometria e pague a taxa',
        ZU: 'Iya ku-biometrics ukhokhe imali esemthethweni',
      },
      detail: {
        EN: 'Arrive 30 minutes early with your printed booking slip, two recent photos (if consular), and proof of address. Pay only at the official counter.',
        PT: 'Chegue 30 minutos antes com o comprovativo impresso, fotos recentes e comprovativo de morada. Pague apenas no balcão oficial.',
        ZU: 'Fika imizuzu engama-30 ngaphambi kwesikhathi nebhukha yakho ephrintiwe nobufakazi bekheli.',
      },
      duration: { EN: '2–4 hours', PT: '2–4 horas', ZU: 'Amahora 2–4' },
    },
    {
      title: {
        EN: 'Track status & collect passport',
        PT: 'Acompanhe o estado e levante o passaporte',
        ZU: 'Landela isimo bese ulanda ipasipoti',
      },
      detail: {
        EN: 'Keep your receipt safely. Collection typically opens in 4–8 weeks (DHA) or 6–12 weeks (Moz consular missions).',
        PT: 'Guarde o recibo. O levantamento ocorre geralmente em 4–8 semanas (DHA) ou 6–12 semanas (consular).',
        ZU: 'Gcina irisidi lakho. Ukulanda kuvame ukuvulwa ngemva kwamasonto angu-4–8 (DHA) noma angu-6–12 (consular).',
      },
      duration: { EN: '~4–12 wks', PT: '~4–12 sem.', ZU: '~4–12 amas.' },
    },
  ],
  visa: [
    {
      title: {
        EN: 'Confirm the right visa category',
        PT: 'Confirme a categoria de visto correta',
        ZU: 'Qinisekisa uhlobo olufanele lwe-visa',
      },
      detail: {
        EN: 'Verify whether you need a General Work, Critical Skills, Study, Relative, or Visitor visa before collecting reports.',
        PT: 'Verifique se precisa de visto de Trabalho, Competências Críticas, Estudo, Familiar ou Visita antes de reunir relatórios.',
        ZU: 'Qinisekisa ukuthi udinga i-visa Yomsebenzi, Amakhono Abalulekile, Yokufunda, noma Yokuvakasha.',
      },
      duration: { EN: 'Day 1', PT: 'Dia 1', ZU: 'Usuku 1' },
    },
    {
      title: {
        EN: 'Prepare medicals & police clearance',
        PT: 'Prepare exames médicos e registo criminal',
        ZU: 'Lungisa imibiko yezokwelapha neyamaphoyisa',
      },
      detail: {
        EN: 'Medical/radiological reports must usually be under 6 months old. Obtain police clearance from every country lived in since age 18.',
        PT: 'Relatórios médicos/radiológicos devem ter menos de 6 meses. Solicite registo criminal dos países onde viveu desde os 18 anos.',
        ZU: 'Imibiko yezokwelapha kumele ibe ngaphansi kwezinyanga ezi-6. Thola izincwadi zamaphoyisa.',
      },
      duration: { EN: '2–4 weeks', PT: '2–4 semanas', ZU: 'Amasonto 2–4' },
    },
    {
      title: {
        EN: 'Submit online & book VFS Global',
        PT: 'Submeta online e agende na VFS Global',
        ZU: 'Faka online bese ubhuka kwa-VFS Global',
      },
      detail: {
        EN: 'Complete DHA-1738/DHA-84 online, pay VFS service fees, and choose an appointment slot in Johannesburg, Pretoria, or Maputo.',
        PT: 'Preencha DHA-1738/DHA-84 online, pague a taxa VFS e escolha um horário em Joanesburgo, Pretória ou Maputo.',
        ZU: 'Gcwalisa i-DHA-1738/DHA-84 online, khokha imali ye-VFS bese ukhetha isikhathi.',
      },
      duration: { EN: '1 week', PT: '1 semana', ZU: 'Isonto 1' },
    },
    {
      title: {
        EN: 'Keep your VFS receipt while waiting',
        PT: 'Guarde o recibo VFS enquanto aguarda',
        ZU: 'Gcina irisidi le-VFS ngesikhathi ulindile',
      },
      detail: {
        EN: 'Submit biometrics and retain the stamped VFS receipt with your passport until your outcome notification arrives.',
        PT: 'Registe a biometria e mantenha o recibo carimbado da VFS junto ao passaporte até receber a decisão.',
        ZU: 'Gcina irisidi le-VFS elinesitembu nepasipoti yakho kuze kufike isinqumo.',
      },
      duration: { EN: '~4–10 wks', PT: '~4–10 sem.', ZU: '~4–10 amas.' },
    },
  ],
  multa: [
    {
      title: {
        EN: 'Inspect your border entry stamp immediately',
        PT: 'Verifique o carimbo de entrada imediatamente',
        ZU: 'Hlola isitembu sokungena ngokushesha',
      },
      detail: {
        EN: 'Confirm the exact number of days granted before leaving the immigration hall. Set a calendar reminder 15 days before expiry.',
        PT: 'Confirme o número exato de dias concedidos antes de sair do balcão. Crie um lembrete 15 dias antes do vencimento.',
        ZU: 'Qinisekisa izinsuku ezinikiwe ngaphambi kokushiya ihholo. Beka isikhumbuzo ezinsukwini ezi-15 ngaphambili.',
      },
      duration: { EN: 'At border', PT: 'Na fronteira', ZU: 'Emngceleni' },
    },
    {
      title: {
        EN: 'Renew early or keep proof of pending pack',
        PT: 'Renove cedo ou guarde prova do pedido',
        ZU: 'Vuselela kusenesikhathi noma ugcine irisidi',
      },
      detail: {
        EN: 'Apply 60 days ahead where possible. Always carry your VFS renewal receipt if an extension is still processing.',
        PT: 'Solicite com 60 dias de antecedência quando possível. Leve sempre o recibo VFS se a extensão estiver pendente.',
        ZU: 'Faka isicelo izinsuku ezingama-60 ngaphambili. Phatha njalo irisidi le-VFS.',
      },
      duration: { EN: '60d before', PT: '60d antes', ZU: '60 izinsuku' },
    },
    {
      title: {
        EN: 'Request Form 19 notice if flagged',
        PT: 'Peça a notificação Form 19 se for retido',
        ZU: 'Cela i-Form 19 uma umiswa',
      },
      detail: {
        EN: 'If departing after expiry, request a written copy of Form 19 stating the ban duration and appeal instructions.',
        PT: 'Se sair após o vencimento, peça cópia escrita do Form 19 indicando a duração da interdição e como recorrer.',
        ZU: 'Uma uhamba ngemva kwesikhathi, cela ikhophi ebhalwe phansi ye-Form 19.',
      },
      duration: { EN: 'At exit', PT: 'Na saída', ZU: 'Ekuphumeni' },
    },
    {
      title: {
        EN: 'File your appeal within 10 working days',
        PT: 'Envie o recurso em até 10 dias úteis',
        ZU: 'Faka isikhalazo ezinsukwini ezi-10 zokusebenza',
      },
      detail: {
        EN: 'Email overstayappeals@dha.gov.za with passport bio page, all stamps, Form 19 copy, and supporting emergency or VFS evidence.',
        PT: 'Envie email para overstayappeals@dha.gov.za com cópia do passaporte, carimbos, Form 19 e comprovativos.',
        ZU: 'Thumela i-imeyili ku-overstayappeals@dha.gov.za namakhophi epasipoti, izitembu ne-Form 19.',
      },
      duration: { EN: '≤10 work days', PT: '≤10 dias úteis', ZU: '≤10 izinsuku' },
    },
  ],
  pr: [
    {
      title: {
        EN: 'Confirm your qualifying eligibility path',
        PT: 'Confirme a via de elegibilidade',
        ZU: 'Qinisekisa indlela oyilungele',
      },
      detail: {
        EN: 'Common routes include 5 continuous years on a work visa, spousal partnership, critical skills, or financially independent status.',
        PT: 'Vias comuns incluem 5 anos contínuos com visto de trabalho, cônjuge, competências críticas ou independência financeira.',
        ZU: 'Izindlela ezivamile zihlanganisa iminyaka emi-5 enepemithi yomsebenzi, umshado, noma amakhono abalulekile.',
      },
      duration: { EN: 'Week 1', PT: 'Semana 1', ZU: 'Isonto 1' },
    },
    {
      title: {
        EN: 'Legalise & translate civil certificates',
        PT: 'Legalize e traduza certidões civis',
        ZU: 'Qinisekisa futhi uhumushe izitifiketi',
      },
      detail: {
        EN: 'Obtain unabridged birth and marriage certificates (translated by a sworn translator if issued in Portuguese) and global police clearances.',
        PT: 'Obtenha certidões completas (com tradução ajuramentada se em português) e registos criminais.',
        ZU: 'Thola izitifiketi zokuzalwa nezomshado ezihunyushiwe kanye nezincwadi zamaphoyisa.',
      },
      duration: { EN: '3–6 weeks', PT: '3–6 semanas', ZU: 'Amasonto 3–6' },
    },
    {
      title: {
        EN: 'Lodge PR application at VFS Global',
        PT: 'Submeta o pedido de RP na VFS Global',
        ZU: 'Faka isicelo se-PR kwa-VFS Global',
      },
      detail: {
        EN: 'Submit certified copies of all historical permits, medicals, and proof of means. Keep your tracking barcode safe.',
        PT: 'Submeta cópias autenticadas de todos os vistos anteriores, exames e prova financeira. Guarde o código de rastreio.',
        ZU: 'Faka amakhophi aqinisekisiwe awo wonke ama-visa adlule nemibiko. Gcina inombolo yokulandela.',
      },
      duration: { EN: '1 day', PT: '1 dia', ZU: 'Usuku 1' },
    },
    {
      title: {
        EN: 'Track PR & plan naturalisation later',
        PT: 'Acompanhe a RP e planeie a cidadania',
        ZU: 'Landela i-PR bese uhlela ubuzwe',
      },
      detail: {
        EN: 'PR adjudication can take 12–24+ months. Once granted, you may typically explore naturalisation after holding PR for 5 additional years.',
        PT: 'A análise pode demorar 12–24+ meses. Após aprovada, a naturalização geralmente exige mais 5 anos de residência.',
        ZU: 'Ukucutshungulwa kungathatha izinyanga ezi-12–24+. Ubuzwe buvame ukudinga eminye iminyaka emi-5.',
      },
      duration: { EN: '~12–24+ mo', PT: '~12–24+ meses', ZU: '~12–24+ iziny.' },
    },
  ],
  offices: [
    {
      title: {
        EN: 'Identify the right mission or branch',
        PT: 'Identifique o escritório correto',
        ZU: 'Khomba ihhovisi elifanele',
      },
      detail: {
        EN: 'Use DHA for SA civic docs, VFS Global for SA visa/PR filings, and the Mozambique Embassy/Consulate for Mozambican passports or BI.',
        PT: 'Use a DHA para docs SA, VFS Global para vistos/RP da SA e Embaixada/Consulado para passaportes ou BI de Moçambique.',
        ZU: 'Sebenzisa i-DHA ngemibhalo ye-SA, i-VFS ngama-visa, neHhovisi leMozambique ngepasipoti ne-BI.',
      },
      duration: { EN: '5 mins', PT: '5 min', ZU: '5 imizuzu' },
    },
    {
      title: {
        EN: 'Confirm operating hours & payment rules',
        PT: 'Confirme horários e formas de pagamento',
        ZU: 'Qinisekisa amahora nendlela yokukhokha',
      },
      detail: {
        EN: 'Most consular counters close by 14:00–14:30. Check the Offices & Embassies tab for the latest verified phone and email.',
        PT: 'Muitos balcões consulares encerram às 14:00–14:30. Consulte o separador Escritórios e Embaixadas.',
        ZU: 'Amahhovisi amaningi avala ngo-14:00–14:30. Bheka ithebhu ye-Offices & Embassies.',
      },
      duration: { EN: 'Before trip', PT: 'Antes de ir', ZU: 'Ngaphambili' },
    },
    {
      title: {
        EN: 'Arrive early with printed copies & pen',
        PT: 'Chegue cedo com cópias impressas e caneta',
        ZU: 'Fika ekuseni namakhophi nepeni',
      },
      detail: {
        EN: 'Bring original ID/passport, certified copies, printed booking confirmation, and a black ink pen.',
        PT: 'Leve BI/passaporte original, cópias autenticadas, confirmação de marcação e caneta preta.',
        ZU: 'Phatha i-ID/ipasipoti yoqobo, amakhophi aqinisekisiwe, nokubhuka okuphrintiwe.',
      },
      duration: { EN: 'Before 07:30', PT: 'Antes 07:30', ZU: 'Ngaphambi 07:30' },
    },
  ],
  laws: [
    {
      title: {
        EN: 'Keep valid proof of status accessible',
        PT: 'Mantenha prova válida do seu estatuto',
        ZU: 'Gcina ubufakazi besimo sakho bufinyeleleka',
      },
      detail: {
        EN: 'Carry a certified copy of your passport bio page, visa, or VFS receipt daily, and store digital scans in cloud backup.',
        PT: 'Traga cópia autenticada do passaporte, visto ou recibo VFS e guarde cópias digitais na nuvem.',
        ZU: 'Phatha ikhophi eqinisekisiwe yepasipoti, i-visa noma irisidi le-VFS nsuku zonke.',
      },
      duration: { EN: 'Daily habit', PT: 'Hábito diário', ZU: 'Nsuku zonke' },
    },
    {
      title: {
        EN: 'Know your interview & interpreter rights',
        PT: 'Conheça os seus direitos de entrevista',
        ZU: 'Yazi amalungelo akho okuhunyushelwa',
      },
      detail: {
        EN: 'Under SA administrative justice standards, you have the right to be treated lawfully, ask for an interpreter, and receive written reasons.',
        PT: 'Tem direito a tratamento legal, intérprete em entrevistas oficiais e decisões fundamentadas por escrito.',
        ZU: 'Unelungelo lokuphathwa ngokomthetho, utolika, nezizathu ezibhaliwe.',
      },
      duration: { EN: 'Ongoing', PT: 'Permanente', ZU: 'Njalo' },
    },
    {
      title: {
        EN: 'Escalate urgent issues to legal aid',
        PT: 'Encaminhe casos urgentes a apoio jurídico',
        ZU: 'Dlulisela izimo eziphuthumayo kubammeli',
      },
      detail: {
        EN: 'Contact the DHA toll-free line (0800 60 11 90) or pro bono clinics listed in Law Firms & Agents if facing unlawful detention or bans.',
        PT: 'Contacte a linha gratuita DHA (0800 60 11 90) ou clínicas gratuitas listadas em Advogados e Agentes.',
        ZU: 'Thinta inombolo ye-DHA (0800 60 11 90) noma imitholampilo yezomthetho yamahhala.',
      },
      duration: { EN: 'If urgent', PT: 'Se urgente', ZU: 'Uma kuphuthuma' },
    },
  ],
};
