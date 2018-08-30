<template>
  <div class="nerdery-canvas-wrapper">
    <canvas ref="background-canvas"></canvas>
    <canvas ref="nerdery-canvas"></canvas>
    <slot></slot>
  </div>
</template>

<script>
import WebFont from 'webfontloader';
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

    const c = this.$refs['background-canvas'];
    const ctx = c.getContext('2d');
    var img = new Image();
    img.onload = function() {
        ctx.drawImage(img, 0, 0);
    }
    img.src = "/nerdery-01.svg";
    img.height = 100;
    img.width = 300;

    function displayText() {
      ctx.font="30px 'Press Start 2P'";
      var gradient=ctx.createLinearGradient(0,0,c.width,0);
      gradient.addColorStop("0","magenta");
      gradient.addColorStop("0.5","blue");
      gradient.addColorStop("1.0","red");
      // Fill with gradient
      ctx.fillStyle=gradient;
      ctx.fillText('The Nerdery: Final Nom', 0, 70);
      ctx.font="15px 'Press Start 2P'";
      ctx.fillStyle='black';
      ctx.fillText('Help the nerds get their Jimmy Johns!', 50, 100);
      ctx.font="12px 'Press Start 2P'";
      ctx.fillText('But don\'t go trying to sneak into production areas', 25, 120);
    }

    WebFont.load({
      google: {
        families: ['Press Start 2P']
      },
      active: function() {
        displayText();
      }
    });

    // //Current position
    // function writeMessage(canvas, message) {
    //   var context = canvas.getContext('2d');
    //   context.clearRect(0, 0, canvas.width, canvas.height);
    //   context.font = '18pt Calibri';
    //   context.fillStyle = 'black';
    //   context.fillText(message, 10, 25);
    // }
    // function getMousePos(canvas, evt) {
    //   var rect = canvas.getBoundingClientRect();
    //   return {
    //     x: evt.clientX - rect.left,
    //     y: evt.clientY - rect.top
    //   };
    // }
    // const nc = this.$refs['nerdery-canvas'];

    // nc.addEventListener('mousemove', function(evt) {
    //   var mousePos = getMousePos(nc, evt);
    //   var message = 'Mouse position: ' + mousePos.x + ',' + (700 - mousePos.y);
    //   writeMessage(nc, message);
    // }, false);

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
