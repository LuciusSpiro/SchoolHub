export type Operator = '*' | ':';

export interface MathProblem {
  id: string;
  num1: number;
  num2: number;
  operator: Operator;
  solution: number;
}

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateProblems = (count: number, type: 'mult' | 'div' | 'mixed'): MathProblem[] => {
  const problems: MathProblem[] = [];
  
  for (let i = 0; i < count; i++) {
    let currentType = type;
    if (type === 'mixed') {
      currentType = Math.random() > 0.5 ? 'mult' : 'div';
    }

    if (currentType === 'mult') {
      // Mix of 3-4 digits by 1-2 digits
      const isTwoDigit = Math.random() > 0.5;
      const num1 = randomInt(100, 9999);
      const num2 = isTwoDigit ? randomInt(11, 99) : randomInt(2, 9);
      problems.push({
        id: `p-${i}`,
        num1,
        num2,
        operator: '*',
        solution: num1 * num2
      });
    } else {
      // Divisor: 1 digit (2-9)
      const num2 = randomInt(2, 9);
      // Solution: 3-4 digits to ensure the dividend is 3-5 digits
      const solution = randomInt(100, 9999);
      const num1 = solution * num2;
      problems.push({
        id: `p-${i}`,
        num1,
        num2,
        operator: ':',
        solution
      });
    }
  }
  
  return problems;
};
