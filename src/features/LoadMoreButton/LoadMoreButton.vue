<script setup lang="ts">
import { LoadMoreButtonClicked } from "../../shared/model/UserApi/userApi";
import { BaseButton } from "../../shared/ui/Button";
</script>
<template>
  <BaseButton @click="LoadMoreButtonClicked">Загрузить ещё</BaseButton>
</template>
