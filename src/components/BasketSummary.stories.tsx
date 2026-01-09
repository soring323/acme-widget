import type { Meta, StoryObj } from '@storybook/react';
import { BasketSummary } from './BasketSummary';

const meta: Meta<typeof BasketSummary> = {
  title: 'Components/BasketSummary',
  component: BasketSummary,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClear: { action: 'cleared' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '350px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    subtotal: 0,
    discount: 0,
    deliveryCost: 0,
    total: 0,
    itemCount: 0,
  },
};

export const SingleItem: Story = {
  args: {
    subtotal: 32.95,
    discount: 0,
    deliveryCost: 4.95,
    total: 37.90,
    itemCount: 1,
  },
};

export const WithDiscount: Story = {
  args: {
    subtotal: 65.90,
    discount: 16.48,
    deliveryCost: 4.95,
    total: 54.37,
    itemCount: 2,
  },
};

export const FreeDelivery: Story = {
  args: {
    subtotal: 123.80,
    discount: 16.48,
    deliveryCost: 0,
    total: 107.32,
    itemCount: 4,
  },
};

export const MidTierDelivery: Story = {
  args: {
    subtotal: 57.90,
    discount: 0,
    deliveryCost: 2.95,
    total: 60.85,
    itemCount: 2,
  },
};
