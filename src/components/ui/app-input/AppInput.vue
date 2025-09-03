<script setup lang="ts">
import { computed, useAttrs } from 'vue';
import type { InputProps } from './types';
import { wrapper, inputClasses, chip } from './classes';

defineOptions({ inheritAttrs: false });

// v-model
const model = defineModel<string | number | null>({ default: '' });

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  size: 'md',
  disabled: false,
  readonly: false,
  required: false,
  invalid: false,
});

const attrs = useAttrs();

const inputId = computed(() => props.id || undefined);
const describedBy = computed(() =>
  props.hint ? `${inputId.value ?? 'input'}-hint` : undefined
);

const clsInput = computed(() =>
  inputClasses({
    size: props.size!,
    invalid: props.invalid!,
    disabled: props.disabled!,
    class: (attrs.class as string) || undefined, // merge con clases externas
  })
);
</script>

<template>
  <div :class="wrapper">
    <!-- Label opcional -->
    <label v-if="label" :for="inputId" class="block text-sm font-medium">
      {{ label }}
    </label>

    <!-- Control con slots opcionales -->
    <div class="flex items-stretch gap-2">
      <span v-if="$slots.prefix" :class="chip">
        <slot name="prefix" />
      </span>

      <input v-model="model" :id="inputId" :type="type" :placeholder="placeholder" :autocomplete="autocomplete"
        :disabled="disabled" :readonly="readonly" :required="required" :aria-invalid="invalid || undefined"
        :aria-describedby="describedBy" :class="clsInput" v-bind="{ ...attrs, class: undefined }" />

      <span v-if="$slots.suffix" :class="chip">
        <slot name="suffix" />
      </span>
    </div>

    <!-- Hint / error -->
    <p v-if="hint" :id="describedBy" class="text-xs" :class="invalid ? 'text-rose-600' : 'text-slate-500'">
      {{ hint }}
    </p>
  </div>
</template>
