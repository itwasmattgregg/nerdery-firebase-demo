<template>
  <div class="controls-container">
    <div class="controls">
      <button class="move up" :disabled="game.disabled" @click="goUp"><span class="arrow"></span></button>
      <button class="move right" :disabled="game.disabled" @click="goRight"><span class="arrow"></span></button>
      <button class="move down" :disabled="game.disabled" @click="goDown"><span class="arrow"></span></button>
      <button class="move left" :disabled="game.disabled" @click="goLeft"><span class="arrow"></span></button>
    </div>
  </div>
</template>

<script>
import { db } from '../firebase'

export default {
  name: 'Controls',
  firestore: function() {
    return {
        game: db.collection('games').doc('zXHSOpiIn5Db5F0KV4C0'),
    }
  },
  mounted() {
    this.$firestore.game.onSnapshot(function(doc) {
        console.log("Current data: ", doc.data());
    });
  },
  methods:{
    moveTransaction(moveX, moveY) {
      const moveRef = db.collection('games').doc('zXHSOpiIn5Db5F0KV4C0').collection('moves').doc();

      db.runTransaction(transaction => {
        return transaction.get(this.$firestore.game).then(res => {
          if(!res.exists) {
            throw 'Doc does not exist!'
          }

          const newXPosition = res.data().positionX + moveX
          const newYPosition = res.data().positionY + moveY

          transaction.update(this.$firestore.game, {
            positionX: newXPosition,
            positionY: newYPosition,
          })
          transaction.set(moveRef, {
            move: {
              moveX,
              moveY,
            },
          })
          // navigator.vibrate(50);
        })
        .catch(function(error) {
          // eslint-disable-next-line
          console.log("Transaction failed: ", error);
        });
      })
    },
    goLeft(e) {
      e.preventDefault();
      this.moveTransaction(-1, 0)
    },
    goRight(e) {
      e.preventDefault();
      this.moveTransaction(1, 0)
    },
    goUp(e) {
      e.preventDefault();
      this.moveTransaction(0, 1)
    },
    goDown(e) {
      e.preventDefault();
      this.moveTransaction(0, -1)
    }
  }
}
</script>

<style lang="scss" scoped>
  .controls-container {
    display: flex;
    justify-content: center;
  }

  .controls {
    --content-width: 95vw;
    --gutter: 10px;
    --columns: 3;

    --row-size: calc(
      ( var(--content-width) - (var(--gutter) * (var(--columns) - 1))
      ) / var(--columns)
    );

    display: grid;

    width: 100%;
    max-width: var(--content-width);

    grid-template-columns: repeat(var(--columns), 1fr);
    grid-auto-rows: var(--row-size);

    grid-column-gap: var(--gutter);
    grid-row-gap: var(--gutter);

    @media (min-width: 800px) {
      --content-width: 40vw;
    }
  }

  .move {
    background: teal;
    border: none;
    display: flex;
    border-radius: 5px;
    align-items: center;
    justify-content: center;
    font-size: 16px;

    .arrow {
      width: 0;
      height: 0;
      padding-bottom: 25%;
      padding-left: 25%;
      background: white;
      position: relative;
      display: block;
      transform: rotate(45deg);

      &:after {
        content: '';
        display: block;
        width: 100%;
        height: 100%;
        top: 25%;
        left: 25%;
        position: absolute;
        background: teal;
      }
    }
    &.up {
      grid-column-start: 2;
      grid-row-start: 1;
    }
    &.down {
      grid-column-start: 2;
      grid-row-start: 3;

      .arrow {
        transform: rotate(225deg);
      }
    }
    &.left {
      grid-column-start: 1;
      grid-row-start: 2;

      .arrow {
        transform: rotate(-45deg);
      }
    }
    &.right {
      grid-column-start: 3;
      grid-row-start: 2;

      .arrow {
        transform: rotate(135deg);
      }
    }
    &:disabled,
    &[disabled] {
      background-color: gray;

      & .arrow:after {
        background-color: gray;
      }
    }
  }
</style>

