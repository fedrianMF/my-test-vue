<script setup lang="ts">
import { ref } from 'vue';
import type { ButtonSize, ButtonVariant } from '@/components/ui/app-button';
import { AppButton } from '@/components/ui/app-button';
import { AppInput, type InputSize } from './components/ui/app-input';

const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
const variants: ButtonVariant[] = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];

const inputSizes: InputSize[] = ['sm', 'md', 'lg'];

const email = ref('');
const password = ref('');
const amount = ref<number | null>(null);
const error = ref('');
</script>

<template>
  <div class="grid grid-cols-1 gap-4 p-4">
    Buttons:
    <div class="overflow-x-auto" v-for="size in sizes" :key="size">
      size: {{ size }}
      <div class="flex gap-4 bg-gray-300 p-4 w-max">
        <AppButton v-for="variant in variants" :key="variant" :size="size" :variant="variant">Button</AppButton>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 gap-4 p-4">
    Inputs:
    <div class="overflow-x-auto" v-for="size in inputSizes" :key="size">
      size: {{ size }}
      <div class="flex gap-4 bg-gray-300 p-4 w-max">
        <AppInput v-model="email" id="email" type="email" label="Email" autocomplete="email" :size="size" />
        <AppInput v-model="password" id="password" type="password" label="Contraseña" :invalid="!!error" :hint="error"
          :size="size" />
        <AppInput v-model="amount" type="number" label="Monto" :size="size">
          <template #prefix>Bs</template>
          <template #suffix>.00</template>
        </AppInput>
      </div>

    </div>
  </div>

</template>
