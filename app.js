const fields = [
  ["recordNumber", "previewRecordNumber"],
  ["recordDate", "previewRecordDate"],
  ["reportNumber", "previewReportNumber"],
  ["caseNumber", "previewCaseNumber"],
  ["sender", "previewSender"],
  ["letterDate", "previewLetterDate"],
  ["courtDate", "previewCourtDate"],
  ["courtDecision", "previewCourtDecision"],
  ["arrivalDate", "previewArrivalDate"],
  ["inspectionDate", "previewInspectionDate"],
  ["subject", "previewSubject"]
];

fields.forEach(([sourceId, targetId]) => {
  const source = document.getElementById(sourceId);
  source.addEventListener("input", () =>
    document.getElementById(targetId).textContent = source.value.trim()
  );
});

const personTargets = [
  "previewPersonName",
  "previewPersonNameTwo",
  "previewPersonNameThree",
  "previewPersonNameFour"
];

document.getElementById("personName").addEventListener("input", event => {
  personTargets.forEach(targetId =>
    document.getElementById(targetId).textContent = event.target.value.trim()
  );
});

function updateLines(sourceId, targetId) {
  const lines = document.getElementById(sourceId).value
    .split("\n").map(line => line.trim()).filter(Boolean);
  const target = document.getElementById(targetId);
  target.replaceChildren();
  lines.forEach(line => {
    const item = document.createElement("li");
    item.textContent = line;
    target.appendChild(item);
  });
}

document.getElementById("findings").addEventListener("input", () =>
  updateLines("findings", "previewFindings")
);
document.getElementById("annexOne").addEventListener("input", () =>
  updateLines("annexOne", "previewAnnexOne")
);
document.getElementById("annexTwo").addEventListener("input", () =>
  updateLines("annexTwo", "previewAnnexTwo")
);

document.getElementById("printButton").addEventListener("click", () => window.print());
