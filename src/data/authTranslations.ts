import type { Language } from '../types';

export interface AuthTranslationPack {
  devModeNotice: string;
  welcome: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    chooseHeading: string;
    chooseSubtitle: string;
    community: {
      badge: string;
      title: string;
      desc: string;
      cta: string;
    };
    business: {
      badge: string;
      title: string;
      desc: string;
      cta: string;
    };
    alreadyAccount: string;
    signInLink: string;
    exploreGuidesLink: string;
  };
  businessRole: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    org: {
      badge: string;
      title: string;
      desc: string;
      cta: string;
    };
    provider: {
      badge: string;
      title: string;
      desc: string;
      cta: string;
    };
    backToWelcome: string;
  };
  fields: {
    fullName: string;
    email: string;
    phone: string;
    countryOfResidence: string;
    password: string;
    confirmPassword: string;
    organisationName: string;
    organisationType: string;
    countryOfRegistration: string;
    registrationNumber: string;
    registrationNumberOptional: string;
    businessEmail: string;
    contactNumber: string;
    address: string;
    adminFullName: string;
    adminEmail: string;
    firmOrFullName: string;
    professionalCategory: string;
    countryOfOperation: string;
    businessAddress: string;
    businessAddressOptional: string;
    registrationDetails: string;
    registrationDetailsOptional: string;
    acceptTerms: string;
    acceptPrivacy: string;
    optionalTag: string;
    verificationCode: string;
    newPassword: string;
  };
  orgTypes: string[];
  providerCategories: string[];
  countries: string[];
  passwordStrength: {
    label: string;
    levels: [string, string, string, string, string];
    hint: string;
    showPassword: string;
    hidePassword: string;
  };
  validation: {
    required: string;
    invalidEmail: string;
    weakPassword: string;
    passwordMismatch: string;
    acceptPolicies: string;
  };
  communityReg: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    submit: string;
    submitting: string;
    haveAccount: string;
    signIn: string;
    forgotPassword: string;
  };
  orgReg: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    orgSection: string;
    adminSection: string;
    submit: string;
    submitting: string;
  };
  providerReg: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    separationNote: string;
    submit: string;
    submitting: string;
  };
  login: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    submit: string;
    submitting: string;
    forgotPassword: string;
    noAccount: string;
    createAccount: string;
    verifyNowBtn: string;
  };
  verifyEmail: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    devHint: string;
    verifyBtn: string;
    verifying: string;
    backToLogin: string;
    successTitle: string;
  };
  forgotPassword: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    sendBtn: string;
    sending: string;
    resetHeading: string;
    resetSubtitle: string;
    devResetHint: string;
    resetBtn: string;
    resetting: string;
    resetSuccess: string;
    backToLogin: string;
  };
  dashboards: {
    comingSoon: string;
    manageAccount: string;
    manageWorkspace: string;
    openNavigator: string;
    pendingVerificationBanner: string;
    pendingVerificationBadge: string;
    verifiedBadge: string;
    accountStatusLabel: string;
    statusValues: {
      active: string;
      pending: string;
      suspended: string;
    };
    quickResourcesTitle: string;
    community: {
      workspaceLabel: string;
      welcomePrefix: string;
      subtitle: string;
      prompt: string;
      cards: {
        documents: { title: string; desc: string };
        requests: { title: string; desc: string };
        assistant: { title: string; desc: string };
        profile: { title: string; desc: string };
      };
    };
    organisation: {
      workspaceLabel: string;
      heading: string;
      subtitle: string;
      cards: {
        members: { title: string; desc: string };
        documents: { title: string; desc: string };
        requests: { title: string; desc: string };
        settings: { title: string; desc: string };
      };
    };
    provider: {
      workspaceLabel: string;
      heading: string;
      subtitle: string;
      cards: {
        clients: { title: string; desc: string };
        cases: { title: string; desc: string };
        documents: { title: string; desc: string };
        profile: { title: string; desc: string };
      };
    };
  };
  switcher: {
    accountBtn: string;
    signInBtn: string;
    workspacesLabel: string;
    communityWorkspace: string;
    organisationWorkspace: string;
    providerWorkspace: string;
    accountSettings: string;
    logout: string;
  };
  settings: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    profileTab: string;
    orgTab: string;
    statusSection: string;
    emailVerifiedLabel: string;
    verified: string;
    unverified: string;
    saveBtn: string;
    saving: string;
    savedMsg: string;
    resetPasswordBtn: string;
    workspacesSection: string;
    switchToBtn: string;
    currentBadge: string;
  };
  protectedRoute: {
    signInRequiredTitle: string;
    signInRequiredDesc: string;
    signInBtn: string;
    unauthorisedTitle: string;
    unauthorisedDesc: string;
    goToWorkspaceBtn: string;
  };
}

