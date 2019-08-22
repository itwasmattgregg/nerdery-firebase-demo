<template>
  <div>
    <gameMap></gameMap>
    <button class="enable-button" @click="toggleDisable">{{game.disabled ? 'ENABLE' : 'DISABLE'}}</button>
    <button class="reset-button" :class="{fixed: isWin || lost}" @click="reset">RESET</button>
    Total Players: {{numPlayers}}
    Total Moves: {{totalMoves}}
    <win v-if="isWin"></win>
    <lost v-if="lost"></lost>
  </div>
</template>

<script>
import { rtdb } from '../firebase'
import GameMap from '../components/Map'
import Win from '../components/Win'
import Lost from '../components/Lost'
import inside from 'point-in-polygon'

export default {
  name: 'Game',
  data() {
    return  {
      game: {
        positionX: this.startX,
        positionY: this.startY
      },
      startX: 405,
      startY: 30,
      changeX: 0,
      changeY: 0,
      numPlayers: 0,
      totalMoves: 0,
    }
  },
  components: {
    GameMap,
    Win,
    Lost,
  },
  created() {
    const gameRef = rtdb.ref('game')
    gameRef.on('value', (snapshot) => {
      this.game = snapshot.val();
    });
    const movesRef = rtdb.ref('moves');
    movesRef.on('child_added', (data) => {
      rtdb.ref('moves/' + data.key).on('child_added', data => {
        this.changeX = this.changeX + data.val().x
        this.changeY = this.changeY + data.val().y
        this.totalMoves++

        gameRef.update({
          positionX: this.startX + this.changeX,
          positionY: this.startY + this.changeY,
        })
      })
    });

    const playersRef = rtdb.ref('loggedOnUsers')
    playersRef.on('child_added', () => { this.numPlayers++ })
    playersRef.on('child_removed', () => { this.numPlayers-- })

  },
  computed: {
    isWin: function () {
      const point = {
        x: this.game.positionX + 3,
        y: this.game.positionY + 3,
      };

      const winRectangle = {
        x1: 381,
        x2: 442,
        y1: 255,
        y2: 291
      };

      const result = (point.x >= winRectangle.x1 && point.x < winRectangle.x2) && (point.y >= winRectangle.y1 && point.y < winRectangle.y2)

      if (result) {
        this.disable()
        rtdb.ref('game').update({
          conclusion: 'win',
        });
      }
      return result
    },
    lost: function () {
      const point = [
        this.game.positionX + 3,
        this.game.positionY + 3,
      ];

      const poly1 = [ [397, 27], [410, 43], [411, 97], [354, 97], [354, 120], [382, 120], [382,171], [309, 172], [293, 152], [272, 153], [272, 172], [293, 194], [327, 194], [327, 237], [372, 292], [262, 460], [23, 460], [23, 1] ];
      const poly2 = [ [407, 115], [476, 115], [476, 172], [407, 172] ]
      const poly3 = [ [465, 1], [467, 29], [512, 30], [512, 171], [524, 170], [524, 192], [478, 192], [478, 291], [584, 291], [696, 424], [696, 697], [956, 697], [956, 1] ]

      const result = (inside(point, poly1) || inside(point, poly2) || inside(point, poly3));

      if (result) {
        this.disable()
        rtdb.ref('game').update({
          conclusion: 'lose',
        });
      }
      return result
    },
  },
  methods: {
    reset() {
      rtdb.ref('moves').set({});
      this.changeX = 0
      this.changeY = 0
      this.totalMoves = 0
      rtdb.ref('game').set({
        positionX: this.startX,
        positionY: this.startY,
        disabled: true,
      });
    },
    toggleDisable() {
      this.disable(!this.game.disabled)
    },
    disable(setTo = true) {
      rtdb.ref('game').update({
        disabled: setTo,
      });
    }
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
