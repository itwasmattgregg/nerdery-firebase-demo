<template>
  <div class="map">
    <nerdery-canvas width="100%" height="600">
      <delivery-guy
        :x="game.positionX"
        :y="game.positionY"
      >
      </delivery-guy>
    </nerdery-canvas>
  </div>
</template>

<script>
import { db } from '../firebase'
import NerderyCanvas from '../components/NerderyCanvas'
import DeliveryGuy from '../components/DeliveryGuy'

export default {
  name: 'Map',
  components: {
    NerderyCanvas,
    DeliveryGuy,
  },
  firestore: function() {
    return {
        game: db.collection('games').doc('zXHSOpiIn5Db5F0KV4C0'),
    }
  },
  mounted() {
  //   var point_size = 4;
  //   var font_size = "20px";
  //   var c = document.getElementById("map");
  //   var ctx = c.getContext("2d");
  //   let x = 20;
  //   let y = 20;
    
  //   function drawPoint(angle,distance,label){
  //       ctx.beginPath();
  //       ctx.arc(x, y, point_size, 0, 2 * Math.PI);
  //       ctx.fill();

  //       ctx.font = font_size;
  //       ctx.fillText(label,x + 10,y);
  //   }

  //   // Border
  //   ctx.strokeRect(0, 0, c.width, c.height);

  //   //Execution
  //   drawPoint(0,1,"JJ's Delivery Guy");
  },
}
</script>

<style lang="scss" scoped>
  
</style>

