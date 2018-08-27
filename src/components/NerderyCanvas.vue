<template>
  <div class="nerdery-canvas-wrapper">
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
    
  }
}
</script>

<style>

</style>