export const AUTH_TRANSLATIONS: Record<Language, AuthTranslationPack> = {
  EN: {
    devModeNotice:
      'Local preview mode active (Supabase env vars not set) — accounts are stored in your browser with salted SHA-256 hashes.',
    welcome: {
      eyebrow: 'LEGAL DOCUMENTATION ECOSYSTEM',
      heading: 'Legal documentation, simplified.',
      subtitle:
        'Your gateway to accessible legal documentation and professional services.',
      chooseHeading: 'Welcome to Juridica',
      chooseSubtitle: 'Choose how you would like to use our platform.',
      community: {
        badge: 'Personal access',
        title: 'Community Portal',
        desc: 'For individuals, families, students and members of the public seeking documentation assistance.',
        cta: 'CONTINUE TO COMMUNITY',
      },
      business: {
        badge: 'Professional access',
        title: 'Business Portal',
        desc: 'For organisations, companies, firms and independent professional service providers.',
        cta: 'CONTINUE TO BUSINESS',
      },
      alreadyAccount: 'Already have an account?',
      signInLink: 'Sign in.',
      exploreGuidesLink: 'Browse free immigration guides first',
    },
    businessRole: {
      eyebrow: 'BUSINESS PORTAL',
      heading: 'Choose your business profile',
      subtitle: 'Tell us how you intend to use Juridica.AI.',
      org: {
        badge: 'Organisations & employers',
        title: 'Organisation / Company',
        desc: 'For businesses, institutions, employers and organisations requiring documentation management.',
        cta: 'REGISTER AN ORGANISATION',
      },
      provider: {
        badge: 'Legal & immigration specialists',
        title: 'Firm / Independent Agent',
        desc: 'For professional service providers, legal firms, immigration consultants and documentation agencies.',
        cta: 'REGISTER AS A PROVIDER',
      },
      backToWelcome: 'Back to portal selection',
    },
    fields: {
      fullName: 'Full name',
      email: 'Email address',
      phone: 'Phone number',
      countryOfResidence: 'Country of residence',
      password: 'Password',
      confirmPassword: 'Confirm password',
      organisationName: 'Organisation name',
      organisationType: 'Organisation type',
      countryOfRegistration: 'Country of registration',
      registrationNumber: 'Registration number',
      registrationNumberOptional: 'optional / where applicable',
      businessEmail: 'Business email',
      contactNumber: 'Contact number',
      address: 'Physical or registered address',
      adminFullName: "Administrator's full name",
      adminEmail: "Administrator's email",
      firmOrFullName: 'Full name or firm name',
      professionalCategory: 'Professional category',
      countryOfOperation: 'Country of operation',
      businessAddress: 'Business address',
      businessAddressOptional: 'where applicable',
      registrationDetails: 'Professional registration details',
      registrationDetailsOptional: 'where applicable',
      acceptTerms: 'I accept the Terms and Conditions',
      acceptPrivacy: 'I accept the Privacy Policy',
      optionalTag: 'Optional',
      verificationCode: 'Verification code',
      newPassword: 'New password',
    },
    orgTypes: [
      'Private Company',
      'Non-Profit / NGO',
      'Educational Institution',
      'Employer / Corporate',
      'Community Association',
      'Other',
    ],
    providerCategories: [
      'Immigration Law Firm',
      'Independent Immigration Attorney',
      'Registered Immigration Consultant',
      'Documentation Agency',
      'Legal Aid / Pro Bono Practice',
      'Sworn Translator / Notary',
    ],
    countries: [
      'South Africa',
      'Mozambique',
      'Eswatini',
      'Lesotho',
      'Zimbabwe',
      'Other',
    ],
    passwordStrength: {
      label: 'Strength',
      levels: ['', 'Weak', 'Fair', 'Good', 'Strong'],
      hint: 'Use at least 8 characters with uppercase, lowercase, and a number.',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    validation: {
      required: 'Please fill in all required fields.',
      invalidEmail: 'Please enter a valid email address.',
      weakPassword: 'Password must be at least 8 characters.',
      passwordMismatch: 'Passwords do not match.',
      acceptPolicies: 'Please accept the Terms and Conditions and Privacy Policy.',
    },
    communityReg: {
      eyebrow: 'COMMUNITY PORTAL',
      heading: 'Create your Community account',
      subtitle:
        'Access your personal documentation workspace, checklists, and guided tools.',
      submit: 'Create Community Account',
      submitting: 'Creating account...',
      haveAccount: 'Already have an account?',
      signIn: 'Sign in',
      forgotPassword: 'Forgot password?',
    },
    orgReg: {
      eyebrow: 'ORGANISATION / COMPANY',
      heading: 'Register an Organisation',
      subtitle:
        'Set up a shared workspace for your company, institution, or employer team.',
      orgSection: 'Organisation details',
      adminSection: 'Administrator account',
      submit: 'Register Organisation',
      submitting: 'Registering...',
    },
    providerReg: {
      eyebrow: 'FIRM / INDEPENDENT AGENT',
      heading: 'Register as a Provider',
      subtitle:
        'Create your professional account first. Credential verification runs separately.',
      separationNote:
        'You can sign in immediately after verifying your email. Your workspace will show a "Pending verification" badge until credentials are reviewed.',
      submit: 'Create Provider Account',
      submitting: 'Creating account...',
    },
    login: {
      eyebrow: 'SHARED SIGN IN',
      heading: 'Sign in to Jurídica.AI',
      subtitle:
        'One account for Community, Organisation, and Service Provider workspaces.',
      submit: 'Sign In',
      submitting: 'Signing in...',
      forgotPassword: 'Forgot password?',
      noAccount: 'New to Jurídica.AI?',
      createAccount: 'Choose a portal',
      verifyNowBtn: 'Verify email address',
    },
    verifyEmail: {
      eyebrow: 'EMAIL VERIFICATION',
      heading: 'Verify your email',
      subtitle:
        'We sent a verification confirmation to your email address. Confirm your email to activate your workspace.',
      devHint: 'Dev preview verification code:',
      verifyBtn: 'Verify & Continue',
      verifying: 'Verifying...',
      backToLogin: 'Back to Sign In',
      successTitle: 'Email verified!',
    },
    forgotPassword: {
      eyebrow: 'PASSWORD RECOVERY',
      heading: 'Recover your password',
      subtitle:
        'Enter the email linked to your account and we will send recovery instructions.',
      sendBtn: 'Send Recovery Instructions',
      sending: 'Sending...',
      resetHeading: 'Set a new password',
      resetSubtitle: 'Enter your reset code and choose a strong new password.',
      devResetHint: 'Dev preview reset code:',
      resetBtn: 'Update Password',
      resetting: 'Updating...',
      resetSuccess: 'Your password has been updated. You can now sign in.',
      backToLogin: 'Back to Sign In',
    },
    dashboards: {
      comingSoon: 'Coming soon',
      manageAccount: 'Manage account',
      manageWorkspace: 'Manage workspace',
      openNavigator: 'Open Navigator',
      pendingVerificationBanner:
        'Your professional credentials are pending verification. You can explore your workspace while verification is reviewed.',
      pendingVerificationBadge: 'Pending verification',
      verifiedBadge: 'Verified',
      accountStatusLabel: 'Account status',
      statusValues: {
        active: 'Active',
        pending: 'Pending',
        suspended: 'Suspended',
      },
      quickResourcesTitle: 'Available right now',
      community: {
        workspaceLabel: 'Community workspace',
        welcomePrefix: 'Welcome,',
        subtitle: 'Your personal documentation space.',
        prompt: 'What documentation do you need?',
        cards: {
          documents: {
            title: 'Documents',
            desc: 'Store, organise, and track your personal immigration files.',
          },
          requests: {
            title: 'My requests',
            desc: 'Follow up on submitted document assistance requests.',
          },
          assistant: {
            title: 'AI assistant',
            desc: 'Ask cross-border questions in EN, PT, or ZU via our Navigator.',
          },
          profile: {
            title: 'My profile',
            desc: 'Update your contact details, country, and language preferences.',
          },
        },
      },
      organisation: {
        workspaceLabel: 'Organisation workspace',
        heading: 'Organisation overview',
        subtitle: "Manage your organisation's workspace.",
        cards: {
          members: {
            title: 'Members',
            desc: 'Invite staff and manage role-based workspace permissions.',
          },
          documents: {
            title: 'Documents',
            desc: 'Centralise employee and institutional documentation packs.',
          },
          requests: {
            title: 'Requests',
            desc: 'Track active filings, renewals, and compliance deadlines.',
          },
          settings: {
            title: 'Settings',
            desc: 'Update organisation details, registration info, and account settings.',
          },
        },
      },
      provider: {
        workspaceLabel: 'Professional workspace',
        heading: 'Your workspace',
        subtitle: 'Manage your professional account.',
        cards: {
          clients: {
            title: 'Clients',
            desc: 'Onboard and organise client documentation profiles.',
          },
          cases: {
            title: 'Cases',
            desc: 'Track visa, passport, PR, and appeal milestones.',
          },
          documents: {
            title: 'Documents',
            desc: 'Review client checklists and supporting document packs.',
          },
          profile: {
            title: 'Profile',
            desc: 'Manage your credentials, contact info, and verification status.',
          },
        },
      },
    },
    switcher: {
      accountBtn: 'Account',
      signInBtn: 'Sign In',
      workspacesLabel: 'Authorised workspaces',
      communityWorkspace: 'Community workspace',
      organisationWorkspace: 'Organisation workspace',
      providerWorkspace: 'Professional workspace',
      accountSettings: 'Account settings',
      logout: 'Logout',
    },
    settings: {
      eyebrow: 'ACCOUNT & WORKSPACE',
      heading: 'Account settings',
      subtitle: 'Manage your personal profile, verification status, and workspaces.',
      profileTab: 'Personal Profile',
      orgTab: 'Organisation Settings',
      statusSection: 'Account & Verification',
      emailVerifiedLabel: 'Email verification',
      verified: 'Verified',
      unverified: 'Pending',
      saveBtn: 'Save Changes',
      saving: 'Saving...',
      savedMsg: 'Changes saved successfully.',
      resetPasswordBtn: 'Reset password',
      workspacesSection: 'Your authorised workspaces',
      switchToBtn: 'Switch',
      currentBadge: 'Active',
    },
    protectedRoute: {
      signInRequiredTitle: 'Sign in required',
      signInRequiredDesc: 'Please sign in to access this Jurídica.AI workspace.',
      signInBtn: 'Go to Sign In',
      unauthorisedTitle: 'Workspace restricted',
      unauthorisedDesc:
        'Your current account does not have permission to access this workspace.',
      goToWorkspaceBtn: 'Return to my workspace',
    },
  },

  PT: {
    devModeNotice:
      'Modo de pré-visualização local ativo (variáveis Supabase ausentes) — as contas ficam guardadas no navegador com hash SHA-256.',
    welcome: {
      eyebrow: 'ECOSSISTEMA DE DOCUMENTAÇÃO LEGAL',
      heading: 'Documentação legal, simplificada.',
      subtitle:
        'O seu acesso a documentação legal acessível e serviços profissionais.',
      chooseHeading: 'Bem-vindo à Juridica',
      chooseSubtitle: 'Escolha como pretende utilizar a nossa plataforma.',
      community: {
        badge: 'Acesso pessoal',
        title: 'Portal Comunitário',
        desc: 'Para indivíduos, famílias, estudantes e público em geral que procuram apoio documental.',
        cta: 'CONTINUAR PARA COMUNIDADE',
      },
      business: {
        badge: 'Acesso profissional',
        title: 'Portal Empresarial',
        desc: 'Para organizações, empresas, escritórios e prestadores de serviços independentes.',
        cta: 'CONTINUAR PARA EMPRESAS',
      },
      alreadyAccount: 'Já tem uma conta?',
      signInLink: 'Iniciar sessão.',
      exploreGuidesLink: 'Explorar primeiro os guias gratuitos',
    },
    businessRole: {
      eyebrow: 'PORTAL EMPRESARIAL',
      heading: 'Escolha o seu perfil empresarial',
      subtitle: 'Diga-nos como pretende utilizar a Juridica.AI.',
      org: {
        badge: 'Organizações e empregadores',
        title: 'Organização / Empresa',
        desc: 'Para empresas, instituições, empregadores e organizações que gerem documentação.',
        cta: 'REGISTAR UMA ORGANIZAÇÃO',
      },
      provider: {
        badge: 'Especialistas jurídicos e de imigração',
        title: 'Escritório / Agente Independente',
        desc: 'Para prestadores de serviços, sociedades de advogados, consultores de imigração e agências.',
        cta: 'REGISTAR COMO PRESTADOR',
      },
      backToWelcome: 'Voltar à seleção de portal',
    },
    fields: {
      fullName: 'Nome completo',
      email: 'Endereço de e-mail',
      phone: 'Número de telefone',
      countryOfResidence: 'País de residência',
      password: 'Palavra-passe',
      confirmPassword: 'Confirmar palavra-passe',
      organisationName: 'Nome da organização',
      organisationType: 'Tipo de organização',
      countryOfRegistration: 'País de registo',
      registrationNumber: 'Número de registo',
      registrationNumberOptional: 'opcional / quando aplicável',
      businessEmail: 'E-mail empresarial',
      contactNumber: 'Número de contacto',
      address: 'Morada física ou registada',
      adminFullName: 'Nome completo do administrador',
      adminEmail: 'E-mail do administrador',
      firmOrFullName: 'Nome completo ou nome do escritório',
      professionalCategory: 'Categoria profissional',
      countryOfOperation: 'País de atuação',
      businessAddress: 'Endereço comercial',
      businessAddressOptional: 'quando aplicável',
      registrationDetails: 'Detalhes de registo profissional',
      registrationDetailsOptional: 'quando aplicável',
      acceptTerms: 'Aceito os Termos e Condições',
      acceptPrivacy: 'Aceito a Política de Privacidade',
      optionalTag: 'Opcional',
      verificationCode: 'Código de verificação',
      newPassword: 'Nova palavra-passe',
    },
    orgTypes: [
      'Empresa Privada',
      'Organização Sem Fins Lucrativos / ONG',
      'Instituição de Ensino',
      'Empregador / Corporação',
      'Associação Comunitária',
      'Outro',
    ],
    providerCategories: [
      'Escritório de Imigração',
      'Advogado de Imigração Independente',
      'Consultor de Imigração Registado',
      'Agência de Documentação',
      'Apoio Legal / Pro Bono',
      'Tradutor Ajuramentado / Notário',
    ],
    countries: [
      'África do Sul',
      'Moçambique',
      'Essuatíni',
      'Lesoto',
      'Zimbábue',
      'Outro',
    ],
    passwordStrength: {
      label: 'Força',
      levels: ['', 'Fraca', 'Razoável', 'Boa', 'Forte'],
      hint: 'Use pelo menos 8 caracteres com maiúscula, minúscula e número.',
      showPassword: 'Mostrar palavra-passe',
      hidePassword: 'Ocultar palavra-passe',
    },
    validation: {
      required: 'Por favor, preencha todos os campos obrigatórios.',
      invalidEmail: 'Por favor, introduza um e-mail válido.',
      weakPassword: 'A palavra-passe deve ter pelo menos 8 caracteres.',
      passwordMismatch: 'As palavras-passe não coincidem.',
      acceptPolicies: 'Aceite os Termos e Condições e a Política de Privacidade.',
    },
    communityReg: {
      eyebrow: 'PORTAL COMUNITÁRIO',
      heading: 'Crie a sua conta Comunitária',
      subtitle:
        'Aceda ao seu espaço pessoal de documentação, listas e ferramentas guiadas.',
      submit: 'Criar Conta Comunitária',
      submitting: 'A criar conta...',
      haveAccount: 'Já tem uma conta?',
      signIn: 'Iniciar sessão',
      forgotPassword: 'Esqueceu a palavra-passe?',
    },
    orgReg: {
      eyebrow: 'ORGANIZAÇÃO / EMPRESA',
      heading: 'Registar uma Organização',
      subtitle:
        'Configure um espaço partilhado para a sua empresa, instituição ou equipa.',
      orgSection: 'Dados da organização',
      adminSection: 'Conta de administrador',
      submit: 'Registar Organização',
      submitting: 'A registar...',
    },
    providerReg: {
      eyebrow: 'ESCRITÓRIO / AGENTE INDEPENDENTE',
      heading: 'Registar como Prestador',
      subtitle:
        'Crie primeiro a sua conta profissional. A verificação das credenciais ocorre em separado.',
      separationNote:
        'Pode iniciar sessão imediatamente após verificar o e-mail. O painel mostrará o selo "Verificação pendente" até à revisão das credenciais.',
      submit: 'Criar Conta Profissional',
      submitting: 'A criar conta...',
    },
    login: {
      eyebrow: 'INÍCIO DE SESSÃO PARTILHADO',
      heading: 'Entrar na Jurídica.AI',
      subtitle:
        'Uma só conta para os espaços Comunitário, Organização e Prestador de Serviços.',
      submit: 'Entrar',
      submitting: 'A entrar...',
      forgotPassword: 'Esqueceu a palavra-passe?',
      noAccount: 'Novo na Jurídica.AI?',
      createAccount: 'Escolher um portal',
      verifyNowBtn: 'Verificar e-mail',
    },
    verifyEmail: {
      eyebrow: 'VERIFICAÇÃO DE E-MAIL',
      heading: 'Verifique o seu e-mail',
      subtitle:
        'Enviámos uma confirmação para o seu e-mail. Confirme-o para ativar o seu espaço.',
      devHint: 'Código de verificação (modo dev):',
      verifyBtn: 'Verificar e Continuar',
      verifying: 'A verificar...',
      backToLogin: 'Voltar ao Login',
      successTitle: 'E-mail verificado!',
    },
    forgotPassword: {
      eyebrow: 'RECUPERAÇÃO DE PALAVRA-PASSE',
      heading: 'Recuperar palavra-passe',
      subtitle:
        'Introduza o e-mail da sua conta para receber instruções de recuperação.',
      sendBtn: 'Enviar Instruções',
      sending: 'A enviar...',
      resetHeading: 'Definir nova palavra-passe',
      resetSubtitle:
        'Introduza o código de recuperação e escolha uma nova palavra-passe forte.',
      devResetHint: 'Código de recuperação (modo dev):',
      resetBtn: 'Atualizar Palavra-passe',
      resetting: 'A atualizar...',
      resetSuccess:
        'A sua palavra-passe foi atualizada. Já pode iniciar sessão.',
      backToLogin: 'Voltar ao Login',
    },
    dashboards: {
      comingSoon: 'Em breve',
      manageAccount: 'Gerir conta',
      manageWorkspace: 'Gerir espaço',
      openNavigator: 'Abrir Navegador',
      pendingVerificationBanner:
        'As suas credenciais profissionais estão com verificação pendente. Pode explorar o seu espaço enquanto aguarda revisão.',
      pendingVerificationBadge: 'Verificação pendente',
      verifiedBadge: 'Verificado',
      accountStatusLabel: 'Estado da conta',
      statusValues: {
        active: 'Ativa',
        pending: 'Pendente',
        suspended: 'Suspensa',
      },
      quickResourcesTitle: 'Disponível agora',
      community: {
        workspaceLabel: 'Espaço comunitário',
        welcomePrefix: 'Bem-vindo,',
        subtitle: 'O seu espaço pessoal de documentação.',
        prompt: 'De que documentação precisa?',
        cards: {
          documents: {
            title: 'Documentos',
            desc: 'Guarde, organize e acompanhe os seus processos pessoais.',
          },
          requests: {
            title: 'Meus pedidos',
            desc: 'Acompanhe os pedidos de apoio documental submetidos.',
          },
          assistant: {
            title: 'Assistente IA',
            desc: 'Faça perguntas em EN, PT ou ZU através do Navegador.',
          },
          profile: {
            title: 'Meu perfil',
            desc: 'Atualize contactos, país e preferências de idioma.',
          },
        },
      },
      organisation: {
        workspaceLabel: 'Espaço da organização',
        heading: 'Visão geral da organização',
        subtitle: 'Gira o espaço da sua organização.',
        cards: {
          members: {
            title: 'Membros',
            desc: 'Convide colaboradores e defina permissões.',
          },
          documents: {
            title: 'Documentos',
            desc: 'Centralize dossiês da instituição e colaboradores.',
          },
          requests: {
            title: 'Pedidos',
            desc: 'Acompanhe submissões, renovações e prazos.',
          },
          settings: {
            title: 'Definições',
            desc: 'Atualize os dados da organização e da conta.',
          },
        },
      },
      provider: {
        workspaceLabel: 'Espaço profissional',
        heading: 'O seu espaço',
        subtitle: 'Gira a sua conta profissional.',
        cards: {
          clients: {
            title: 'Clientes',
            desc: 'Organize os perfis documentais dos seus clientes.',
          },
          cases: {
            title: 'Processos',
            desc: 'Acompanhe vistos, passaportes, RP e recursos.',
          },
          documents: {
            title: 'Documentos',
            desc: 'Reveja listas e pacotes de documentos de apoio.',
          },
          profile: {
            title: 'Perfil',
            desc: 'Gira credenciais, contactos e estado de verificação.',
          },
        },
      },
    },
    switcher: {
      accountBtn: 'Conta',
      signInBtn: 'Entrar',
      workspacesLabel: 'Espaços autorizados',
      communityWorkspace: 'Espaço comunitário',
      organisationWorkspace: 'Espaço da organização',
      providerWorkspace: 'Espaço profissional',
      accountSettings: 'Definições da conta',
      logout: 'Terminar sessão',
    },
    settings: {
      eyebrow: 'CONTA E ESPAÇO',
      heading: 'Definições da conta',
      subtitle: 'Gira o seu perfil pessoal, verificação e espaços autorizados.',
      profileTab: 'Perfil Pessoal',
      orgTab: 'Definições da Organização',
      statusSection: 'Conta e Verificação',
      emailVerifiedLabel: 'Verificação de e-mail',
      verified: 'Verificado',
      unverified: 'Pendente',
      saveBtn: 'Guardar Alterações',
      saving: 'A guardar...',
      savedMsg: 'Alterações guardadas com sucesso.',
      resetPasswordBtn: 'Redefinir palavra-passe',
      workspacesSection: 'Os seus espaços autorizados',
      switchToBtn: 'Mudar',
      currentBadge: 'Ativo',
    },
    protectedRoute: {
      signInRequiredTitle: 'Início de sessão necessário',
      signInRequiredDesc:
        'Inicie sessão para aceder a este espaço da Jurídica.AI.',
      signInBtn: 'Ir para o Login',
      unauthorisedTitle: 'Espaço restrito',
      unauthorisedDesc:
        'A sua conta atual não tem permissão para aceder a este espaço.',
      goToWorkspaceBtn: 'Voltar ao meu espaço',
    },
  },

  ZU: {
    devModeNotice:
      'Indlela yokuhlola yangakini iyasebenza (i-Supabase ayikaxhunywa) — ama-akhawunti agcinwa kusiphequluli nge-SHA-256 hash.',
    welcome: {
      eyebrow: 'UHLELO LWEMIBHALO YOMTHETHO',
      heading: 'Imibhalo yomthetho, yenziwe yaba lula.',
      subtitle:
        'Indlela yakho yokuthola imibhalo yomthetho nezinsizakalo zochwepheshe kalula.',
      chooseHeading: 'Uyemukelwa ku-Juridica',
      chooseSubtitle: 'Khetha ukuthi ufisa ukuyisebenzisa kanjani inkundla yethu.',
      community: {
        badge: 'Ukufinyelela komuntu siqu',
        title: 'Ingosi Yomphakathi',
        desc: 'Eyabantu ngabanye, imindeni, abafundi namalungu omphakathi afuna usizo lwemibhalo.',
        cta: 'QHUBEKA NOMPHAKATHI',
      },
      business: {
        badge: 'Ukufinyelela kochwepheshe',
        title: 'Ingosi Yebhizinisi',
        desc: 'Eyezinhlangano, izinkampani, amafemu nabahlinzeki bezinsizakalo abazimele.',
        cta: 'QHUBEKA NEBHIZINISI',
      },
      alreadyAccount: 'Usuvele unayo i-akhawunti?',
      signInLink: 'Ngena.',
      exploreGuidesLink: 'Buka imihlahlandlela yamahhala kuqala',
    },
    businessRole: {
      eyebrow: 'INGOSI YEBHIZINISI',
      heading: 'Khetha iphrofayili yakho yebhizinisi',
      subtitle: 'Sitshele ukuthi uhlose ukuyisebenzisa kanjani i-Juridica.AI.',
      org: {
        badge: 'Izinhlangano nabaqashi',
        title: 'Inhlangano / Inkampani',
        desc: 'Eyezinkampani, izikhungo, abaqashi nezinhlangano ezidinga ukuphathwa kwemibhalo.',
        cta: 'BHALISA INHLANGANO',
      },
      provider: {
        badge: 'Ochwepheshe bezomthetho nokufika',
        title: 'Ifemu / Umsizi Ozimele',
        desc: 'Eyabahlinzeki bezinsizakalo, amafemu ezomthetho, abeluleki bezokufika nama-ejensi.',
        cta: 'BHALISA NJENGOMHLINZEKI',
      },
      backToWelcome: 'Buyela ekukhetheni ingosi',
    },
    fields: {
      fullName: 'Igama eligcwele',
      email: 'Ikheli le-imeyili',
      phone: 'Inombolo yocingo',
      countryOfResidence: 'Izwe ohlala kulo',
      password: 'Iphasiwedi',
      confirmPassword: 'Qinisekisa iphasiwedi',
      organisationName: 'Igama lenhlangano',
      organisationType: 'Uhlobo lwenhlangano',
      countryOfRegistration: 'Izwe lokubhalisa',
      registrationNumber: 'Inombolo yokubhalisa',
      registrationNumberOptional: 'uma ikhona / ongayishiya',
      businessEmail: 'I-imeyili yebhizinisi',
      contactNumber: 'Inombolo yokuxhumana',
      address: 'Ikheli lebhizinisi',
      adminFullName: 'Igama eligcwele lomphathi',
      adminEmail: 'I-imeyili yomphathi',
      firmOrFullName: 'Igama eligcwele noma igama lefemu',
      professionalCategory: 'Umkhakha wochwepheshe',
      countryOfOperation: 'Izwe osebenza kulo',
      businessAddress: 'Ikheli lebhizinisi',
      businessAddressOptional: 'uma likhona',
      registrationDetails: 'Imininingwane yokubhalisa kochwepheshe',
      registrationDetailsOptional: 'uma ikhona',
      acceptTerms: 'Ngiyayamukela Imigomo Nemibandela',
      acceptPrivacy: 'Ngiyayamukela Inqubomgomo Yobumfihlo',
      optionalTag: 'Ongayishiya',
      verificationCode: 'Ikhodi yokuqinisekisa',
      newPassword: 'Iphasiwedi entsha',
    },
    orgTypes: [
      'Inkampani Yangasese',
      'Inhlangano Engenzi Nzuzo / NGO',
      'Isikhungo Semfundo',
      'Umqashi / Inkampani Enkulu',
      'Inhlangano Yomphakathi',
      'Okunye',
    ],
    providerCategories: [
      'Ifemu Yezokufika',
      'Ummeli Wezokufika Ozimele',
      'Umeluleki Wezokufika Obhalisiwe',
      'I-Ejensi Yemibhalo',
      'Usizo Lwezomthetho / Pro Bono',
      'Umhumushi / Notary',
    ],
    countries: [
      'INingizimu Afrika',
      'IMozambique',
      'Eswatini',
      'Lesotho',
      'Zimbabwe',
      'Okunye',
    ],
    passwordStrength: {
      label: 'Amandla',
      levels: ['', 'Ibuthakathaka', 'Ilingene', 'Inhle', 'Iqinile'],
      hint: 'Sebenzisa okungenani izinhlamvu eziyi-8 ezine-uppercase, lowercase nenombolo.',
      showPassword: 'Veza iphasiwedi',
      hidePassword: 'Fihla iphasiwedi',
    },
    validation: {
      required: 'Sicela ugcwalise zonke izinkala ezidingekayo.',
      invalidEmail: 'Sicela ufake ikheli le-imeyili elisebenzayo.',
      weakPassword: 'Iphasiwedi kumele ibe nezinhlamvu eziyi-8 noma ngaphezulu.',
      passwordMismatch: 'Amaphasiwedi awafani.',
      acceptPolicies: 'Sicela wamukele Imigomo Nemibandela neNqubomgomo Yobumfihlo.',
    },
    communityReg: {
      eyebrow: 'INGOSI YOMPHAKATHI',
      heading: 'Dala i-akhawunti yakho Yomphakathi',
      subtitle:
        'Finyelela endaweni yakho yemibhalo, izinhlu namathuluzi aqondisayo.',
      submit: 'Dala I-akhawunti Yomphakathi',
      submitting: 'Kuyadalwa...',
      haveAccount: 'Usuvele unayo i-akhawunti?',
      signIn: 'Ngena',
      forgotPassword: 'Ukhohlwe iphasiwedi?',
    },
    orgReg: {
      eyebrow: 'INHLANGANO / INKAMPANI',
      heading: 'Bhalisa Inhlangano',
      subtitle:
        'Hlela indawo yokusebenza ehlanganyelwe yenkampani noma ithimba lakho.',
      orgSection: 'Imininingwane yenhlangano',
      adminSection: 'I-akhawunti yomphathi',
      submit: 'Bhalisa Inhlangano',
      submitting: 'Kuyabhaliswa...',
    },
    providerReg: {
      eyebrow: 'IFEMU / UMSIZI OZIMELE',
      heading: 'Bhalisa njengomhlinzeki',
      subtitle:
        'Dala i-akhawunti yakho kuqala. Ukuqinisekiswa kwezitifiketi kwenziwa ngokuhlukile.',
      separationNote:
        'Ungangena ngokushesha ngemva kokuqinisekisa i-imeyili. Indawo yakho izobonisa ibheji elithi "Ilinde ukuqinisekiswa" kuze kuhlolwe imininingwane.',
      submit: 'Dala I-akhawunti Yochwepheshe',
      submitting: 'Kuyadalwa...',
    },
    login: {
      eyebrow: 'UKUNGENA OKUHLANGANYELWE',
      heading: 'Ngena ku-Jurídica.AI',
      subtitle:
        'I-akhawunti eyodwa yezindawo Zomphakathi, Inhlangano, noMsebenzi Wochwepheshe.',
      submit: 'Ngena',
      submitting: 'Kuyangena...',
      forgotPassword: 'Ukhohlwe iphasiwedi?',
      noAccount: 'Umusha ku-Jurídica.AI?',
      createAccount: 'Khetha ingosi',
      verifyNowBtn: 'Qinisekisa i-imeyili',
    },
    verifyEmail: {
      eyebrow: 'UKUQINISEKISA I-IMEYILI',
      heading: 'Qinisekisa i-imeyili yakho',
      subtitle:
        'Sithumele isiqinisekiso ku-imeyili yakho. Yiqinisekise ukuze uvule indawo yakho.',
      devHint: 'Ikhodi yokuhlola (dev):',
      verifyBtn: 'Qinisekisa & Qhubeka',
      verifying: 'Kuyaqinisekiswa...',
      backToLogin: 'Buyela Ekungeneni',
      successTitle: 'I-imeyili iqinisekisiwe!',
    },
    forgotPassword: {
      eyebrow: 'UKUBUYISA IPHASIWEDI',
      heading: 'Buyisa iphasiwedi yakho',
      subtitle:
        'Faka i-imeyili ye-akhawunti yakho ukuze uthole iziqondiso zokubuyisa.',
      sendBtn: 'Thumela Iziqondiso',
      sending: 'Kuyathunyelwa...',
      resetHeading: 'Setha iphasiwedi entsha',
      resetSubtitle:
        'Faka ikhodi yokubuyisa bese ukhetha iphasiwedi entsha eqinile.',
      devResetHint: 'Ikhodi yokubuyisa (dev):',
      resetBtn: 'Buyekeza Iphasiwedi',
      resetting: 'Kuyabuyekezwa...',
      resetSuccess: 'Iphasiwedi yakho ibuyekeziwe. Manje usungangena.',
      backToLogin: 'Buyela Ekungeneni',
    },
    dashboards: {
      comingSoon: 'Kuyeza maduze',
      manageAccount: 'Phatha i-akhawunti',
      manageWorkspace: 'Phatha indawo',
      openNavigator: 'Vula Umqondisi',
      pendingVerificationBanner:
        'Imininingwane yakho yochwepheshe isalinde ukuqinisekiswa. Ungahlola indawo yakho ngesikhathi isahlolwa.',
      pendingVerificationBadge: 'Ilinde ukuqinisekiswa',
      verifiedBadge: 'Kuqinisekisiwe',
      accountStatusLabel: 'Isimo se-akhawunti',
      statusValues: {
        active: 'Iyasebenza',
        pending: 'Ilindile',
        suspended: 'Imisiwe',
      },
      quickResourcesTitle: 'Kutholakala manje',
      community: {
        workspaceLabel: 'Indawo yomphakathi',
        welcomePrefix: 'Uyemukelwa,',
        subtitle: 'Indawo yakho yemibhalo yomuntu siqu.',
        prompt: 'Yimiphi imibhalo oyidingayo?',
        cards: {
          documents: {
            title: 'Imibhalo',
            desc: 'Gcina futhi ulandele amafayela akho okufika.',
          },
          requests: {
            title: 'Izicelo zami',
            desc: 'Landela izicelo zosizo lwemibhalo ozithumele.',
          },
          assistant: {
            title: 'Umsizi we-AI',
            desc: 'Buza imibuzo nge-EN, PT, noma ZU kuMqondisi.',
          },
          profile: {
            title: 'Iphrofayili yami',
            desc: 'Buyekeza imininingwane yokuxhumana nolimi.',
          },
        },
      },
      organisation: {
        workspaceLabel: 'Indawo yenhlangano',
        heading: 'Ukubuka konke kwenhlangano',
        subtitle: 'Phatha indawo yenhlangano yakho.',
        cards: {
          members: {
            title: 'Amalungu',
            desc: 'Mema abasebenzi futhi ulawule izimvume.',
          },
          documents: {
            title: 'Imibhalo',
            desc: 'Hlanganisa imibhalo yenhlangano nabasebenzi.',
          },
          requests: {
            title: 'Izicelo',
            desc: 'Landela izicelo, ukuvuselela neminquamulajuqu.',
          },
          settings: {
            title: 'Izilungiselelo',
            desc: 'Buyekeza imininingwane yenhlangano ne-akhawunti.',
          },
        },
      },
      provider: {
        workspaceLabel: 'Indawo yochwepheshe',
        heading: 'Indawo yakho',
        subtitle: 'Phatha i-akhawunti yakho yochwepheshe.',
        cards: {
          clients: {
            title: 'Amakhasimende',
            desc: 'Hlela amaphrofayili emibhalo amakhasimende.',
          },
          cases: {
            title: 'Amacala / Izicelo',
            desc: 'Landela ama-visa, amapasipoti, ne-PR.',
          },
          documents: {
            title: 'Imibhalo',
            desc: 'Hlola izinhlu namaphakethe emibhalo.',
          },
          profile: {
            title: 'Iphrofayili',
            desc: 'Phatha imininingwane yakho nesimo sokuqinisekiswa.',
          },
        },
      },
    },
    switcher: {
      accountBtn: 'I-akhawunti',
      signInBtn: 'Ngena',
      workspacesLabel: 'Izindawo ezigunyaziwe',
      communityWorkspace: 'Indawo yomphakathi',
      organisationWorkspace: 'Indawo yenhlangano',
      providerWorkspace: 'Indawo yochwepheshe',
      accountSettings: 'Izilungiselelo ze-akhawunti',
      logout: 'Phuma',
    },
    settings: {
      eyebrow: 'I-AKHAWUNTI NENDAWO',
      heading: 'Izilungiselelo ze-akhawunti',
      subtitle: 'Phatha iphrofayili yakho, ukuqinisekiswa nezindawo ezivulekile.',
      profileTab: 'Iphrofayili Yakho',
      orgTab: 'Izilungiselelo Zenhlangano',
      statusSection: 'I-akhawunti Nokuqinisekiswa',
      emailVerifiedLabel: 'Ukuqinisekiswa kwe-imeyili',
      verified: 'Kuqinisekisiwe',
      unverified: 'Kulindile',
      saveBtn: 'Gcina Izinguquko',
      saving: 'Kuyagcinwa...',
      savedMsg: 'Izinguquko zigciniwe.',
      resetPasswordBtn: 'Buyisa iphasiwedi',
      workspacesSection: 'Izindawo zakho ezigunyaziwe',
      switchToBtn: 'Shintsha',
      currentBadge: 'Iyasebenza',
    },
    protectedRoute: {
      signInRequiredTitle: 'Kudingeka ungene',
      signInRequiredDesc:
        'Sicela ungene ukuze ufinyelele kule ndawo ye-Jurídica.AI.',
      signInBtn: 'Iya Ekungeneni',
      unauthorisedTitle: 'Indawo ivinjelwe',
      unauthorisedDesc:
        'I-akhawunti yakho ayinayo imvume yokungena kule ndawo.',
      goToWorkspaceBtn: 'Buyela endaweni yami',
    },
  },
};
