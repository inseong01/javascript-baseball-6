import { Validator } from "../../src/Utility/Validator"

describe('Validator 테스트', () => {
  describe('userBaseballNumber', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.userBaseballNumber('')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('문자를 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.userBaseballNumber('ㅁㄴㅇ')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('숫자를 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.userBaseballNumber('123')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })

  describe('restartGameNumber', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.restartGameNumber('')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('문자를 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.restartGameNumber('ㅁㄴㅇ')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('1 또는 2를 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.restartGameNumber('1')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })
})