<script setup lang="ts">
import { UserTableBody } from "../../entities/UserTableBody";
</script>

<script setup lang="ts"></script>

<template>
  <div class="table-wrapper">
    <Table>
      <thead class="thead">
        <tr>
          <th>name</th>
          <th>picture</th>
          <th>city</th>
          <th>location</th>
          <th>email</th>
          <th>phone</th>
          <th>registered date</th>
        </tr>
      </thead>
      <tbody>
        <UserTableBody />
      </tbody>
    </Table>
  </div>
</template>
<style scoped>
.table-wrapper {
  width: 100%;
  overflow-x: auto;
}
table {
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
  table-layout: fixed;
}

.thead {
  background-color: #231d28;
}

th,
td {
  border: 1px solid #231d28;
  padding: 8px 12px;
  overflow-wrap: anywhere;
  white-space: normal;
  text-align: center;
}
</style>
