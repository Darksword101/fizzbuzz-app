/**
 * FizzBuzz class that generates output based on configurable divisors and phrases
 */
export class FizzBuzz {
  private divisor1: number;
  private divisor2: number;
  private phrase1: string;
  private phrase2: string;

  /**
   * Creates a new FizzBuzz instance
   * @param divisor1 - First divisor (default: 3)
   * @param divisor2 - Second divisor (default: 5)
   * @param phrase1 - Phrase for divisor1 matches (default: "fizz")
   * @param phrase2 - Phrase for divisor2 matches (default: "buzz")
   */
  constructor(
    divisor1: number = 3,
    divisor2: number = 5,
    phrase1: string = "fizz",
    phrase2: string = "buzz"
  ) {
    this.divisor1 = divisor1;
    this.divisor2 = divisor2;
    this.phrase1 = phrase1;
    this.phrase2 = phrase2;
  }

  /**
   * Generates FizzBuzz output for a single number
   * @param num - The number to evaluate
   * @returns The appropriate phrase or the number as a string
   */
  public evaluate(num: number): string {
    const divisibleBy1 = num % this.divisor1 === 0;
    const divisibleBy2 = num % this.divisor2 === 0;

    if (divisibleBy1 && divisibleBy2) {
      return this.phrase1 + this.phrase2;
    } else if (divisibleBy1) {
      return this.phrase1;
    } else if (divisibleBy2) {
      return this.phrase2;
    } else {
      return "";
    }
  }

  /**
   * Generates FizzBuzz output from 0 to the specified number
   * @param limitNumber - The maximum number (inclusive)
   * @returns Array of FizzBuzz results
   */
  public generate(limitNumber: number): string[] {
    const results: string[] = [];
    for (let i = 0; i <= limitNumber; i++) {
      results.push(this.evaluate(i));
    }
    return results;
  }

  /**
   * Sets the divisors
   * @param divisor1 - First divisor
   * @param divisor2 - Second divisor
   */
  public setDivisors(divisor1: number, divisor2: number): void {
    if (divisor1 <= 0 || divisor2 <= 0) {
      throw new Error("Divisors must be greater than 0");
    }
    this.divisor1 = divisor1;
    this.divisor2 = divisor2;
  }

  /**
   * Sets the phrases
   * @param phrase1 - Phrase for divisor1 matches
   * @param phrase2 - Phrase for divisor2 matches
   */
  public setPhrases(phrase1: string, phrase2: string): void {
    this.phrase1 = phrase1;
    this.phrase2 = phrase2;
  }

  /**
   * Gets current configuration
   * @returns Object containing current divisors and phrases
   */
  public getConfig(): {
    divisor1: number;
    divisor2: number;
    phrase1: string;
    phrase2: string;
  } {
    return {
      divisor1: this.divisor1,
      divisor2: this.divisor2,
      phrase1: this.phrase1,
      phrase2: this.phrase2,
    };
  }
}
