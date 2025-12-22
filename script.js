function startDownload() {
  const url = document.getElementById("videoUrl").value;

  if (url.trim() === "") {
    alert("Please paste a YouTube link");
    return;
  }

  alert(
    "Demo version hai 🚀\n\nBackend API connect karne par real download start hoga.\n\nLink:\n" +
    url
  );
}
