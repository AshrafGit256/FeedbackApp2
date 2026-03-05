import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yourcompany.feedbackapp',
  appName: 'Feedback App',
  webDir: 'dist',
  server: {
    // Uncomment below for live reload during development on a device
    // url: 'http://YOUR_LOCAL_IP:8100',
    // cleartext: true,
  },
  plugins: {
    StatusBar: {
      style: 'Default',
      backgroundColor: '#10b981',
    },
  },
};

export default config;
