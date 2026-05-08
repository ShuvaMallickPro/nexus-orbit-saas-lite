<script setup lang="ts">
interface Props {
  icon: string;
  title: string;
  description: string;
  className?: string;
}

const props = withDefaults(defineProps<Props>(), {});
</script>

<template>
  <div :class="['flex items-start gap-2 border p-4 rounded', props.className]">
    <span class="">{{ icon }}</span>
    <div>
      <p class="p-0! m-0! leading-6! font-bold">
        {{ title }}
      </p>
      <p class="p-0! mb-0! mt-2! leading-6! text-sm">{{ description }}</p>
    </div>
  </div>
</template>
