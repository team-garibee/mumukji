import { SPACING_TOKENS } from '@mumukji/ui';

export const spacingControl = {
  control: 'select',
  options: SPACING_TOKENS,
  table: {
    type: {
      summary: SPACING_TOKENS.map((value) => `'${value}'`).join(' | '),
    },
  },
} as const;
