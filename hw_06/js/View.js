export class GameView {
  constructor(rootElement) {
    this.root = rootElement;    

    this.container = this.root.querySelector('.app__board');

    this.minesCountElement = this.root.querySelector('.mines-count');
    
    this.resetBtn = this.root.querySelector('.controls__reset-btn');
    this.modal = this.root.querySelector('.app__modal');
  }

  initGrid(rows, cols) {
    this.container.innerHTML = '';
    this.container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    this.container.setAttribute('tabindex', '0');

    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');

        cell.dataset.row = i;
        cell.dataset.col = j;

        this.container.appendChild(cell);
      }
    }
  }

  setMinesCount(count) {
    if (this.minesCountElement) {
      this.minesCountElement.textContent = count;
    }
  }

  bindClick(handler) {
    this.container.addEventListener('click', (e) => {
      const cell = e.target.closest('.cell');

      if (!cell) return;

      const row = +cell.dataset.row;
      const col = +cell.dataset.col;

      handler(row, col);
    });
  }

  bindRightClick(handler) {
    this.container.addEventListener('contextmenu', (e) => {
      e.preventDefault();

      const cell = e.target.closest('.cell');
      if (!cell) return;

      const row = +cell.dataset.row;
      const col = +cell.dataset.col;

      handler(row, col);
    })
  }

  bindKeyDown(handler) {
    document.addEventListener('keydown', handler);
    // если вешать на контейнер, то можно потерять фокус.
    // но иначе не получится реализовать несколько одновременных игр на одном экране
    // получаем SPA
    // this.container.addEventListener('keydown', handler);
  }

  updateCell(cellData) {
    const cellElement = this.container.querySelector(`[data-row="${cellData.x}"][data-col="${cellData.y}"]`)

    if (!cellElement) return;

    cellElement.classList.remove('open', 'flagged', 'exploded');

    if (cellData.isOpen) {
      cellElement.classList.add('open');

      if (cellData.isMine) {
        cellElement.classList.add('exploded')
        return;
      }

      if (cellData.mineCount > 0) {
        cellElement.textContent = cellData.mineCount;
      }
    } else if (cellData.isFlagged) {
      cellElement.classList.add('flagged');
      return
    }
  }

  highlightCell(row, col) {
    const previous = this.container.querySelector('.highlight');
    if (previous) {
      previous.classList.remove('highlight')
    }

    const cell = this.container.querySelector(`[data-row="${row}"][data-col="${col}"]`);

    if (cell) {
      cell.classList.add('highlight');
    }
  }

  bindReset(handler) {
    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', handler);
    }
    const modalBtn = this.modal.querySelector('.content__restart-btn');
    if (modalBtn) {
      modalBtn.addEventListener('click', handler);
    }
  }

  showGameOver(isWin) {
    this.modal.classList.remove('hidden');
    const msg = this.modal.querySelector('.content__message');
    if (msg) {
      msg.textContent = isWin ? 'You win!' : 'Game is over';
    }
  }

  hideGameOver() {
    this.modal.classList.add('hidden');
  }
}
