/* Configuration publique de la campagne. Ne jamais y placer de secret.
   Cet identifiant doit être enregistré dans HelloLead avant l'ouverture. */
window.UBE_CONFIG = Object.freeze({
  formId: 'c29106508586163o',
  formName: 'renault-trucks-master-electrique-form-ubepro',
  categorie: '',
  leadApiUrl: 'https://mc.hellolead.pro/mon_compte/api/webflow/get_information.php',
  leadApiMode: 'nocors',
  googleScriptUrl: 'https://script.google.com/macros/s/AKfycbwrbyCb9-cAmIRPGNvnb-aM-CkhQAerrkfP3_HSw-ewmThxsn4vbZt5daaq2aOnL01a1w/exec',
  sheetTimeoutMs: 15000,
  smsApiUrl: 'https://mc.hellolead.pro/mon_compte/api/smspartner/envoi_code_verification.php',
  smsCooldown: 120,
  smsRequired: false, // Mode test CRM/Sheets : remettre true pour exiger le SMS.
  source: ''
});
