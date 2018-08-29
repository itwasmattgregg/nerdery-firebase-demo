<template>
  <div class="nerdery-canvas-wrapper">
    <canvas ref="background-canvas"></canvas>
    <canvas ref="nerdery-canvas"></canvas>
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'NerderyCanvas',
  data() {
    return {
      // By creating the provider in the data property, it becomes reactive,
      // so child components will update when `context` changes.
      provider: {
        // This is the CanvasRenderingContext that children will draw to.
        context: null
      }
    }
  },

  // Allows any child component to `inject: ['provider']` and have access to it.
  provide () {
    return {
      provider: this.provider
    }
  },

  mounted () {
    // We can't access the rendering context until the canvas is mounted to the DOM.
    // Once we have it, provide it to all child components.
    this.provider.context = this.$refs['nerdery-canvas'].getContext('2d')

    // Resize the canvas to fit its parent's width.
    this.$refs['nerdery-canvas'].width = this.$refs['nerdery-canvas'].parentElement.clientWidth
    this.$refs['nerdery-canvas'].height = this.$refs['nerdery-canvas'].parentElement.clientHeight

    this.$refs['background-canvas'].width = this.$refs['background-canvas'].parentElement.clientWidth
    this.$refs['background-canvas'].height = this.$refs['background-canvas'].parentElement.clientHeight

    const ctx = this.$refs['background-canvas'].getContext('2d');
    var img = new Image();
    img.onload = function() {
        ctx.drawImage(img, 0, 0);
    }
    img.src = "/nerdery-01.svg";
    img.height = 100;
    img.width = 300;

  }
}
</script>

<style>
  .nerdery-canvas-wrapper {
    height: 700px;
    width: 1000px;
    margin: auto;
    position: relative;
  }

  canvas {
    position: absolute;
    top: 0;
    left: 0;
  }

</style>
