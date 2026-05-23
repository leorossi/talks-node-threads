<template>
  <div class="global-bottom">
    <span class="bottom-title">NodeJS - More Threads Than You Think</span>
    <a href="https://platformatic.dev" target="_blank">
      <img src="../assets/plt-logo-inverted.svg" class="bottom-logo" />
    </a>
  </div>
</template>

<style scoped>
.global-bottom {
  position: fixed;
  bottom: 0.9rem;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2.2rem;
  pointer-events: none;
  z-index: 100;
}

.bottom-title {
  font-size: 0.65rem;
  opacity: 0.4;
  letter-spacing: 0.03em;
}

.bottom-logo {
  height: 1.4rem;
  opacity: 0.7;
}
</style>
