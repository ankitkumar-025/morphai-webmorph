import type { CSSProperties } from 'react';

export const CHART_TOOLTIP_PROPS: {
  contentStyle: CSSProperties;
  labelStyle: CSSProperties;
  itemStyle: CSSProperties;
} = {
  contentStyle: {
    backgroundColor: '#0f172a',
    borderColor: '#334155',
    borderRadius: '0.75rem',
    fontSize: '12px',
    color: '#f8fafc',
  },
  labelStyle: {
    color: '#f8fafc',
    fontWeight: 600,
    marginBottom: '2px',
  },
  itemStyle: {
    color: '#cbd5e1',
    padding: '1px 0',
  },
};
