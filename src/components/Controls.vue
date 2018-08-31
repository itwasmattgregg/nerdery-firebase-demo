<template>
  <div class="controls-container">
    {{conclusion}}
    <div class="controls">
      <button class="move up" :disabled="game.disabled" @click="goUp"><span class="arrow"></span></button>
      <button class="move right" :disabled="game.disabled" @click="goRight"><span class="arrow"></span></button>
      <button class="move down" :disabled="game.disabled" @click="goDown"><span class="arrow"></span></button>
      <button class="move left" :disabled="game.disabled" @click="goLeft"><span class="arrow"></span></button>
    </div>
  </div>
</template>

<script>
import { rtdb } from '../firebase'

export default {
  name: 'Controls',
  data() {
    return  {
      game: {},
      personalMovesRef: null,
      presenceRef: null,
    }
  },
  computed: {
    conclusion: function() {
      if(this.game.conclusion === 'win') {
        return 'You win at all the things!! Nerds everywhere commend your bravery and button mashing prowess! But that might just be their delicious sandwich talking.'
      } else if(this.game.conclusion === 'lose') {
        return 'wa wa. You lost. The Nerds go hungry and you go to jail because you went somewhere you weren\'t supposed to go.'
      } else {
        return '';
      }
    }
  },
  created() {
    const game = rtdb.ref('game')
    game.on('value', (snapshot) => {
      this.game = snapshot.val()
    })
  },
  mounted() {
    window.addEventListener('keyup', (event) => {
      // If down arrow was pressed...
      if (event.keyCode === 40) {
        this.goDown();
      } else if (event.keyCode === 38) {
        this.goUp();
      } else if (event.keyCode === 37) {
        this.goLeft();
      } else if (event.keyCode === 39) {
        this.goRight();
      }
    });
    rtdb.ref('.info/connected').on('value', (snapshot) => {
        // If we're not currently connected, don't do anything.
        if (snapshot.val() == false) {
            return;
        } else {
          this.presenceRef = rtdb.ref('loggedOnUsers').push()
          this.presenceRef.set({ presence: true })
        }
    });
    window.onbeforeunload = () => {
      this.presenceRef.set({})
    }
  },
  beforeDestroy() {
    this.presenceRef.set({})
  },
  methods:{
    moveTransaction(moveX, moveY) {
      if (this.game.disabled) {
        return;
      }

      if (!this.personalMovesRef) {
        this.personalMovesRef = rtdb.ref('moves').push()
      }

      const newMoveRef = this.personalMovesRef.push()
      newMoveRef.update({
          x: moveX,
          y: moveY,
      })

    },
    goLeft(e) {
      this.preventDoubleTap(e);
      this.moveTransaction(-1, 0)
    },
    goRight(e) {
      this.preventDoubleTap(e);
      this.moveTransaction(1, 0)
    },
    goUp(e) {
      this.preventDoubleTap(e);
      this.moveTransaction(0, 1)
    },
    goDown(e) {
      this.preventDoubleTap(e);
      this.moveTransaction(0, -1)
    },
    preventDoubleTap(e) {
      if(e) {
        e.preventDefault();
      }
    },
  }
}
</script>

<style lang="scss" scoped>
  .controls-container {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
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

    &:active {
      box-shadow: inset 0 0 3px 1px rgba(0,0,0,0.3);
    }

    &:disabled,
    &[disabled] {
      background-color: gray;

      & .arrow:after {
        background-color: gray;
      }
    }
  }
  .cbutton--effect-stana .cbutton__helper {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -40px 0 0 -40px;
    width: 80px;
    height: 80px;
    opacity: 0;
    pointer-events: none;
  }

  .cbutton--effect-stana line {
    fill: none;
    stroke-width: 2;
  }

  .cbutton--box-color-7 line {
    stroke: #0077ff;
  }

  .cbutton--box-color-8 line {
    stroke: #7bff00;
  }

  .cbutton--box-color-9 line {
    stroke: #fff;
  }

  .clip-ring {
      -webkit-transform-origin: 50% 50%;
      transform-origin: 50% 50%;
  }

  .cbutton--effect-stana.cbutton--click .cbutton__helper {
    -webkit-animation: anim-effect-stana 0.4s ease-in forwards;
    animation: anim-effect-stana 0.4s ease-in forwards;
  }

  @-webkit-keyframes anim-effect-stana {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.3;

      -webkit-animation-timing: ease-out;
      animation-timing: ease-out;
    }
  }

  @keyframes anim-effect-stana {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.3;

      -webkit-animation-timing: ease-out;
      animation-timing: ease-out;
    }
  }

  .cbutton--effect-stana.cbutton--click .clip-ring {
    -webkit-transition: -webkit-transform 0.4s ease-in-out;
      transition: transform 0.4s ease-in-out;
    -webkit-transform: scale3d(3, 3, 1);
    transform: scale3d(3, 3, 1);
  }
</style>

