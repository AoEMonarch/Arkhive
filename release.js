// The download page reads this file. To release the game:
//   1. Upload the zip to a GitHub Release (GitHub Pages itself refuses files over 100 MB).
//   2. Fill in the lines below and set available to true.
window.ARKHIVE_RELEASE = {
  available: true,
  version: "1.0",   // "1.0"
  url: "https://github.com/AoEMonarch/Arkhive/releases/download/v1.0/ARKHIVE-1.0-windows.zip",       // "https://github.com/<you>/<repo>/releases/download/v1.0/ARKHIVE-1.0-windows.zip"
  size: "230 MB",      // "850 MB"
  date: "30 December 2026",      // "1 March 2027"
  sha256: "76a5ba95579790c780ea16896dddbc411548955a8843047c167355a51cfbbc12",     // optional: PowerShell Get-FileHash gives it
  // The same version for Linux. Take these lines out if a version has no Linux build.
  linux: {
    url: "https://github.com/AoEMonarch/Arkhive/releases/download/v1.0/ARKHIVE-1.0-linux.tar.gz",
    size: "221 MB",
    sha256: "5c24d190beb80d2f861fc043bbe8c09bcaf3b82c01d53956ef021d14677d3fb2"
  }
};
