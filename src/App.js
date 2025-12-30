import { Game } from "./controller/Game.js";
import { InputView } from "./view/InputView.js";
import { OutputView } from "./view/OutputView.js";

class App {
  async play() {
    const input = new InputView()
    const output = new OutputView()
    const baseballGame = new Game(input, output)

    baseballGame.startGame()

    // await baseballGame.roundPlay()

    await baseballGame.getUserNumber()

    baseballGame.matchResult()

    await baseballGame.gameResult()
  }
}

export default App;
