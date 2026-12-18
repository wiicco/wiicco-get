// Wiicco Transfer download page settings. publish.sh fills RELEASE from the GitHub repo it publishes to.
window.WIICCO_GET = {
  // iPhone app: the TestFlight public link (App Store Connect > TestFlight > External group > Public link).
  // Later, when the unlisted App Store listing is approved, put that link here instead.
  iphone: "",
  // computer downloads: GitHub release assets with fixed names (publish.sh uploads them).
  // publish.sh release VERSION writes version + date and pins release to that version's folder, so the number the
  // page shows is exactly the build it hands out.
  version: "1.9.7",
  released: "2026-12-18",
  release: "https://github.com/wiicco/wiicco-get/releases/download/v1.9.7/",
  releases: "https://github.com/wiicco/wiicco-get/releases",
  mac: "Wiicco-Transfer-mac.dmg",
  windows: "Wiicco-Transfer-windows-amd64.zip",
  linux: "Wiicco-Transfer-linux-amd64.tar.gz",
  netbirdIOS: "https://apps.apple.com/app/netbird-p2p-vpn/id6469329339",
  help: "Questions? Reply to the message your invite came in."
};
