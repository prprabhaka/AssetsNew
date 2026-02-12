/**
 * Common strings - centralize all app copy for consistency and easy localization.
 * Use Strings.xxx in components.
 * Accounts screen copy from design: https://www.figma.com/design/GU45bdzkJow61TqppsvGs5/Assets-Accounts
 */

export const Strings = {
  // App
  appName: 'Assets',

  // General
  welcome: 'Welcome',
  loading: 'Loading...',
  error: 'Something went wrong',
  retry: 'Retry',
  cancel: 'Cancel',
  save: 'Save',
  done: 'Done',
  next: 'Next',
  back: 'Back',

  // Top nav (Accounts screen)
  portfolio: 'PORTFOLIO',
  leaderboard: 'LEADERBOARD',

  // Accounts screen
  accounts: 'ACCOUNTS',
  accountsSubtitle: 'Your connected accounts',
  addAccount: 'ADD ACCOUNT',
  uploadAssets: 'UPLOAD ASSETS',

  // Account card – mask format
  accountMask: '****',

  // Bottom tab bar
  boardroom: 'Boardroom',
  accountsTab: 'Accounts',
  events: 'Events',
  profile: 'Profile',

  // Screens / features
  home: 'Home',
  settings: 'Settings',

  // Welcome / onboarding
  unlockAssetsWorld: 'UNLOCK THE ASSETS WORLD',
  welcomeTagline: 'Access the most valuable channel in the world',
  continueWithApple: 'CONTINUE WITH APPLE',
  continueWithEmail: 'CONTINUE WITH EMAIL',

  // Login / Sign up (email)
  loginOrSignUp: 'LOGIN OR SIGN UP',
  enterEmailAddress: 'Enter email address',
  emailPlaceholder: 'Email',
  agreeTerms: 'I agree to the Terms of Service & Privacy Policy',
  termsOfService: 'Terms of Service',
  privacyPolicy: 'Privacy Policy',
  continue: 'CONTINUE',

  // Verification
  verification: 'VERIFICATION',
  checkEmailForCode: 'Check your email for a code',
  didntReceiveCode: "Didn't receive a code?",
  resend: 'Resend',
  invalidOtp: 'Invalid OTP',

  // Deposit method
  proveYourselfForAccess: 'PROVE YOURSELF FOR ACCESS',
  linkAssetsOrCard: 'Link $1M+ in assets or your Centurion or Palladium card',
  connectCenturionOrPalladium: 'Connect Centurion or Palladium card',
  connectBankAccounts: 'Connect bank accounts',
  connectBrokerageAccounts: 'Connect brokerage accounts',
  addCryptoWallets: 'Add your crypto wallets',
  plaidDisclaimer:
    'Assets uses Plaid to securely and privately connect your accounts in read-only mode. We do not touch any funds.',

  // Plaid connect flow (1st screen)
  plaidConnectFlow: 'PLAID CONNECT FLOW',

  // Prove yourself / access (2nd screen after Plaid)
  progressAmount: '$600,222.22',
  progressTarget: '$1M',
  progressPercent: '(60.24%)',
  swipeToUnlockAssets: 'SWIPE TO UNLOCK ASSETS',

  // Generate device passkey screen
  securedByFaceId: 'SECURED BY FACE ID',
  generateDevicePasskey: 'Generate device passkey',
  passkeySubtitle: 'Stored on your local device & shielded by biometrics',
  generateDeviceKey: 'GENERATE DEVICE KEY',

  // Claim username screen
  welcomeToTheTable: 'WELCOME TO THE TABLE',
  claimYourUsername: 'Claim your username',
  usernamePlaceholder: 'username',
  twoCharNameMessage: '2 character names require $5M+ in assets.',
  linkAccounts: 'Link accounts →',

  // Create profile screen
  createYourProfile: 'Create your profile',
  agePlaceholder: 'Age',
  statePlaceholder: 'State',
  cityPlaceholder: 'City',
  bioPlaceholder: 'Bio (optional)',

  // Enter our world screen
  assets: 'Assets',
  enterOurWorld: 'Enter our world',
  defaultAssetValue: '$50,602,100',
};

export default Strings;
