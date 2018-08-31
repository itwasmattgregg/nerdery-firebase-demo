<template>
  <div class="map">
    <nerdery-canvas width="100%" height="1500">
      <delivery-guy
        :x="game.positionX"
        :y="game.positionY"
      >
      </delivery-guy>
    </nerdery-canvas>
  </div>
</template>

<script>
import { rtdb } from '../firebase'
import NerderyCanvas from '../components/NerderyCanvas'
import DeliveryGuy from '../components/DeliveryGuy'

export default {
  name: 'Map',
  components: {
    NerderyCanvas,
    DeliveryGuy,
  },
  data() {
    return  {
      game: {}
    }
  },
  created() {
    const game = rtdb.ref('game')
    game.on('value', (snapshot) => {
      this.game = snapshot.val();
    });
  },
  // firestore: function() {
  //   return {
  //       game: db.collection('games').doc('zXHSOpiIn5Db5F0KV4C0'),
  //   }
  // },
}
</script>

