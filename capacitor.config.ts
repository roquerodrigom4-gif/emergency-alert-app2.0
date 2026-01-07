import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.emergencyalert.app",
  appName: "Emergency Alert",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#ef4444",
      showSpinner: false,
    },
    StatusBar: {
      style: "dark",
      backgroundColor: "#ef4444",
    },
    Geolocation: {
      requestPermissions: true,
    },
    LocalNotifications: {
      smallIcon: "ic_stat_icon_config_sample",
      iconColor: "#ef4444",
    },
  },
}

export default config
