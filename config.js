// Wiicco Transfer download page settings. publish.sh fills RELEASE from the GitHub repo it publishes to.
window.WIICCO_GET = {
  // iPhone app: the TestFlight public link (App Store Connect > TestFlight > External group > Public link).
  // Later, when the unlisted App Store listing is approved, put that link here instead.
  iphone: "",
  // computer downloads: GitHub release assets with fixed names (publish.sh uploads them)
  release: "https://github.com/robby1312/wiicco-get/releases/latest/download/",
  mac: "Wiicco-Transfer-mac.dmg",
  windows: "Wiicco-Transfer-windows-amd64.zip",
  linux: "Wiicco-Transfer-linux-amd64.tar.gz",
  netbirdIOS: "https://apps.apple.com/app/netbird-p2p-vpn/id6469329339",
  help: "Questions? Reply to the message your invite came in."
};
