// The download page reads this file. To release the game:
//   1. Upload the zip to a GitHub Release (GitHub Pages itself refuses files over 100 MB).
//   2. Fill in the lines below and set available to true.
window.ARKHIVE_RELEASE = {
  available: true,
  version: "0.9",   // "1.0"
  url: "https://github.com/AoEMonarch/Arkhive/releases/download/v0.9/ARKHIVE-0.9-windows.zip",       // "https://github.com/<you>/<repo>/releases/download/v1.0/ARKHIVE-1.0-windows.zip"
  size: "167 MB",      // "850 MB"
  date: "26 December 2026",      // "1 March 2027"
  sha256: "920181bd6a447bf18b37b8148eb17d76a5001e1790e88096495758caa4e6446c"     // optional: PowerShell Get-FileHash gives it
};
