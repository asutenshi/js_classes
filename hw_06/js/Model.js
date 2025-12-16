export class GameModel {
  constructor(rows = 12, cols = 12, mines = 20) {
    this.rows = rows;
    this.cols = cols;
    this.minesCount = mines;
    this.openedCount = 0;

    this.grid = [];
    this.isGameOver = false;
    this.isFirstMove = true;

    this.init();
  }

  init() {
    this.openedCount = 0;
    this.grid = [];

    this.isGameOver = false;
    this.isFirstMove = true;

    for (let i = 0; i < this.rows; i++) {
      let row = []
      for (let j = 0; j < this.cols; j++) {
        row.push({
          x: i,
          y: j,
          isMine: false,
          isOpen: false,
          isFlagged: false,
          mineCount: 0
        })
      }
      this.grid.push(row);
    }
  }

  generateMines(safeRow, safeCol) {
    let minesPlaced = 0;

    while (minesPlaced < this.minesCount) {
      let r = Math.floor(Math.random() * this.rows);
      let c = Math.floor(Math.random() * this.cols);

      if ((r === safeRow && c === safeCol) || this.grid[r][c].isMine === true) {
        continue;
      }

      this.grid[r][c].isMine = true;
      minesPlaced++;
    }
  }

  countMines(row, col) {
    let countNeighbourMines = 0;
    const directions = [
      [-1, 0], [-1, 1],
      [0, 1], [1, 1],
      [1, 0], [1, -1],
      [0, -1], [-1, -1]
    ]

    for (const [dx, dy] of directions) {
      const newRow = row + dx;
      const newCol = col + dy;

      if (newRow < 0 || newRow >= this.rows || newCol < 0 || newCol >= this.cols) {
        continue
      }

      if (this.grid[newRow][newCol].isMine === true) {
        countNeighbourMines++;
      }
    }

    return countNeighbourMines;
  }

  calculateNumbers() {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        if (this.grid[i][j].isMine === false) {
          this.grid[i][j].mineCount = this.countMines(i, j);
        }
      }
    }
  }

  startGame(firstRow, firtstCol) {
    this.generateMines(firstRow, firtstCol);
    this.calculateNumbers();
    this.isFirstMove = false;
  }

  openCell(row, col) {
    const cell = this.grid[row][col];

    if (cell.isOpen || cell.isFlagged) {
      return {
        status: 'continue',
        cells: []
      };
    }

    cell.isOpen = true;
    this.openedCount++;

    if (cell.isMine) {
      return { 
        status: 'lose', 
        cells: this.getAllMines() // Возвращаем все мины, чтобы показать их игроку
      };
    }

    const openedCells = [cell];

    if (cell.mineCount === 0) {
      const directions = [
        [-1, 0], [-1, 1],
        [0, 1], [1, 1],
        [1, 0], [1, -1],
        [0, -1], [-1, -1]
      ]

      for (const [dx, dy] of directions) {
        const newRow = row + dx;
        const newCol = col + dy;

        if (newRow < 0 || newRow >= this.rows || newCol < 0 || newCol >= this.cols) {
          continue
        }

        if (this.grid[newRow][newCol].isMine === false) {
          const result = this.openCell(newRow, newCol);
          openedCells.push(...result.cells)
        }
      }
    }

    let status = 'continue';

    if (this.checkWin() === true) {
      status = 'win'
    }

    return {
      status: status,
      cells: openedCells
    }
  }

  getAllMines() {
    const mines = [];
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.grid[r][c].isMine) {
          this.grid[r][c].isOpen = true;
          mines.push(this.grid[r][c]);
        }
      }
    }
    return mines;
  }

  checkWin() {
    return this.rows * this.cols - this.openedCount === this.minesCount;
  }

  toggleFlag(row, col) {
    if (this.isGameOver) return;
    const cell = this.grid[row][col];

    if (cell.isOpen) return null;

    cell.isFlagged = !cell.isFlagged;

    return cell;
  }
}
