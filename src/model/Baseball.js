export class BaseBall {
  #myNumbers

  constructor(string) {
    this.#myNumbers = this.#validate(string)
  }

  #validate(string) {
    if (string.length !== 3) {
      throw new Error('[ERROR] 3자리 번호가 아닙니다.')
    }
    return string
  }

  matchResultWith(strings) {
    const strikes = this.#calculateStrike(string)
    if (strikes > 0) {
      return `${strikes}스트라이크`
    }

    const balls = this.#calculateBall(strings)
    if (balls > 0) {
      return `${balls}볼`
    }

    if (!strings.includes(this.#myNumbers)) {
      return "낫싱"
    }
  }

  #calculateStrike(strings) {
    let strikes = 0
    for (let i = 0; i < this.#myNumbers.length; i += 1) {
      if (this.#myNumbers[i] !== strings[i]) continue;
      strikes += 1
    }
    return strikes
  }

  #calculateBall(strings) {
    let balls = 0
    for (let i = 0; i < this.#myNumbers.length; i += 1) {
      if (!this.#myNumbers.includes(strings[i])) continue;
      balls += 1
    }
    return balls
  }

  isMatched(strings) {
    return strings === this.#myNumbers
  }

  getNumbers() {
    return this.#myNumbers
  }
}
