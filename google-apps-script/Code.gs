function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== PropertiesService.getScriptProperties().getProperty("APPS_SCRIPT_SECRET")) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Unauthorized" })).setMimeType(ContentService.MimeType.JSON);
    }
    const props = PropertiesService.getScriptProperties();
    const folder = DriveApp.getFolderById(props.getProperty("DRIVE_FOLDER_ID"));
    const sheet = SpreadsheetApp.openById(props.getProperty("SHEET_ID")).getActiveSheet();
    const resumeBlob = Utilities.newBlob(Utilities.base64Decode(data.resumeBase64), data.resumeMime, data.resumeName);
    const file = folder.createFile(resumeBlob);
    const resumeLink = file.getUrl();
    const applicationId = Utilities.getUuid();
    sheet.appendRow([new Date(), applicationId, data.position, data.name, data.email, data.phone, data.country, data.city, data.workType, data.experience, data.link, data.message, resumeLink]);
    const hrEmail = props.getProperty("HR_EMAIL");
    MailApp.sendEmail(hrEmail, "New application: " + data.position, "Applicant: " + data.name + "\nEmail: " + data.email + "\nResume: " + resumeLink);
    MailApp.sendEmail(data.email, "Application received", "Thanks for applying to Safelink Logistics.");
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
function setupHeaders() {
  const props = PropertiesService.getScriptProperties();
  const sheet = SpreadsheetApp.openById(props.getProperty("SHEET_ID")).getActiveSheet();
  sheet.appendRow(["timestamp","applicationId","position","name","email","phone","country","city","workType","experience","link","message","resumeLink"]);
}
