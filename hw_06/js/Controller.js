export class GameController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.cursorRow = 0;
    this.cursorCol = 0;
  }

  init() {
    this.view.initGrid(this.model.rows, this.model.cols);
    this.view.bindClick(this.handleCellClick.bind(this));
    this.view.bindRightClick(this.handleRightClick.bind(this));
    this.view.bindKeyDown(this.handleKeyDown.bind(this));
    this.view.bindReset(this.restartGame.bind(this));
    this.view.container.addEventListener('mine.start', this.handleGameStart.bind(this));
    this.view.container.addEventListener('mine.step', this.handleMineStep.bind(this));
    this.view.container.addEventListener('mine.end', this.handleGameEnd.bind(this));
    // this.view.container.focus();
    this.view.highlightCell(this.cursorRow, this.cursorCol);
    this.restartGame();
  }

  handleGameStart(e) {
    const {x, y} = e.detail;
    this.model.startGame(x, y);
    console.log(`Game started at ${x}, ${y}. Mines placed.`)
  }

  handleMineStep(e) {
    const cells = e.detail.cells;
    if (cells) {
      cells.forEach(cell => this.view.updateCell(cell));
    }
  }

  handleGameEnd(e) {
    const result = e.detail.result;
    this.view.showGameOver(result === 'win');
  }

  handleCellClick(row, col) {
    if (this.model.isGameOver) return;

    this.cursorRow = row;
    this.cursorCol = col;
    this.view.highlightCell(row, col);

    if (this.model.isFirstMove === true) {
      const startEvent = new CustomEvent('mine.start', {
        detail: { x: row, y: col },
        bubbles: true
      });
      this.view.container.dispatchEvent(startEvent);
    }

    const result = this.model.openCell(row, col);

    const stepEvent = new CustomEvent('mine.step', {
      detail: { x: row, y: col, cells: result.cells },
      bubbles: true
    })
    this.view.container.dispatchEvent(stepEvent)

    if (result.status === 'lose' || result.status === 'win') {
      const endEvent = new CustomEvent('mine.end', {
        detail: { result: result.status },
        bubbles: true
      });
      this.view.container.dispatchEvent(endEvent);
    }
  }

  handleRightClick(row, col) {
    if (this.model.isGameOver) return;

    this.cursorRow = row;
    this.cursorCol = col;
    this.view.highlightCell(row, col);

    const res = this.model.toggleFlag(row, col);

    if (res) {
      const stepEvent = new CustomEvent('mine.step', {
        detail: { x: row, y: col, cells: [res] },
        bubbles: true
      })
      this.view.container.dispatchEvent(stepEvent);
    }
  }

  handleKeyDown(e) {
    if (this.model.isGameOver) return;

    let moved = false;

    switch (e.key) {
      case 'ArrowUp':
        if (this.cursorRow > 0) {
          this.cursorRow--;
          moved = true;
        }
        break;
      case 'ArrowDown':
        if (this.cursorRow < this.model.rows - 1) {
          this.cursorRow++;
          moved = true;
        }
        break;
      case 'ArrowLeft':
        if (this.cursorCol > 0) {
          this.cursorCol--;
          moved = true;
        }
        break;
      case 'ArrowRight':
        if (this.cursorCol < this.model.cols - 1) {
          this.cursorCol++;
          moved = true;
        }
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        
        if (e.ctrlKey) {
          this.handleRightClick(this.cursorRow, this.cursorCol);
        } else {
          this.handleCellClick(this.cursorRow, this.cursorCol);
        }
        break;
    }

    if (moved) {
      this.view.highlightCell(this.cursorRow, this.cursorCol);
    }
  }

  restartGame() {
    this.model.init();
    
    this.cursorRow = 0;
    this.cursorCol = 0;

    this.view.hideGameOver();
    this.view.initGrid(this.model.rows, this.model.cols);
    
    this.view.setMinesCount(this.model.minesCount);
    
    this.view.highlightCell(this.cursorRow, this.cursorCol);
  }
}
