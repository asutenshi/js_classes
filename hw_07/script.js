(() => {
    class PuzzleGame {
        constructor() {
            this.config = {
                rows: 6,
                cols: 9,
                tileSize: 50,
                imageSrc: './image.png'  
            };

            this.classes = {
                sidebar: 'app__sidebar',
                board: 'app__board',
                slot: 'app__slot',
                slotHovered: 'app__slot--hovered',
                piece: 'app__piece',
                pieceDragging: 'app__piece--dragging'
            };

            this.elements = {
                sidebar: document.querySelector(`.${this.classes.sidebar}`),
                board: document.querySelector(`.${this.classes.board}`),
                root: document.documentElement
            };

            this.draggedPiece = null;
            
            this.init();
        }

        init() {
            this.elements.root.style.setProperty('--bg-image-url', `url(${this.config.imageSrc})`);
            
            this.createBoard();
            this.createPieces();
            this.addListeners();
        }

        createBoard() {
            const totalSlots = this.config.rows * this.config.cols;
            const fragment = document.createDocumentFragment();
            
            for (let i = 0; i < totalSlots; i++) {
                const slot = document.createElement('div');
                slot.classList.add(this.classes.slot);
                
                const row = Math.floor(i / this.config.cols);
                const col = i % this.config.cols;
                slot.dataset.row = row;
                slot.dataset.col = col;
                
                slot.addEventListener('dragover', (e) => this.handleDragOver(e));
                slot.addEventListener('dragenter', (e) => this.handleDragEnter(e));
                slot.addEventListener('dragleave', (e) => this.handleDragLeave(e));
                slot.addEventListener('drop', (e) => this.handleDrop(e));
                
                fragment.appendChild(slot);
            }
            this.elements.board.appendChild(fragment);
        }

        createPieces() {
            const pieces = [];
            for (let row = 0; row < this.config.rows; row++) {
                for (let col = 0; col < this.config.cols; col++) {
                    const piece = document.createElement('div');
                    piece.classList.add(this.classes.piece);
                    piece.draggable = true;
                    
                    const posX = -col * this.config.tileSize;
                    const posY = -row * this.config.tileSize;
                    
                    piece.style.setProperty('--pos-x', `${posX}px`);
                    piece.style.setProperty('--pos-y', `${posY}px`);
                    
                    piece.dataset.row = row;
                    piece.dataset.col = col;
                    
                    pieces.push(piece);
                }
            }

            pieces.sort(() => Math.random() - 0.5);
            
            const fragment = document.createDocumentFragment();
            pieces.forEach(p => fragment.appendChild(p));
            this.elements.sidebar.appendChild(fragment);
        }

        addListeners() {
            document.addEventListener('dragstart', (e) => {
                if (e.target.classList.contains(this.classes.piece)) {
                    this.handleDragStart(e);
                }
            });

            document.addEventListener('dragend', (e) => {
                if (e.target.classList.contains(this.classes.piece)) {
                    this.handleDragEnd(e);
                }
            });

            this.elements.sidebar.addEventListener('dragover', (e) => this.handleDragOver(e));
            this.elements.sidebar.addEventListener('drop', (e) => this.handleDropToContainer(e));
        }

        handleDragStart(e) {
            this.draggedPiece = e.target;
            setTimeout(() => e.target.classList.add(this.classes.pieceDragging), 0);
            e.dataTransfer.effectAllowed = 'move';
        }

        handleDragEnd(e) {
            e.target.classList.remove(this.classes.pieceDragging);
            this.draggedPiece = null;
            
            document.querySelectorAll(`.${this.classes.slotHovered}`)
                .forEach(el => el.classList.remove(this.classes.slotHovered));
        }

        handleDragOver(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        }

        handleDragEnter(e) {
            e.preventDefault();
            if (e.target.classList.contains(this.classes.slot)) {
                e.target.classList.add(this.classes.slotHovered);
            }
        }

        handleDragLeave(e) {
            if (e.target.classList.contains(this.classes.slot)) {
                e.target.classList.remove(this.classes.slotHovered);
            }
        }

        handleDrop(e) {
            e.preventDefault();
            const target = e.target.closest(`.${this.classes.slot}`);

            if (target) {
                target.classList.remove(this.classes.slotHovered);
                
                if (this.draggedPiece) {
                    if (target.children.length === 0) {
                        target.appendChild(this.draggedPiece);
                    } else {
                        const existingPiece = target.children[0];
                        const originalParent = this.draggedPiece.parentNode;
                        
                        originalParent.appendChild(existingPiece);
                        target.appendChild(this.draggedPiece);
                    }
                    
                    this.checkWin();
                }
            }
        }

        checkWin() {
            const slots = document.querySelectorAll(`.${this.classes.slot}`);
            const isWin = Array.from(slots).every(slot => {
                const piece = slot.firstElementChild;
                if (!piece) return false;
                return piece.dataset.row === slot.dataset.row && 
                       piece.dataset.col === slot.dataset.col;
            });

            if (isWin) {
                setTimeout(() => alert('You win!'), 100);
            }
        }

        handleDropToContainer(e) {
            e.preventDefault();
            if (this.draggedPiece) {
                this.elements.sidebar.appendChild(this.draggedPiece);
            }
        }
    }

    new PuzzleGame();
})();
