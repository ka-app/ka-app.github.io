/* Ka beta: the only file to edit when a build ships.
   Copy the values from downloads.json (CI artifact "ka-beta-empreintes").

   open:      true shows the "Download the beta" buttons on the landing.
              Leave false for a private, invite-only beta: invitees get the
              link to download.html by email, the landing stays waitlist-only.
   realVideo: path of the real, unedited screen recording (e.g. "media/ka-real.mp4").
              Empty keeps the "Ka, for real" section hidden.               */
window.KA_BETA = {
  open: true,   // Ka is open source: downloads are public (3 December 2026)
  version: "0.2.0 beta 2",
  date: "2 December 2026",
  realVideo: "media/ka-real.mp4",
  realPoster: "media/ka-real.jpg",
  files: {
    windows: { url: "https://github.com/ka-app/downloads/releases/download/beta-0.2.0-2/Ka_0.2.0_x64-setup.exe",
      file: "Ka_0.2.0_x64-setup.exe", bytes: 201757151,
      sha256: "8c7ed9b375ed136d700885ef7ca36c3dfd80b6aed6c5b77fe6e3c1a64a4aa63c",
      virustotal: "https://www.virustotal.com/gui/file/8c7ed9b375ed136d700885ef7ca36c3dfd80b6aed6c5b77fe6e3c1a64a4aa63c",
      scan: "0 / 73" },
    macos: { url: "https://github.com/ka-app/downloads/releases/download/beta-0.2.0-2/Ka_0.2.0_aarch64.dmg",
      file: "Ka_0.2.0_aarch64.dmg", bytes: 228947669,
      sha256: "08760f63486c2c21d95e0cc3eec2a21ef1f129e624b5b3d38ca98db28d2811f3",
      virustotal: "https://www.virustotal.com/gui/file/08760f63486c2c21d95e0cc3eec2a21ef1f129e624b5b3d38ca98db28d2811f3",
      scan: "0 / 73" }
  }
};
