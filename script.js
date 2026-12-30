const SITE_CONFIG = {
  supportEmail: "support@budge-app.info",
  appStoreUrl: "https://apps.apple.com/ua/app/budget-expense-planner-orrin/id6760475262",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.orrin.app"
};

const translations = {
  en: {
    nav_home: "Home",
    nav_support: "Support",
    nav_privacy: "Privacy",
    nav_terms: "Terms",
    nav_deletion: "Account deletion",
    eyebrow: "Simple money management",
    hero_title: "Plan money together. Stay in control.",
    hero_text: "Orrin brings budgets, accounts, shared workspaces, analytics, and smart insights into one calm, easy-to-use app.",
    hero_support: "Get support",
    hero_features: "Explore features",
    preview_balance: "Available balance",
    preview_budget: "Monthly budget",
    preview_saved: "Saved this month",
    features_title: "Everything you need to understand your money",
    features_text: "Built for personal finances, couples, families, and small teams.",
    showcase_eyebrow: "Inside Orrin",
    showcase_title: "Your finances, clear at a glance",
    showcase_text: "Track balances, understand spending, and keep every workspace organized.",
    f1_title: "Flexible budgets",
    f1_text: "Plan spending by category, period, or workspace and adjust as life changes.",
    f2_title: "Shared workspaces",
    f2_text: "Manage household, personal, or work finances with controlled shared access.",
    f3_title: "Instant sync",
    f3_text: "Keep data consistent across your supported devices.",
    f4_title: "Accounts and goals",
    f4_text: "Track balances, savings goals, debts, and everyday transactions in one place.",
    f5_title: "Useful analytics",
    f5_text: "See where money goes and spot trends with clear reports.",
    f6_title: "Smart assistance",
    f6_text: "Use built-in intelligent tools to organize and understand your financial activity.",
    trust_title: "Your data, your choices",
    trust_text: "Orrin is designed to give you practical control over your information, account, and subscription.",
    trust_button: "Read the privacy policy",
    support_title: "Orrin Support",
    support_intro: "Find answers, troubleshoot common issues, or contact us directly.",
    contact_title: "Contact support",
    contact_text: "Describe the issue, the device you use, and your app version. Do not include passwords or full payment details.",
    contact_email_label: "Email",
    response_label: "Helpful details",
    response_text: "App version, device model, operating system version, screenshots, and steps to reproduce the problem.",
    faq_title: "Frequently asked questions",
    q1: "How do I restore a purchase?",
    a1: "Open Orrin, go to the subscription or paywall screen, and choose Restore Purchases. Use the same Apple Account or Google Account used for the original purchase.",
    q2: "How do I manage or cancel a subscription?",
    a2: "Manage or cancel Orrin through your Apple App Store or Google Play subscription settings. Billing, cancellations, and refunds are handled by the store where you purchased the subscription.",
    q3: "My data is not syncing. What should I check?",
    a3: "Confirm that your internet connection is working, you are signed in to the correct Orrin account, and all devices use the latest app version. Close and reopen the app after reconnecting.",
    q4: "How do shared workspaces work?",
    a4: "A workspace owner can invite other people and assign available access permissions. Changes made by authorized members are synchronized to the workspace.",
    q5: "How do I delete my account and data?",
    a5: "Use the account deletion option in Orrin settings when available. If you cannot access the app, email support from the address connected to your account and request deletion. We may ask you to verify ownership.",
    q6: "How can I report a bug?",
    a6: "Email support with a short description, your device model, operating system version, Orrin version, screenshots, and the steps that caused the issue.",
    q7: "Can support access my payment details?",
    a7: "No. Payment information is handled by Apple App Store or Google Play. Support may ask for a receipt or transaction identifier, but never for your password or full card number.",
    legal_note: "For privacy or account deletion requests, contact us using the support email shown on this page.",
    privacy_title: "Privacy Policy",
    privacy_updated: "Last updated: July 8, 2026",
    terms_title: "Terms of Use",
    terms_updated: "Last updated: July 8, 2026",
    footer_copy: "© 2026 Individual Entrepreneur Chernysh. All rights reserved."
  },
  es: {
    nav_home: "Inicio",
    nav_support: "Soporte",
    nav_privacy: "Privacidad",
    nav_terms: "Términos",
    nav_deletion: "Eliminar cuenta",
    eyebrow: "Gestión simple del dinero",
    hero_title: "Planifiquen su dinero juntos. Mantengan el control.",
    hero_text: "Orrin reúne presupuestos, cuentas, espacios compartidos, análisis e información inteligente en una sola aplicación clara y fácil de usar.",
    hero_support: "Obtener soporte",
    hero_features: "Ver funciones",
    preview_balance: "Saldo disponible",
    preview_budget: "Presupuesto mensual",
    preview_saved: "Ahorrado este mes",
    features_title: "Todo lo necesario para entender tu dinero",
    features_text: "Diseñado para finanzas personales, parejas, familias y equipos pequeños.",
    showcase_eyebrow: "Conoce Orrin",
    showcase_title: "Tus finanzas, claras de un vistazo",
    showcase_text: "Controla saldos, comprende tus gastos y mantén cada espacio organizado.",
    f1_title: "Presupuestos flexibles",
    f1_text: "Planifica gastos por categoría, periodo o espacio y ajústalos cuando cambien tus necesidades.",
    f2_title: "Espacios compartidos",
    f2_text: "Gestiona finanzas del hogar, personales o de trabajo con acceso compartido controlado.",
    f3_title: "Sincronización rápida",
    f3_text: "Mantén tus datos actualizados en tus dispositivos compatibles.",
    f4_title: "Cuentas y metas",
    f4_text: "Controla saldos, metas de ahorro, deudas y transacciones diarias en un solo lugar.",
    f5_title: "Análisis útiles",
    f5_text: "Descubre adónde va tu dinero e identifica tendencias con informes claros.",
    f6_title: "Asistencia inteligente",
    f6_text: "Usa herramientas inteligentes integradas para organizar y comprender tu actividad financiera.",
    trust_title: "Tus datos, tus decisiones",
    trust_text: "Orrin está diseñado para darte control práctico sobre tu información, cuenta y suscripción.",
    trust_button: "Leer la política de privacidad",
    support_title: "Soporte de Orrin",
    support_intro: "Encuentra respuestas, soluciona problemas comunes o contáctanos directamente.",
    contact_title: "Contactar al soporte",
    contact_text: "Describe el problema, el dispositivo que usas y la versión de la app. No incluyas contraseñas ni datos completos de pago.",
    contact_email_label: "Correo electrónico",
    response_label: "Información útil",
    response_text: "Versión de la app, modelo del dispositivo, versión del sistema operativo, capturas y pasos para reproducir el problema.",
    faq_title: "Preguntas frecuentes",
    q1: "¿Cómo restauro una compra?",
    a1: "Abre Orrin, entra en la pantalla de suscripción o pago y selecciona Restaurar compras. Usa la misma cuenta de Apple o Google utilizada para la compra original.",
    q2: "¿Cómo administro o cancelo una suscripción?",
    a2: "Administra o cancela Orrin desde la configuración de suscripciones de Apple App Store o Google Play. La tienda donde compraste gestiona la facturación y los reembolsos.",
    q3: "Mis datos no se sincronizan. ¿Qué debo revisar?",
    a3: "Comprueba tu conexión a Internet, que hayas iniciado sesión en la cuenta correcta de Orrin y que todos los dispositivos tengan la última versión. Cierra y vuelve a abrir la app después de reconectarte.",
    q4: "¿Cómo funcionan los espacios compartidos?",
    a4: "La persona propietaria de un espacio puede invitar a otros usuarios y asignar permisos disponibles. Los cambios de miembros autorizados se sincronizan en el espacio.",
    q5: "¿Cómo elimino mi cuenta y mis datos?",
    a5: "Usa la opción de eliminación de cuenta en la configuración de Orrin cuando esté disponible. Si no puedes acceder a la app, escribe al soporte desde el correo asociado a tu cuenta y solicita la eliminación.",
    q6: "¿Cómo reporto un error?",
    a6: "Escribe al soporte con una breve descripción, modelo del dispositivo, versión del sistema operativo, versión de Orrin, capturas y pasos para reproducir el problema.",
    q7: "¿El soporte puede acceder a mis datos de pago?",
    a7: "No. Apple App Store o Google Play gestionan la información de pago. El soporte puede pedir un recibo o identificador de transacción, pero nunca tu contraseña ni el número completo de tu tarjeta.",
    legal_note: "Para solicitudes de privacidad o eliminación de cuenta, contáctanos mediante el correo de soporte mostrado en esta página.",
    privacy_title: "Política de privacidad",
    privacy_updated: "Última actualización: 8 de julio de 2026",
    terms_title: "Términos de uso",
    terms_updated: "Última actualización: 8 de julio de 2026",
    footer_copy: "© 2026 Individual Entrepreneur Chernysh. Todos los derechos reservados."
  },
  fr: {
    nav_home: "Accueil",
    nav_support: "Assistance",
    nav_privacy: "Confidentialité",
    nav_terms: "Conditions",
    nav_deletion: "Suppression du compte",
    eyebrow: "Une gestion simple de l’argent",
    hero_title: "Planifiez votre argent ensemble. Gardez le contrôle.",
    hero_text: "Orrin réunit budgets, comptes, espaces partagés, analyses et informations intelligentes dans une application claire et facile à utiliser.",
    hero_support: "Obtenir de l’aide",
    hero_features: "Découvrir les fonctionnalités",
    preview_balance: "Solde disponible",
    preview_budget: "Budget mensuel",
    preview_saved: "Épargné ce mois-ci",
    features_title: "Tout ce qu’il faut pour comprendre votre argent",
    features_text: "Conçu pour les finances personnelles, les couples, les familles et les petites équipes.",
    showcase_eyebrow: "Découvrez Orrin",
    showcase_title: "Vos finances, claires en un coup d’œil",
    showcase_text: "Suivez vos soldes, comprenez vos dépenses et gardez chaque espace organisé.",
    f1_title: "Budgets flexibles",
    f1_text: "Planifiez les dépenses par catégorie, période ou espace, puis ajustez-les selon vos besoins.",
    f2_title: "Espaces partagés",
    f2_text: "Gérez les finances du foyer, personnelles ou professionnelles avec un accès partagé contrôlé.",
    f3_title: "Synchronisation rapide",
    f3_text: "Gardez vos données à jour sur vos appareils compatibles.",
    f4_title: "Comptes et objectifs",
    f4_text: "Suivez les soldes, objectifs d’épargne, dettes et transactions quotidiennes au même endroit.",
    f5_title: "Analyses utiles",
    f5_text: "Comprenez où va votre argent et repérez les tendances grâce à des rapports clairs.",
    f6_title: "Assistance intelligente",
    f6_text: "Utilisez des outils intelligents intégrés pour organiser et comprendre votre activité financière.",
    trust_title: "Vos données, vos choix",
    trust_text: "Orrin est conçu pour vous donner un contrôle pratique sur vos informations, votre compte et votre abonnement.",
    trust_button: "Lire la politique de confidentialité",
    support_title: "Assistance Orrin",
    support_intro: "Trouvez des réponses, résolvez les problèmes courants ou contactez-nous directement.",
    contact_title: "Contacter l’assistance",
    contact_text: "Décrivez le problème, l’appareil utilisé et la version de l’application. N’incluez jamais de mot de passe ni de données de paiement complètes.",
    contact_email_label: "E-mail",
    response_label: "Informations utiles",
    response_text: "Version de l’application, modèle de l’appareil, version du système, captures d’écran et étapes permettant de reproduire le problème.",
    faq_title: "Questions fréquentes",
    q1: "Comment restaurer un achat ?",
    a1: "Ouvrez Orrin, accédez à l’écran d’abonnement ou de paiement, puis choisissez Restaurer les achats. Utilisez le même compte Apple ou Google que lors de l’achat initial.",
    q2: "Comment gérer ou annuler un abonnement ?",
    a2: "Gérez ou annulez Orrin dans les réglages d’abonnement de l’Apple App Store ou de Google Play. La boutique utilisée gère la facturation et les remboursements.",
    q3: "Mes données ne se synchronisent pas. Que vérifier ?",
    a3: "Vérifiez votre connexion Internet, que vous êtes connecté au bon compte Orrin et que tous les appareils utilisent la dernière version. Fermez puis rouvrez l’application après la reconnexion.",
    q4: "Comment fonctionnent les espaces partagés ?",
    a4: "Le propriétaire d’un espace peut inviter d’autres personnes et attribuer les autorisations disponibles. Les modifications effectuées par les membres autorisés sont synchronisées dans l’espace.",
    q5: "Comment supprimer mon compte et mes données ?",
    a5: "Utilisez l’option de suppression du compte dans les réglages d’Orrin lorsqu’elle est disponible. Si vous ne pouvez pas accéder à l’application, écrivez à l’assistance depuis l’adresse liée à votre compte.",
    q6: "Comment signaler un bug ?",
    a6: "Écrivez à l’assistance avec une brève description, le modèle de l’appareil, la version du système, la version d’Orrin, des captures et les étapes pour reproduire le problème.",
    q7: "L’assistance peut-elle accéder à mes informations de paiement ?",
    a7: "Non. L’Apple App Store ou Google Play gère les informations de paiement. L’assistance peut demander un reçu ou un identifiant de transaction, mais jamais votre mot de passe ni le numéro complet de votre carte.",
    legal_note: "Pour toute demande relative à la confidentialité ou à la suppression de compte, utilisez l’adresse d’assistance affichée sur cette page.",
    privacy_title: "Politique de confidentialité",
    privacy_updated: "Dernière mise à jour : 8 juillet 2026",
    terms_title: "Conditions d’utilisation",
    terms_updated: "Dernière mise à jour : 8 juillet 2026",
    footer_copy: "© 2026 Individual Entrepreneur Chernysh. Tous droits réservés."
  }
};

