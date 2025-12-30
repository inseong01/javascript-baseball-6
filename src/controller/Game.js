import { MissionUtils } from "@woowacourse/mission-utils"
import { BaseBall } from "../model/baseball.js"
import { Validator } from "../Utility/Validator.js"

export class Game {
  #computer

  #user

  constructor(input, output) {
    this.#computer = undefined
    this.#user = undefined
    this.input = input
    this.output = output
  }

  startGame() {
    this.output.print('숫자 야구 게임을 시작합니다.')
    const computerNumbers = this.#generatedComputerNumber()
    this.#computer = new BaseBall(computerNumbers)
  }

  #generatedComputerNumber() {
    const computer = [];

    while (computer.length < 3) {
      const number = MissionUtils.Random.pickNumberInRange(1, 9);
      if (!computer.includes(number)) {
        computer.push(number);
      }
    }

    return computer.join('')
  }

  async getUserNumber() {
    try {
      const userNumber = await this.input.getInput('숫자를 입력해주세요 : ')
      Validator.userBaseballNumber(userNumber)
      this.#user = new BaseBall(userNumber.trim())
    } catch (err) {
      throw new Error(err)
    }
  }

  matchResult() {
    const userNumber = this.#user.getNumbers()
    const resultMessage = this.#computer.matchResultWith(userNumber)
    this.output.print(resultMessage)
  }

  async gameResult() {
    const userNumber = this.#user.getNumbers()
    const isMatched = this.#computer.isMatched(userNumber)

    if (isMatched) {
      this.output.print("3개의 숫자를 모두 맞히셨습니다! 게임 종료")
      await this.getRestartDecision()
    }
  }

  async getRestartDecision() {
    try {
      const res = await this.input.getInput('게임을 새로 시작하려면 1, 종료하려면 2를 입력하세요.')
      Validator.restartGameNumber(res);

      if (res.trim() === '1') {
        this.#reset()
      }

    } catch (err) {
      throw new Error(err)
    }
  }

  async #reset() {
    this.#computer = undefined
    this.#user = undefined
    this.startGame()
    await this.roundPlay()
  }

  async roundPlay() {
    await this.getUserNumber()

    this.matchResult()

    await this.gameResult()

    await this.roundPlay()
  }
}
