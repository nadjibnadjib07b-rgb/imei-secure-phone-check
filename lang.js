const translations = {
  en: {
    title1: "CHECK IMEI NUMBER",
    title2: "YOUR PHONE, BETTER",
    desc: "Check your phone status instantly and securely worldwide.",
    imeiInput: "Enter IMEI",
    contactInput: "Your Email or Phone Number",
    checkBtn: "CHECK",
    submitBtn: "SUBMIT",
    reportLink: "Report stolen phone",
    backLink: "Back to Home",
    reportInfo: "Lost your phone? Report it here to help others avoid stolen devices.",
    legal: "The platform is not legally responsible for reports. Only the phone owner can modify or remove a report.",

    deleteTitle: "DELETE REPORT",
    deleteDesc: "Enter your IMEI and delete code to remove your report.",
    deleteBtn: "DELETE",
    deletePlaceholder: "Enter delete code",
    deleteLink: "Delete my report",

    cleanResult: "✅ This phone is clean",
    stolenResult: "⚠️ This phone is reported as stolen",
    invalidImei: "❌ Invalid IMEI number (must be 15 digits)",
    sending: "⏳ Sending report...",
    checking: "⏳ Checking IMEI...",
    deletedMsg: "Report deleted successfully",
    missingData: "Missing IMEI or code"
  },

  fr: {
    title1: "VÉRIFIER LE NUMÉRO IMEI",
    title2: "VOTRE TÉLÉPHONE",
    desc: "Vérifiez votre téléphone en toute sécurité.",
    imeiInput: "Entrez l’IMEI",
    contactInput: "Votre Email ou Numéro",
    checkBtn: "VÉRIFIER",
    submitBtn: "ENVOYER",
    reportLink: "Signaler un téléphone volé",
    backLink: "Retour à l’accueil",
    reportInfo: "Téléphone perdu ? Signalez-le ici pour éviter l'achat de téléphones volés.",
    legal: "La plateforme n’est pas responsable légalement des déclarations. Seul le propriétaire peut modifier ou supprimer un signalement.",

    deleteTitle: "SUPPRIMER LE SIGNALEMENT",
    deleteDesc: "Entrez votre IMEI et le code pour supprimer le signalement.",
    deleteBtn: "SUPPRIMER",
    deletePlaceholder: "Code de suppression",
    deleteLink: "Supprimer mon signalement",

    cleanResult: "✅ Ce téléphone est propre",
    stolenResult: "⚠️ Ce téléphone est signalé comme volé",
    invalidImei: "❌ Numéro IMEI invalide (15 chiffres requis)",
    sending: "⏳ Envoi du signalement...",
    checking: "⏳ Vérification de l’IMEI...",
    deletedMsg: "Signalement supprimé",
    missingData: "Données manquantes"
  },

  ar: {
    title1: "التحقق من رقم IMEI",
    title2: "هاتفك بشكل أفضل",
    desc: "تحقق من حالة هاتفك بأمان.",
    imeiInput: "أدخل رقم IMEI",
    contactInput: "بريدك الإلكتروني أو رقم هاتفك",
    checkBtn: "تحقق",
    submitBtn: "إرسال",
    reportLink: "الإبلاغ عن هاتف مسروق",
    backLink: "العودة للرئيسية",
    reportInfo: "هل فقدت هاتفك؟ بلّغ عنه هنا لمساعدة الآخرين على تجنّب الهواتف المسروقة.",
    legal: "الموقع لا يتحمّل أي مسؤولية قانونية عن البلاغات. لا يمكن تعديل أو حذف البلاغ إلا من طرف صاحب الهاتف.",

    deleteTitle: "حذف البلاغ",
    deleteDesc: "أدخل رقم IMEI ورمز الحذف لإزالة البلاغ.",
    deleteBtn: "حذف",
    deletePlaceholder: "رمز الحذف",
    deleteLink: "حذف بلاغي",

    cleanResult: "✅ هذا الهاتف غير مسروق",
    stolenResult: "⚠️ هذا الهاتف مبلغ عنه كمسروق",
    invalidImei: "❌ رقم IMEI غير صحيح (يجب أن يكون 15 رقمًا)",
    sending: "⏳ جاري إرسال البلاغ...",
    checking: "⏳ جاري التحقق من IMEI...",
    deletedMsg: "تم حذف البلاغ بنجاح",
    missingData: "بيانات ناقصة"
  },

  ru: {
    title1: "ПРОВЕРКА IMEI",
    title2: "ВАШ ТЕЛЕФОН",
    desc: "Проверьте телефон безопасно.",
    imeiInput: "Введите IMEI",
    contactInput: "Ваш Email или телефон",
    checkBtn: "ПРОВЕРИТЬ",
    submitBtn: "ОТПРАВИТЬ",
    reportLink: "Сообщить о краже",
    backLink: "Назад",
    reportInfo: "Потеряли телефон? Сообщите здесь, чтобы другие не покупали украденные устройства.",
    legal: "Платформа не несет юридической ответственности за сообщения. Только владелец может удалить или изменить отчет.",

    deleteTitle: "УДАЛИТЬ ОТЧЕТ",
    deleteDesc: "Введите IMEI и код для удаления отчета.",
    deleteBtn: "УДАЛИТЬ",
    deletePlaceholder: "Код удаления",
    deleteLink: "Удалить мой отчет",

    cleanResult: "✅ Телефон чистый",
    stolenResult: "⚠️ Телефон числится как украденный",
    invalidImei: "❌ Неверный IMEI (нужно 15 цифр)",
    sending: "⏳ Отправка...",
    checking: "⏳ Проверка IMEI...",
    deletedMsg: "Отчет удален",
    missingData: "Недостающие данные"
  }
};

function changeLang(lang) {
  localStorage.setItem("siteLang", lang);
  applyLang(lang);
}

function applyLang(lang) {
  const data = translations[lang];
  if (!data) return;

  for (let id in data) {
    const el = document.getElementById(id);
    if (!el) continue;

    if (el.tagName === "INPUT") {
      el.placeholder = data[id];
    } else {
      el.innerText = data[id];
    }
  }

  document.body.dir = (lang === "ar") ? "rtl" : "ltr";
}

function toggleLang() {
  const list = document.getElementById("langList");
  list.style.display = (list.style.display === "block") ? "none" : "block";
}

function selectLang(lang) {
  changeLang(lang);
  document.getElementById("langList").style.display = "none";
}

window.onload = () => {
  const savedLang = localStorage.getItem("siteLang") || "en";
  applyLang(savedLang);
};
