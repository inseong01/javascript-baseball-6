export class Validator {
  static userBaseballNumber(string) {
    string = string.trim()

    if (string.length !== 3) {
      throw new Error("[ERROR] 숫자 3자리를 입력해주세요.")
    }

    if (/\D/.test(string)) {
      throw new Error("[ERROR] 숫자로 입력해주세요.")
    }
  }

  static restartGameNumber(string) {
    string = string.trim()

    if (string !== '1' && string !== '2') {
      throw new Error("[ERROR] 1 또는 2를 입력해주세요.")
    }

    if (/\D/.test(string)) {
      throw new Error("[ERROR] 숫자 1 또는 2로 입력해주세요.")
    }
  }
}