function setLanguage(lang) {
  const chosen = translations[lang] ? lang : "en";
  document.documentElement.lang = chosen === "es" ? "es-MX" : chosen;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[chosen][key]) el.textContent = translations[chosen][key];
  });
  document.querySelectorAll("[data-support-email]").forEach((el) => {
    el.textContent = SITE_CONFIG.supportEmail;
    if (el.tagName === "A") el.href = `mailto:${SITE_CONFIG.supportEmail}`;
  });
  const selector = document.getElementById("language");
  if (selector) selector.value = chosen;
  localStorage.setItem("orrin-language", chosen);
}

document.addEventListener("DOMContentLoaded", () => {
  const preferred = localStorage.getItem("orrin-language")
    || (navigator.language || "en").slice(0, 2);
  setLanguage(preferred);

  const selector = document.getElementById("language");
  if (selector) selector.addEventListener("change", (e) => setLanguage(e.target.value));

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const storeButton = document.querySelector("[data-app-store]");
  if (storeButton) {
    if (SITE_CONFIG.appStoreUrl) {
      storeButton.href = SITE_CONFIG.appStoreUrl;
      storeButton.hidden = false;
    } else {
      storeButton.hidden = true;
    }
  }

  const playButton = document.querySelector("[data-google-play]");
  if (playButton) {
    if (SITE_CONFIG.googlePlayUrl) {
      playButton.href = SITE_CONFIG.googlePlayUrl;
      playButton.hidden = false;
    } else {
      playButton.hidden = true;
    }
  }
});
