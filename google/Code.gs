/**
 * Billet de mariage : enregistre les présences et les vœux dans cette feuille Google.
 * Onglet « Présences » : la liste des réponses, visible de vous seul.
 * Onglet « Vœux » : ce que le billet affiche. Écrivez « non » dans la colonne Afficher pour cacher un message.
 */
const ONGLETS = {
  'Présences': ['Clé', 'Date', 'Invitation', 'Réponse', 'Prénom', 'Nom', 'Téléphone', 'Adultes', 'Enfants', 'Moments', 'Allergies ou régime', 'Infos voyage'],
  'Vœux': ['Date', 'Nom', 'Message', 'Afficher'],
};

function onglet(nom) {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  let f = classeur.getSheetByName(nom);
  if (!f) {
    f = classeur.insertSheet(nom);
    f.appendRow(ONGLETS[nom]);
    f.setFrozenRows(1);
  }
  return f;
}

// Texte limité en longueur, jamais lu comme une formule par la feuille
function texte(v, max) {
  const t = String(v === undefined || v === null ? '' : v).trim().slice(0, max);
  return /^[=+\-@\t\r']/.test(t) ? "'" + t : t;
}

function nombre(v) {
  return Math.max(0, Math.min(20, Math.floor(Number(v)) || 0));
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const voeux = onglet('Vœux').getDataRange().getValues().slice(1)
    .filter(l => l[2] && String(l[3]).trim().toLowerCase() !== 'non')
    .slice(-300).reverse()
    .map(l => ({ date: l[0] instanceof Date ? l[0].toISOString() : String(l[0]), nom: String(l[1]), texte: String(l[2]) }));
  return json({ ok: true, voeux: voeux });
}

function doPost(e) {
  const verrou = LockService.getScriptLock();
  try {
    verrou.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const date = new Date();
    if (d.type === 'voeu') {
      if (!String(d.nom || '').trim() || !String(d.texte || '').trim()) throw new Error('Message vide');
      onglet('Vœux').appendRow([date, texte(d.nom, 60), texte(d.texte, 600), 'oui']);
      return json({ ok: true, date: date.toISOString() });
    }
    if (d.type === 'presence') {
      if (!String(d.nom || '').trim()) throw new Error('Nom manquant');
      const f = onglet('Présences');
      const cle = texte(d.cle, 40);
      const ligne = [cle, date, texte(d.invite, 40), texte(d.reponse, 5), texte(d.prenom, 50), texte(d.nom, 50), texte(d.telephone, 25),
        nombre(d.adultes), nombre(d.enfants), texte(d.moments, 120), texte(d.regime, 150), texte(d.voyage, 5)];
      const i = cle ? f.getDataRange().getValues().findIndex(l => l[0] === cle) : -1;
      if (i > 0) f.getRange(i + 1, 1, 1, ligne.length).setValues([ligne]);
      else f.appendRow(ligne);
      return json({ ok: true });
    }
    throw new Error('Demande inconnue');
  } catch (err) {
    return json({ ok: false, erreur: String(err.message || err) });
  } finally {
    verrou.releaseLock();
  }
}
