<template>
  <div class="layover">
    <div class="overlay"></div>
    <div class="winners-banner">
      WINNER
    </div>
  </div>
</template>

<script>
export default {
  name: 'Win',
}
</script>

<style lang="scss" scoped>
  @import url('https://fonts.googleapis.com/css?family=Press+Start+2P');

  .layover {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
  }

  .overlay {
    height: 100%;
    width: 100%;
    background-color: rgba(255,255,255,0.3);
    position: absolute;
  }

  .winners-banner {
    font-family: 'Press Start 2P', cursive;
    font-size: 10em;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity:1;
    animation: flickerAnimation 1s infinite;
  }

  @keyframes flickerAnimation { /* flame pulses */
    0%   { opacity:1; }
    50%  { opacity:0; }
    100% { opacity:1; }
  }
</style>

