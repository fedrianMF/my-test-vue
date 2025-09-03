<script setup lang="ts">
import { computed, useAttrs } from 'vue';
import type { ButtonProps, ButtonEmits } from './types';
import { buttonClasses } from './classes';
import AppSpinner from '../AppSpinner.vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'button',
  variant: 'primary',
  size: 'md',
  block: false,
  disabled: false,
  loading: false,
});

const emit = defineEmits<ButtonEmits>();
const attrs = useAttrs();

// NOTA: Vue ya fusiona class de :class + v-bind="$attrs"
// Si quisieras forzar su inclusión en el string, usa attrs.class en buttonClasses.
const cls = computed(() =>
  buttonClasses({
    variant: props.variant!,
    size: props.size!,
    block: props.block!,
    disabled: props.disabled!,
    loading: props.loading!,
    class: (attrs.class as string) || undefined,
  })
);

function onClick(ev: MouseEvent) {
  if (props.loading || props.disabled) return ev.preventDefault();
  emit('click', ev);
}
</script>

<template>
  <button :type="props.type" :disabled="props.disabled || props.loading" :aria-busy="props.loading || undefined"
    :aria-disabled="(props.disabled || props.loading) || undefined" :class="cls" v-bind="{ ...attrs, class: undefined }"
    @click="onClick">

    <AppSpinner v-if="props.loading" class="mr-2" />

    <slot name="icon" />

    <span class="truncate">
      <slot />
    </span>

    <slot name="suffix" />
  </button>
</template>
