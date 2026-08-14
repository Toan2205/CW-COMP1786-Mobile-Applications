export const colors = {
  primary: '#2E7D32',
  secondary: '#81C784',
  accent: '#43A047',
  background: '#F1F8E9',
  white: '#FFFFFF',
  text: '#212121',
  muted: '#616161',
  border: '#B7C9B1',
  danger: '#B3261E',
  overlay: 'rgba(0,0,0,.35)',
} as const;
export const spacing = { xs: 4, sm: 8, md: 12, lg: 18, xl: 24 } as const;
export const radius = { button: 12, card: 16, input: 10 } as const;
export const cardShadow = {
  elevation: 3,
  shadowColor: '#000',
  shadowOpacity: 0.12,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
} as const;
