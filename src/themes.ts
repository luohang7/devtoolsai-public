import type { GlobalThemeOverrides } from 'naive-ui';

export const lightThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2563eb',
    primaryColorHover: '#3b82f6',
    primaryColorPressed: '#1d4ed8',
    primaryColorSuppl: '#3b82f6',
  },

  Menu: {
    itemHeight: '32px',
  },

  Layout: { color: '#f8fafc' },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px' },
    },
  },
};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#38bdf8',
    primaryColorHover: '#7dd3fc',
    primaryColorPressed: '#0ea5e9',
    primaryColorSuppl: '#7dd3fc',
  },

  Notification: {
    color: '#1e293b',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#0f172a' },
    },
  },

  Menu: {
    itemHeight: '32px',
  },

  Layout: {
    color: '#0b1220',
    siderColor: '#111827',
    siderBorderColor: 'transparent',
  },

  Card: {
    color: '#111827',
    borderColor: '#1f2937',
  },

  Table: {
    tdColor: '#111827',
    thColor: '#1f2937',
  },
};
