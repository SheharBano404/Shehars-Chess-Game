// ── PIECE VALUES & ICONS ──
const PIECE_VALUES = {
  pawn: 1, knight: 3, bishop: 3, rook: 5, queen: 9, king: 0
};

const PIECE_ICONS = {
  w_pawn: '♟', w_rook: '♜', w_knight: '♞',
  w_bishop: '♝', w_queen: '♛', w_king: '♚',
  b_pawn: '♙', b_rook: '♖', b_knight: '♘',
  b_bishop: '♗', b_queen: '♕', b_king: '♔'
};

// ── SCORE STATE ──
let scores = { w: 0, b: 0 };

function getPieceValue(pieceName) {
  if (!pieceName || pieceName === 'null') return 0;
  for (let type of ['queen', 'rook', 'bishop', 'knight', 'pawn', 'king']) {
    if (pieceName.includes(type)) return PIECE_VALUES[type];
  }
  return 0;
}

function getPieceIcon(pieceName) {
  return PIECE_ICONS[pieceName] || '';
}

// ── UPDATE SCORES UI ──
function updateScores(capturedPieceName) {
  const val = getPieceValue(capturedPieceName);
  const capturingPlayer = main.variables.turn;

  scores[capturingPlayer] += val;

  const icon = getPieceIcon(capturedPieceName);

  if (capturingPlayer === 'w') {
    $('#white-captured').append('<span>' + icon + '</span>');
    const el = document.getElementById('white-score');
    el.textContent = scores.w;
    el.classList.remove('score-pop');
    void el.offsetWidth;
    el.classList.add('score-pop');
  } else {
    $('#black-captured').append('<span>' + icon + '</span>');
    const el = document.getElementById('black-score');
    el.textContent = scores.b;
    el.classList.remove('score-pop');
    void el.offsetWidth;
    el.classList.add('score-pop');
  }

  const maxPts = 39;
  document.getElementById('white-adv-bar').style.width = Math.min((scores.w / maxPts) * 100, 100) + '%';
  document.getElementById('black-adv-bar').style.width = Math.min((scores.b / maxPts) * 100, 100) + '%';
}

// ── ACTIVE TURN INDICATOR ──
function setActiveTurn(turn) {
  if (turn === 'w') {
    $('#white-panel').addClass('active-turn');
    $('#black-panel').removeClass('active-turn');
  } else {
    $('#black-panel').addClass('active-turn');
    $('#white-panel').removeClass('active-turn');
  }
}

// ══════════════════════════════════════
// WINNER POPUP
// ══════════════════════════════════════
function showWinner(winner) {
  const label = winner === 'w' ? 'White' : 'Black';
  document.getElementById('popup-player-name').textContent = label;

  // crown icon matches winner's king
  document.querySelector('.popup-crown').textContent = winner === 'w' ? '♔' : '♚';

  document.getElementById('popup-w-score').textContent = scores.w;
  document.getElementById('popup-b-score').textContent = scores.b;

  document.getElementById('popup-w-card').classList.toggle('winner-card', winner === 'w');
  document.getElementById('popup-b-card').classList.toggle('winner-card', winner === 'b');

  spawnConfetti();
  document.getElementById('winner-overlay').classList.remove('hidden');
}

function spawnConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  // theme-aligned colors: cyan, gold, blue, purple, soft white
  const colors = ['#07f7ff', '#e2b96f', '#3a86ff', '#a78bfa', 'rgba(255,255,255,0.6)', '#4ade80', '#445ea5'];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    const size = Math.random() * 8 + 5;
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '3px'};
      animation-duration: ${1.8 + Math.random() * 2}s;
      animation-delay: ${Math.random() * 1}s;
    `;
    container.appendChild(piece);
  }
}

function restartGame() {
  // hide popup
  document.getElementById('winner-overlay').classList.add('hidden');

  // reset scores
  scores = { w: 0, b: 0 };
  document.getElementById('white-score').textContent = '0';
  document.getElementById('black-score').textContent = '0';
  document.getElementById('white-captured').innerHTML = '';
  document.getElementById('black-captured').innerHTML = '';
  document.getElementById('white-adv-bar').style.width = '0%';
  document.getElementById('black-adv-bar').style.width = '0%';

  // reset turn
  main.variables.turn = 'w';
  main.variables.selectedpiece = '';
  main.variables.highlighted = [];
  $('#turn').html("It's White's Turn!");
  setActiveTurn('w');

  // reset pieces
  const freshPieces = {
    w_king: { position: '5_1', img: '&#9812;', captured: false, moved: false, type: 'w_king' },
    w_queen: { position: '4_1', img: '&#9813;', captured: false, moved: false, type: 'w_queen' },
    w_bishop1: { position: '3_1', img: '&#9815;', captured: false, moved: false, type: 'w_bishop' },
    w_bishop2: { position: '6_1', img: '&#9815;', captured: false, moved: false, type: 'w_bishop' },
    w_knight1: { position: '2_1', img: '&#9816;', captured: false, moved: false, type: 'w_knight' },
    w_knight2: { position: '7_1', img: '&#9816;', captured: false, moved: false, type: 'w_knight' },
    w_rook1: { position: '1_1', img: '&#9814;', captured: false, moved: false, type: 'w_rook' },
    w_rook2: { position: '8_1', img: '&#9814;', captured: false, moved: false, type: 'w_rook' },
    w_pawn1: { position: '1_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn2: { position: '2_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn3: { position: '3_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn4: { position: '4_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn5: { position: '5_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn6: { position: '6_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn7: { position: '7_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    w_pawn8: { position: '8_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
    b_king: { position: '5_8', img: '&#9818;', captured: false, moved: false, type: 'b_king' },
    b_queen: { position: '4_8', img: '&#9819;', captured: false, moved: false, type: 'b_queen' },
    b_bishop1: { position: '3_8', img: '&#9821;', captured: false, moved: false, type: 'b_bishop' },
    b_bishop2: { position: '6_8', img: '&#9821;', captured: false, moved: false, type: 'b_bishop' },
    b_knight1: { position: '2_8', img: '&#9822;', captured: false, moved: false, type: 'b_knight' },
    b_knight2: { position: '7_8', img: '&#9822;', captured: false, moved: false, type: 'b_knight' },
    b_rook1: { position: '1_8', img: '&#9820;', captured: false, moved: false, type: 'b_rook' },
    b_rook2: { position: '8_8', img: '&#9820;', captured: false, moved: false, type: 'b_rook' },
    b_pawn1: { position: '1_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn2: { position: '2_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn3: { position: '3_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn4: { position: '4_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn5: { position: '5_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn6: { position: '6_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn7: { position: '7_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
    b_pawn8: { position: '8_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' }
  };
  main.variables.pieces = freshPieces;
  main.methods.gamesetup();
}

// ── MAIN GAME OBJECT ──
let main = {
  variables: {
    turn: 'w',
    selectedpiece: '',
    highlighted: [],
    pieces: {
      w_king: { position: '5_1', img: '&#9812;', captured: false, moved: false, type: 'w_king' },
      w_queen: { position: '4_1', img: '&#9813;', captured: false, moved: false, type: 'w_queen' },
      w_bishop1: { position: '3_1', img: '&#9815;', captured: false, moved: false, type: 'w_bishop' },
      w_bishop2: { position: '6_1', img: '&#9815;', captured: false, moved: false, type: 'w_bishop' },
      w_knight1: { position: '2_1', img: '&#9816;', captured: false, moved: false, type: 'w_knight' },
      w_knight2: { position: '7_1', img: '&#9816;', captured: false, moved: false, type: 'w_knight' },
      w_rook1: { position: '1_1', img: '&#9814;', captured: false, moved: false, type: 'w_rook' },
      w_rook2: { position: '8_1', img: '&#9814;', captured: false, moved: false, type: 'w_rook' },
      w_pawn1: { position: '1_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn2: { position: '2_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn3: { position: '3_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn4: { position: '4_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn5: { position: '5_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn6: { position: '6_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn7: { position: '7_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      w_pawn8: { position: '8_2', img: '&#9817;', captured: false, moved: false, type: 'w_pawn' },
      b_king: { position: '5_8', img: '&#9818;', captured: false, moved: false, type: 'b_king' },
      b_queen: { position: '4_8', img: '&#9819;', captured: false, moved: false, type: 'b_queen' },
      b_bishop1: { position: '3_8', img: '&#9821;', captured: false, moved: false, type: 'b_bishop' },
      b_bishop2: { position: '6_8', img: '&#9821;', captured: false, moved: false, type: 'b_bishop' },
      b_knight1: { position: '2_8', img: '&#9822;', captured: false, moved: false, type: 'b_knight' },
      b_knight2: { position: '7_8', img: '&#9822;', captured: false, moved: false, type: 'b_knight' },
      b_rook1: { position: '1_8', img: '&#9820;', captured: false, moved: false, type: 'b_rook' },
      b_rook2: { position: '8_8', img: '&#9820;', captured: false, moved: false, type: 'b_rook' },
      b_pawn1: { position: '1_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn2: { position: '2_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn3: { position: '3_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn4: { position: '4_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn5: { position: '5_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn6: { position: '6_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn7: { position: '7_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' },
      b_pawn8: { position: '8_7', img: '&#9823;', captured: false, moved: false, type: 'b_pawn' }
    }
  },

  methods: {

    gamesetup: function () {
      $('.gamecell').attr('chess', 'null').html('');
      for (let gp in main.variables.pieces) {
        $('#' + main.variables.pieces[gp].position).html(main.variables.pieces[gp].img);
        $('#' + main.variables.pieces[gp].position).attr('chess', gp);
      }
    },

    moveoptions: function (selectedpiece) {
      let position = {
        x: main.variables.pieces[selectedpiece].position.split('_')[0],
        y: main.variables.pieces[selectedpiece].position.split('_')[1]
      };
      let options = [], coordinates = [], startpoint = main.variables.pieces[selectedpiece].position;
      let c1, c2, c3, c4, c5, c6, c7, c8;

      if (main.variables.highlighted.length !== 0) {
        main.methods.togglehighlight(main.variables.highlighted);
      }

      switch (main.variables.pieces[selectedpiece].type) {

        case 'w_king':
          if ($('#6_1').attr('chess') === 'null' && $('#7_1').attr('chess') === 'null' &&
            main.variables.pieces['w_king'].moved === false && main.variables.pieces['w_rook2'].moved === false) {
            coordinates = [{ x: 1, y: 1 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: -1 }, { x: -1, y: -1 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 2, y: 0 }]
              .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          } else {
            coordinates = [{ x: 1, y: 1 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: -1 }, { x: -1, y: -1 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: 1 }]
              .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          }
          options = main.methods.options(startpoint, coordinates, main.variables.pieces[selectedpiece].type).slice(0);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'b_king':
          if ($('#6_8').attr('chess') === 'null' && $('#7_8').attr('chess') === 'null' &&
            main.variables.pieces['b_king'].moved === false && main.variables.pieces['b_rook2'].moved === false) {
            coordinates = [{ x: 1, y: 1 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: -1 }, { x: -1, y: -1 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 2, y: 0 }]
              .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          } else {
            coordinates = [{ x: 1, y: 1 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: -1 }, { x: -1, y: -1 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: 1 }]
              .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          }
          options = main.methods.options(startpoint, coordinates, main.variables.pieces[selectedpiece].type).slice(0);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'w_queen':
          c1 = main.methods.w_options(position, [{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 4 }, { x: 5, y: 5 }, { x: 6, y: 6 }, { x: 7, y: 7 }]);
          c2 = main.methods.w_options(position, [{ x: 1, y: -1 }, { x: 2, y: -2 }, { x: 3, y: -3 }, { x: 4, y: -4 }, { x: 5, y: -5 }, { x: 6, y: -6 }, { x: 7, y: -7 }]);
          c3 = main.methods.w_options(position, [{ x: -1, y: 1 }, { x: -2, y: 2 }, { x: -3, y: 3 }, { x: -4, y: 4 }, { x: -5, y: 5 }, { x: -6, y: 6 }, { x: -7, y: 7 }]);
          c4 = main.methods.w_options(position, [{ x: -1, y: -1 }, { x: -2, y: -2 }, { x: -3, y: -3 }, { x: -4, y: -4 }, { x: -5, y: -5 }, { x: -6, y: -6 }, { x: -7, y: -7 }]);
          c5 = main.methods.w_options(position, [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 7, y: 0 }]);
          c6 = main.methods.w_options(position, [{ x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 0, y: 4 }, { x: 0, y: 5 }, { x: 0, y: 6 }, { x: 0, y: 7 }]);
          c7 = main.methods.w_options(position, [{ x: -1, y: 0 }, { x: -2, y: 0 }, { x: -3, y: 0 }, { x: -4, y: 0 }, { x: -5, y: 0 }, { x: -6, y: 0 }, { x: -7, y: 0 }]);
          c8 = main.methods.w_options(position, [{ x: 0, y: -1 }, { x: 0, y: -2 }, { x: 0, y: -3 }, { x: 0, y: -4 }, { x: 0, y: -5 }, { x: 0, y: -6 }, { x: 0, y: -7 }]);
          options = c1.concat(c2, c3, c4, c5, c6, c7, c8);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'b_queen':
          c1 = main.methods.b_options(position, [{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 4 }, { x: 5, y: 5 }, { x: 6, y: 6 }, { x: 7, y: 7 }]);
          c2 = main.methods.b_options(position, [{ x: 1, y: -1 }, { x: 2, y: -2 }, { x: 3, y: -3 }, { x: 4, y: -4 }, { x: 5, y: -5 }, { x: 6, y: -6 }, { x: 7, y: -7 }]);
          c3 = main.methods.b_options(position, [{ x: -1, y: 1 }, { x: -2, y: 2 }, { x: -3, y: 3 }, { x: -4, y: 4 }, { x: -5, y: 5 }, { x: -6, y: 6 }, { x: -7, y: 7 }]);
          c4 = main.methods.b_options(position, [{ x: -1, y: -1 }, { x: -2, y: -2 }, { x: -3, y: -3 }, { x: -4, y: -4 }, { x: -5, y: -5 }, { x: -6, y: -6 }, { x: -7, y: -7 }]);
          c5 = main.methods.b_options(position, [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 7, y: 0 }]);
          c6 = main.methods.b_options(position, [{ x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 0, y: 4 }, { x: 0, y: 5 }, { x: 0, y: 6 }, { x: 0, y: 7 }]);
          c7 = main.methods.b_options(position, [{ x: -1, y: 0 }, { x: -2, y: 0 }, { x: -3, y: 0 }, { x: -4, y: 0 }, { x: -5, y: 0 }, { x: -6, y: 0 }, { x: -7, y: 0 }]);
          c8 = main.methods.b_options(position, [{ x: 0, y: -1 }, { x: 0, y: -2 }, { x: 0, y: -3 }, { x: 0, y: -4 }, { x: 0, y: -5 }, { x: 0, y: -6 }, { x: 0, y: -7 }]);
          options = c1.concat(c2, c3, c4, c5, c6, c7, c8);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'w_bishop':
          c1 = main.methods.w_options(position, [{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 4 }, { x: 5, y: 5 }, { x: 6, y: 6 }, { x: 7, y: 7 }]);
          c2 = main.methods.w_options(position, [{ x: 1, y: -1 }, { x: 2, y: -2 }, { x: 3, y: -3 }, { x: 4, y: -4 }, { x: 5, y: -5 }, { x: 6, y: -6 }, { x: 7, y: -7 }]);
          c3 = main.methods.w_options(position, [{ x: -1, y: 1 }, { x: -2, y: 2 }, { x: -3, y: 3 }, { x: -4, y: 4 }, { x: -5, y: 5 }, { x: -6, y: 6 }, { x: -7, y: 7 }]);
          c4 = main.methods.w_options(position, [{ x: -1, y: -1 }, { x: -2, y: -2 }, { x: -3, y: -3 }, { x: -4, y: -4 }, { x: -5, y: -5 }, { x: -6, y: -6 }, { x: -7, y: -7 }]);
          options = c1.concat(c2, c3, c4);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'b_bishop':
          c1 = main.methods.b_options(position, [{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 4 }, { x: 5, y: 5 }, { x: 6, y: 6 }, { x: 7, y: 7 }]);
          c2 = main.methods.b_options(position, [{ x: 1, y: -1 }, { x: 2, y: -2 }, { x: 3, y: -3 }, { x: 4, y: -4 }, { x: 5, y: -5 }, { x: 6, y: -6 }, { x: 7, y: -7 }]);
          c3 = main.methods.b_options(position, [{ x: -1, y: 1 }, { x: -2, y: 2 }, { x: -3, y: 3 }, { x: -4, y: 4 }, { x: -5, y: 5 }, { x: -6, y: 6 }, { x: -7, y: 7 }]);
          c4 = main.methods.b_options(position, [{ x: -1, y: -1 }, { x: -2, y: -2 }, { x: -3, y: -3 }, { x: -4, y: -4 }, { x: -5, y: -5 }, { x: -6, y: -6 }, { x: -7, y: -7 }]);
          options = c1.concat(c2, c3, c4);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'w_knight':
          coordinates = [{ x: -1, y: 2 }, { x: 1, y: 2 }, { x: 1, y: -2 }, { x: -1, y: -2 }, { x: 2, y: 1 }, { x: 2, y: -1 }, { x: -2, y: -1 }, { x: -2, y: 1 }]
            .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          options = main.methods.options(startpoint, coordinates, main.variables.pieces[selectedpiece].type).slice(0);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'b_knight':
          coordinates = [{ x: -1, y: 2 }, { x: 1, y: 2 }, { x: 1, y: -2 }, { x: -1, y: -2 }, { x: 2, y: 1 }, { x: 2, y: -1 }, { x: -2, y: -1 }, { x: -2, y: 1 }]
            .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          options = main.methods.options(startpoint, coordinates, main.variables.pieces[selectedpiece].type).slice(0);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'w_rook':
          c1 = main.methods.w_options(position, [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 7, y: 0 }]);
          c2 = main.methods.w_options(position, [{ x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 0, y: 4 }, { x: 0, y: 5 }, { x: 0, y: 6 }, { x: 0, y: 7 }]);
          c3 = main.methods.w_options(position, [{ x: -1, y: 0 }, { x: -2, y: 0 }, { x: -3, y: 0 }, { x: -4, y: 0 }, { x: -5, y: 0 }, { x: -6, y: 0 }, { x: -7, y: 0 }]);
          c4 = main.methods.w_options(position, [{ x: 0, y: -1 }, { x: 0, y: -2 }, { x: 0, y: -3 }, { x: 0, y: -4 }, { x: 0, y: -5 }, { x: 0, y: -6 }, { x: 0, y: -7 }]);
          options = c1.concat(c2, c3, c4);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'b_rook':
          c1 = main.methods.b_options(position, [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 7, y: 0 }]);
          c2 = main.methods.b_options(position, [{ x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 0, y: 4 }, { x: 0, y: 5 }, { x: 0, y: 6 }, { x: 0, y: 7 }]);
          c3 = main.methods.b_options(position, [{ x: -1, y: 0 }, { x: -2, y: 0 }, { x: -3, y: 0 }, { x: -4, y: 0 }, { x: -5, y: 0 }, { x: -6, y: 0 }, { x: -7, y: 0 }]);
          c4 = main.methods.b_options(position, [{ x: 0, y: -1 }, { x: 0, y: -2 }, { x: 0, y: -3 }, { x: 0, y: -4 }, { x: 0, y: -5 }, { x: 0, y: -6 }, { x: 0, y: -7 }]);
          options = c1.concat(c2, c3, c4);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'w_pawn':
          if (!main.variables.pieces[selectedpiece].moved)
            coordinates = [{ x: 0, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 1 }, { x: -1, y: 1 }].map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          else
            coordinates = [{ x: 0, y: 1 }, { x: 1, y: 1 }, { x: -1, y: 1 }].map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          options = main.methods.options(startpoint, coordinates, main.variables.pieces[selectedpiece].type).slice(0);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;

        case 'b_pawn':
          if (!main.variables.pieces[selectedpiece].moved)
            coordinates = [{ x: 0, y: -1 }, { x: 0, y: -2 }, { x: 1, y: -1 }, { x: -1, y: -1 }].map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          else
            coordinates = [{ x: 0, y: -1 }, { x: 1, y: -1 }, { x: -1, y: -1 }].map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y));
          options = main.methods.options(startpoint, coordinates, main.variables.pieces[selectedpiece].type).slice(0);
          main.variables.highlighted = options.slice(0);
          main.methods.togglehighlight(options);
          break;
      }
    },

    options: function (startpoint, coordinates, piecetype) {
      coordinates = coordinates.filter(val => {
        let p = { x: parseInt(val.split('_')[0]), y: parseInt(val.split('_')[1]) };
        return !(p.x < 1 || p.x > 8 || p.y < 1 || p.y > 8);
      });
      switch (piecetype) {
        case 'w_king': coordinates = coordinates.filter(v => $('#' + v).attr('chess') === 'null' || $('#' + v).attr('chess').slice(0, 1) === 'b'); break;
        case 'b_king': coordinates = coordinates.filter(v => $('#' + v).attr('chess') === 'null' || $('#' + v).attr('chess').slice(0, 1) === 'w'); break;
        case 'w_knight': coordinates = coordinates.filter(v => $('#' + v).attr('chess') === 'null' || $('#' + v).attr('chess').slice(0, 1) === 'b'); break;
        case 'b_knight': coordinates = coordinates.filter(v => $('#' + v).attr('chess') === 'null' || $('#' + v).attr('chess').slice(0, 1) === 'w'); break;
        case 'w_pawn':
          coordinates = coordinates.filter(val => {
            let sp = { x: startpoint.split('_')[0], y: startpoint.split('_')[1] };
            let coord = val.split('_');
            if (coord[0] < sp.x || coord[0] > sp.x)
              return $('#' + val).attr('chess') !== 'null' && $('#' + val).attr('chess').slice(0, 1) === 'b';
            else {
              if (coord[1] === (parseInt(sp.y) + 2) + '' && $('#' + sp.x + '_' + (parseInt(sp.y) + 1)).attr('chess') !== 'null') return false;
              return $('#' + val).attr('chess') === 'null';
            }
          }); break;
        case 'b_pawn':
          coordinates = coordinates.filter(val => {
            let sp = { x: startpoint.split('_')[0], y: startpoint.split('_')[1] };
            let coord = val.split('_');
            if (coord[0] < sp.x || coord[0] > sp.x)
              return $('#' + val).attr('chess') !== 'null' && $('#' + val).attr('chess').slice(0, 1) === 'w';
            else {
              if (coord[1] === (parseInt(sp.y) - 2) + '' && $('#' + sp.x + '_' + (parseInt(sp.y) - 1)).attr('chess') !== 'null') return false;
              return $('#' + val).attr('chess') === 'null';
            }
          }); break;
      }
      return coordinates;
    },

    w_options: function (position, coordinates) {
      let flag = false;
      return coordinates
        .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y))
        .filter(v => { let p = { x: parseInt(v.split('_')[0]), y: parseInt(v.split('_')[1]) }; return !(p.x < 1 || p.x > 8 || p.y < 1 || p.y > 8); })
        .filter(v => {
          if (flag) return false;
          if ($('#' + v).attr('chess') === 'null') return true;
          if ($('#' + v).attr('chess').slice(0, 1) === 'b') { flag = true; return true; }
          if ($('#' + v).attr('chess').slice(0, 1) === 'w') { flag = true; return false; }
        });
    },

    b_options: function (position, coordinates) {
      let flag = false;
      return coordinates
        .map(v => (parseInt(position.x) + v.x) + '_' + (parseInt(position.y) + v.y))
        .filter(v => { let p = { x: parseInt(v.split('_')[0]), y: parseInt(v.split('_')[1]) }; return !(p.x < 1 || p.x > 8 || p.y < 1 || p.y > 8); })
        .filter(v => {
          if (flag) return false;
          if ($('#' + v).attr('chess') === 'null') return true;
          if ($('#' + v).attr('chess').slice(0, 1) === 'w') { flag = true; return true; }
          if ($('#' + v).attr('chess').slice(0, 1) === 'b') { flag = true; return false; }
        });
    },

    capture: function (target) {
      let selectedpiece = {
        name: $('#' + main.variables.selectedpiece).attr('chess'),
        id: main.variables.selectedpiece
      };
      // Update score BEFORE moving pieces
      updateScores(target.name);

      $('#' + target.id).html(main.variables.pieces[selectedpiece.name].img);
      $('#' + target.id).attr('chess', selectedpiece.name);
      $('#' + selectedpiece.id).html('');
      $('#' + selectedpiece.id).attr('chess', 'null');
      main.variables.pieces[selectedpiece.name].position = target.id;
      main.variables.pieces[selectedpiece.name].moved = true;
      main.variables.pieces[target.name].captured = true;

      // ── CHECK FOR KING CAPTURE → WINNER ──
      if (target.name === 'w_king' || target.name === 'b_king') {
        const winner = target.name === 'w_king' ? 'b' : 'w';
        // Small delay so board renders the capture first
        setTimeout(() => showWinner(winner), 400);
      }
    },

    move: function (target) {
      let selectedpiece = $('#' + main.variables.selectedpiece).attr('chess');
      $('#' + target.id).html(main.variables.pieces[selectedpiece].img);
      $('#' + target.id).attr('chess', selectedpiece);
      $('#' + main.variables.selectedpiece).html('');
      $('#' + main.variables.selectedpiece).attr('chess', 'null');
      main.variables.pieces[selectedpiece].position = target.id;
      main.variables.pieces[selectedpiece].moved = true;
    },

    endturn: function () {
      main.methods.togglehighlight(main.variables.highlighted);
      main.variables.highlighted.length = 0;
      main.variables.selectedpiece = '';

      if (main.variables.turn === 'w') {
        main.variables.turn = 'b';
        $('#turn').html("It's Black's Turn");
        setActiveTurn('b');
      } else {
        main.variables.turn = 'w';
        $('#turn').html("It's White's Turn!");
        setActiveTurn('w');
      }
      $('#turn').addClass('turnhighlight');
      window.setTimeout(() => $('#turn').removeClass('turnhighlight'), 1500);
    },

    togglehighlight: function (options) {
      options.forEach(el => $('#' + el).toggleClass('green shake-little neongreen_txt'));
    }
  }
};

// ── INIT ──
$(document).ready(function () {
  main.methods.gamesetup();

  $('.gamecell').click(function (e) {
    let selectedpiece = {
      name: main.variables.selectedpiece === '' ? $('#' + e.target.id).attr('chess') : $('#' + main.variables.selectedpiece).attr('chess'),
      id: main.variables.selectedpiece
    };
    let target = { name: $(this).attr('chess'), id: e.target.id };

    // Select a piece
    if (main.variables.selectedpiece === '' && target.name.slice(0, 1) === main.variables.turn) {
      main.variables.selectedpiece = e.target.id;
      main.methods.moveoptions($(this).attr('chess'));

      // Move to empty square
    } else if (main.variables.selectedpiece !== '' && target.name === 'null') {
      if (selectedpiece.name === 'w_king' || selectedpiece.name === 'b_king') {
        let notMoved = main.variables.pieces[selectedpiece.name].moved === false;
        let bRook2Free = main.variables.pieces['b_rook2'].moved === false;
        let wRook2Free = main.variables.pieces['w_rook2'].moved === false;
        let isBlackCastle = target.id === '7_8';
        let isWhiteCastle = target.id === '7_1';

        if (selectedpiece.name === 'w_king' && notMoved && wRook2Free && isWhiteCastle) {
          main.variables.pieces['w_king'].position = '7_1'; main.variables.pieces['w_king'].moved = true;
          $('#5_1').html('').attr('chess', 'null');
          $('#7_1').html(main.variables.pieces['w_king'].img).attr('chess', 'w_king');
          main.variables.pieces['w_rook2'].position = '6_1'; main.variables.pieces['w_rook2'].moved = true;
          $('#8_1').html('').attr('chess', 'null');
          $('#6_1').html(main.variables.pieces['w_rook2'].img).attr('chess', 'w_rook2');
          main.methods.endturn();

        } else if (selectedpiece.name === 'b_king' && notMoved && bRook2Free && isBlackCastle) {
          main.variables.pieces['b_king'].position = '7_8'; main.variables.pieces['b_king'].moved = true;
          $('#5_8').html('').attr('chess', 'null');
          $('#7_8').html(main.variables.pieces['b_king'].img).attr('chess', 'b_king');
          main.variables.pieces['b_rook2'].position = '6_8'; main.variables.pieces['b_rook2'].moved = true;
          $('#8_8').html('').attr('chess', 'null');
          $('#6_8').html(main.variables.pieces['b_rook2'].img).attr('chess', 'b_rook2');
          main.methods.endturn();

        } else {
          main.methods.move(target);
          main.methods.endturn();
        }
      } else {
        main.methods.move(target);
        main.methods.endturn();
      }

      // Capture enemy piece
    } else if (
      main.variables.selectedpiece !== '' &&
      target.name !== 'null' &&
      target.id !== selectedpiece.id &&
      selectedpiece.name.slice(0, 1) !== target.name.slice(0, 1)
    ) {
      if (selectedpiece.id !== target.id && main.variables.highlighted.indexOf(target.id) !== -1) {
        main.methods.capture(target);
        main.methods.endturn();
      }

      // Switch selection to another friendly piece
    } else if (
      main.variables.selectedpiece !== '' &&
      target.name !== 'null' &&
      target.id !== selectedpiece.id &&
      selectedpiece.name.slice(0, 1) === target.name.slice(0, 1)
    ) {
      main.methods.togglehighlight(main.variables.highlighted);
      main.variables.highlighted.length = 0;
      main.variables.selectedpiece = target.id;
      main.methods.moveoptions(target.name);
    }
  });

  $('body').contextmenu(e => e.preventDefault());
});