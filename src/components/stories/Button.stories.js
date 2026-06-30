import Button from '../Button.vue'

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'outlined', 'contrast'],
      description: 'Visual style of the button. `primary` = solid, `secondary` = outlined.',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
  },
  // we use a "label" arg to drive the slot content
  render: (args) => ({
    components: { Button },
    setup() {
      return { args }
    },
    template: `
      <Button v-bind="args">
        {{ args.label }}
      </Button>
    `,
  }),
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    label: 'Button',
  },
}

export const Primary = {
  args: {
    variant: 'primary',
    label: 'Primary Button',
  },
}

export const Outline = {
  args: {
    variant: 'outlined',
    label: 'Outlined Button',
  },
}


export const Contrast = {
  args: {
    variant: 'contrast',
    label: 'Contrasted Button',
  },
}

export const Disabled = {
  args: {
    variant: 'primary',
    disabled: true,
    label: 'Disabled Button',
  },
}
