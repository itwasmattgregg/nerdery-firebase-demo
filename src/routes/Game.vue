<template>
  <div>
    <gameMap></gameMap>
    <button class="enable-button" @click="toggle">{{game.disabled ? 'ENABLE' : 'DISABLE'}}</button>
    <button class="reset-button" :class="{fixed: isWin}" @click="reset">RESET</button>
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
  methods: {
    reset() {
      this.$firestore.game.update({
        positionX: 405,
        positionY: 30,
      });
    },
    toggle() {
      this.$firestore.game.update({
        disabled: !this.game.disabled,
      });
    },
  },
}
</script>

<style>
button {
  background-color: teal;
  border: none;
  padding: 5px 25px;
  margin-top: 20px;
  margin-left: 10px;
  margin-right: 10px;
  color: white;
}
.fixed {
  z-index: 1;
  position: fixed;
}
.reset-button.fixed {
  left: 50%;
  top: 60%;
  padding: 20px 50px;
  font-size: 18px;
  transform: translateX(-50%);
}

</style>
