<template>
  <div class="map">
    <nerdery-canvas width="100%" height="1500">
      <delivery-guy
        :x="game.positionX"
        :y="game.positionY"
      >
      </delivery-guy>
    </nerdery-canvas>
    <button @click="reset">RESET</button>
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
  methods: {
    reset() {
      this.$firestore.game.update({
        positionX: 415,
        positionY: 30,
      });
    },
  },
}
</script>

<style lang="scss" scoped>

</style>

