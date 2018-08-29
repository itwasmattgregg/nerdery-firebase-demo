<template>
  <div>
    <gameMap></gameMap>
    <win v-if="isWin"></win>
  </div>
</template>

<script>
import { db } from '../firebase'
import GameMap from '../components/Map'
import Win from '../components/Win'

export default {
  name: 'Game',
  components: {
    GameMap,
    Win,
  },
  firestore: function() {
    return {
        game: db.collection('games').doc('zXHSOpiIn5Db5F0KV4C0'),
    }
  },
  watch: {
    isWin: function (val) {
        alert("yes, computed property changed", val)
      }
  },
  computed: {
    isWin: function () {
      const point = {
        x: this.game.positionX,
        y: this.game.positionY,
      };
      const winRectangle = {
        x1: 381,
        x2: 442,
        y1: 255,
        y2: 291
      };
      return (point.x >= winRectangle.x1 && point.x < winRectangle.x2) && (point.y >= winRectangle.y1 && point.y < winRectangle.y2);
    },
  },
}
</script>

<style>

</style>
