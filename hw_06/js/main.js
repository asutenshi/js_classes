import { GameModel } from "./Model.js";
import { GameView } from "./View.js";
import { GameController } from "./Controller.js";

document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.querySelector('.app'); 
    
    const model = new GameModel(12, 12, 20);
    const view = new GameView(appContainer);
    const controller = new GameController(model, view);

    controller.init();
});
