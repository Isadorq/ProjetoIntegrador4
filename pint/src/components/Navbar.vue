<template>
  <nav class="navbar">
    <div class="left">
      <img src="../assets/Logo _STILW_ em fundo roxo 1.png" alt="" width="80px" height="auto">
    </div>

    <div class="user"></div>
  </nav>
</template>

<script setup lang="ts"></script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between; 
  align-items: center;
  background-color: #4C1D95;
  color: white;
  padding: 5px 30px;
}

.left {
  display: flex;
  gap: 20px;
}

.nav-item {
  text-decoration: none;
  color: white;
  font-weight: 600;
}

.nav-item.router-link-active {
  border-bottom: 2px solid white;
}

.user {
  width: 40px;
  height: 40px;
  border-radius: 50%;   
  background-color: black; 
}

.user:hover {
    cursor: pointer;
}

body {
    font-family: poppins;
    background-color: #C4B5FD;
}

</style>
