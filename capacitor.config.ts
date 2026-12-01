import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'myApp',
  webDir: 'dist',
  server: {
    // Mengizinkan mixed content (HTTP) dari WebView Android
    androidScheme: 'http',
    cleartext: true
  }
};

export default config;
