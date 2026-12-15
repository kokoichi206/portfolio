import type { Meta, StoryObj } from "@storybook/react";
import { SkillBadge } from "./SkillBadge";

const meta = {
  title: "Components/SkillBadge",
  component: SkillBadge,
  argTypes: {
    variant: {
      control: "radio",
      options: ["main", "sub", "default"],
    },
  },
} satisfies Meta<typeof SkillBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { name: "Go", experience: "4y", variant: "main" },
};

export const Sub: Story = {
  args: { name: "Python", experience: "3 年", variant: "sub" },
};

export const Default: Story = {
  args: { name: "Shell/Bash", variant: "default" },
};

export const WithoutExperience: Story = {
  args: { name: "Next.js" },
};

export const AllVariants: StoryObj<typeof SkillBadge> = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <SkillBadge name="Go" experience="4y" variant="main" />
      <SkillBadge name="TypeScript" experience="3y" variant="main" />
      <SkillBadge name="Python" experience="3y" variant="sub" />
      <SkillBadge name="Kotlin" experience="2y" variant="sub" />
      <SkillBadge name="Next.js" />
      <SkillBadge name="React" />
    </div>
  ),
};
