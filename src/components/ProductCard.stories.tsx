import type { Meta, StoryObj } from '@storybook/react';
import { ProductCard } from './ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Components/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onAdd: { action: 'added' },
    onRemove: { action: 'removed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const RedWidget: Story = {
  args: {
    product: {
      code: 'R01',
      name: 'Red Widget',
      price: 32.95,
    },
    quantity: 0,
  },
};

export const GreenWidget: Story = {
  args: {
    product: {
      code: 'G01',
      name: 'Green Widget',
      price: 24.95,
    },
    quantity: 0,
  },
};

export const BlueWidget: Story = {
  args: {
    product: {
      code: 'B01',
      name: 'Blue Widget',
      price: 7.95,
    },
    quantity: 0,
  },
};

export const WithQuantity: Story = {
  args: {
    product: {
      code: 'R01',
      name: 'Red Widget',
      price: 32.95,
    },
    quantity: 3,
  },
};
