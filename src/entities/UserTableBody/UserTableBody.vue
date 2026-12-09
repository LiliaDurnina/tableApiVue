<script setup lang="ts">
import { useUnit } from "effector-vue/composition";
import { computed } from "vue";
import { $users } from "../../shared/model/Users/usersStoreEffector";
import { $filterName } from "../../shared/model/filterName/nameStoreEffector";
import { filteredUsers } from "../../shared/utils";

const users = useUnit($users);
const filterName = useUnit($filterName);
const displayUsers = computed(() => {
  return filteredUsers(users.value, filterName.value);
});
</script>

<template>
  <tr v-if="displayUsers.length === 0">
    <td colspan="7" class="table-text">Соотвествий не найдено</td>
  </tr>
  <tr v-for="(person, index) in displayUsers" v-else :key="index">
    <td>{{ `${person.name.first} ${person.name.last}` }}</td>
    <td>
      <img :src="person.picture.medium" alt="фото" />
    </td>
    <td>{{ person.location.city }}</td>
    <td>{{ `${person.location.state} ${person.location.city}` }}</td>
    <td>{{ person.email }}</td>
    <td>{{ person.phone }}</td>
    <td>{{ new Intl.DateTimeFormat("default").format(new Date(person.registered.date)) }}</td>
  </tr>
</template>

<style scoped>
.table-text {
  width: 100%;
  text-align: center;
}
td {
  border: 1px solid #231d28;
  padding: 8px 12px;
  overflow-wrap: anywhere;
  white-space: normal;
  text-align: center;
}
</style>
