import type { Meta, StoryObj } from "@storybook/react";
import { CertBadge } from "./CertBadge";

const meta = {
  title: "Components/CertBadge",
  component: CertBadge,
} satisfies Meta<typeof CertBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Short: Story = {
  args: {
    cert: { name: "IPA Network Specialist", abbr: "NW", date: "2023-04" },
  },
};

export const Long: Story = {
  args: {
    cert: { name: "Google Professional Cloud Architect", abbr: "GCP PCA", date: "2024-12" },
  },
};

export const Japanese: Story = {
  args: {
    cert: {
      name: "AWS 認定ソリューションアーキテクト – アソシエイト",
      abbr: "AWS SAA",
      date: "2022-03",
    },
  },
};
