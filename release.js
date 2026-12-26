// The download page reads this file. To release the game:
//   1. Upload the zip to a GitHub Release (GitHub Pages itself refuses files over 100 MB).
//   2. Fill in the lines below and set available to true.
window.ARKHIVE_RELEASE = {
  available: false,
  version: "",   // "1.0"
  url: "",       // "https://github.com/<you>/<repo>/releases/download/v1.0/ARKHIVE-1.0-windows.zip"
  size: "",      // "850 MB"
  date: "",      // "1 March 2027"
  sha256: ""     // optional: PowerShell Get-FileHash gives it
};
