/* Ka beta: the only file to edit when a build ships.
   Copy the values from downloads.json (CI artifact "ka-beta-empreintes").

   open:      true shows the "Download the beta" buttons on the landing.
              Leave false for a private, invite-only beta: invitees get the
              link to download.html by email, the landing stays waitlist-only.
   realVideo: path of the real, unedited screen recording (e.g. "media/ka-real.mp4").
              Empty keeps the "Ka, for real" section hidden.               */
window.KA_BETA = {
  open: false,
  version: "",            // e.g. "0.2.0 beta 1"
  date: "",               // e.g. "10 December 2026"
  realVideo: "media/ka-real.mp4",
  realPoster: "media/ka-real.jpg",         // e.g. "media/ka-real.jpg"
  files: {
    windows: { url: "", file: "", bytes: 0, sha256: "", virustotal: "", scan: "" },  // scan e.g. "0 / 72"
    macos:   { url: "", file: "", bytes: 0, sha256: "", virustotal: "", scan: "" }
  }
};
