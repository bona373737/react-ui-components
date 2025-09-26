import React from 'react';
import  Button  from './Button';

export default {
  title: 'Common/Button', // 스토리북 메뉴에서 컴포넌트 경로
  component: Button,
  tags: ['autodocs'],
};

export const Primary = {
  args: {
    label: 'Primary Button',
    variant: 'primary',
    onClick: () => console.log('Click!'),
  },
};

export const Secondary = {
  args: {
    label: 'Secondary Button',
    variant: 'secondary',
  },
};