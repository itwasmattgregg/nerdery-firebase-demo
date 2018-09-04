<template>
  <div class="controls-container">
    {{conclusion}}
    <div class="controls">
      <button class="move up cbutton cbutton--complex cbutton--box cbutton--box-color-7 cbutton--effect-stana" :disabled="game.disabled" @click="goUp">
        <span class="arrow"></span>
        <span class="cbutton__helper">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <clipPath id="clip_shape_1">
              <path class="clip-ring" d="M50,24.188c-14.255,0-25.812,11.557-25.812,25.812 c0,14.255,11.557,25.812,25.812,25.812c14.255 0,25.812-11.558,25.812-25.812C75.812,35.745,64.255,24.188,50,24.188z M50,64.75 c-8.146,0-14.749-6.604-14.749-14.75c0-8.146,6.603-14.749,14.749-14.749c8.146,0,14.75,6.603,14.75,14.749 C64.75,58.146,58.146,64.75,50,64.75z"/>
            </clipPath>
            <g clip-path="url(#clip_shape_1)">
              <line x1="50" y1="89.75" x2="50" y2="75.75"/>
              <line x1="84.844" y1="70.132" x2="72.191" y2="62.828"/>
              <line x1="84.844" y1="29.956" x2="72.193" y2="37.259"/>
              <line x1="50" y1="9.25" x2="50" y2="24.25"/>
              <line x1="15.243" y1="70.132" x2="27.894" y2="62.829"/>
              <line x1="15.243" y1="29.956" x2="27.893" y2="37.258"/>
            </g>
          </svg><!-- there should be a better way to do this without repeating SVG information -->
        </span>
      </button>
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
      if (event.keyCode === 40) {
        this.goDown()
      } else if (event.keyCode === 38) {
        this.goUp()
      } else if (event.keyCode === 37) {
        this.goLeft()
      } else if (event.keyCode === 39) {
        this.goRight()
      }
    })
    rtdb.ref('.info/connected').on('value', (snapshot) => {
        if (snapshot.val() == false) {
            return;
        } else {
          this.presenceRef = rtdb.ref('loggedOnUsers').push()
          this.presenceRef.set({ presence: true })
        }
    })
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
    position: relative;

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
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    opacity: 0;
    pointer-events: none;
  }

  .cbutton--effect-stana line {
    fill: none;
    stroke-width: 2;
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

