<script setup lang="ts">
import { useUnit } from "effector-vue/composition";
import { LoadMoreButton } from "../../features/LoadMoreButton";
import { SeacrhLabel } from "../../features/SearchLabel";
import { fetchUsers } from "../../shared/model/UserApi";
import { $error, $isLoading } from "../../shared/model/UserApi/userApi";
import { SearchPanel } from "../../widgets/SearchPanel";
import { TableContent } from "../../widgets/TableContent";

fetchUsers({});

const isLoading = useUnit($isLoading);
const error = useUnit($error);
</script>

<template>
  <div class="wrapper">
    <SearchPanel />

    <div v-if="error">не удалось загрузить пользователей</div>
    <div v-else-if="isLoading">загрузка..</div>
    <div v-else>
      <SeacrhLabel />
      <TableContent />
      <div class="load-more">
        <LoadMoreButton />
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  margin: 10px 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}
.load-more {
  align-self: center;
}
</style>
