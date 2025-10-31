export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizTopic {
  id: string;
  title: string;
  description: string;
  icon: string;
  questions: Question[];
}

export const quizTopics: QuizTopic[] = [
  {
    id: 'calculus',
    title: 'Calculus',
    description: 'Test your knowledge of derivatives, integrals, limits, and applications of calculus.',
    icon: 'calculator',
    questions: [
      {
        id: 1,
        question: 'What is the derivative of $f(x) = x^3 + 2x^2 - 5x + 1$?',
        options: ['$3x^2 + 4x - 5$', '$3x^2 + 2x - 5$', '$x^2 + 4x - 5$', '$3x^3 + 4x^2 - 5x$'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$',
        options: ['$0$', '$1$', '$\\infty$', 'Does not exist'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What is $\\int x^2 dx$?',
        options: ['$\\frac{x^3}{3} + C$', '$2x + C$', '$\\frac{x^2}{2} + C$', '$x^3 + C$'],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'The chain rule states that $\\frac{d}{dx}[f(g(x))]$ equals:',
        options: ["$f'(x) \\cdot g'(x)$", "$f'(g(x)) \\cdot g'(x)$", "$f(g'(x))$", "$f'(x) + g'(x)$"],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'What is the second derivative of $f(x) = e^{2x}$?',
        options: ['$2e^{2x}$', '$4e^{2x}$', '$e^{2x}$', '$2xe^{2x}$'],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: 'Evaluate $\\int_0^1 x dx$',
        options: ['$\\frac{1}{2}$', '$1$', '$0$', '$\\frac{1}{3}$'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'What is $\\frac{d}{dx}[\\ln(x)]$?',
        options: ['$\\frac{1}{x}$', '$x$', '$\\ln(x)$', '$e^x$'],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'The critical points of a function occur where:',
        options: ["$f(x) = 0$", "$f'(x) = 0$ or $f'(x)$ is undefined", "$f''(x) = 0$", "$f(x)$ is undefined"],
        correctAnswer: 1,
      },
      {
        id: 9,
        question: 'What is $\\int \\frac{1}{x} dx$?',
        options: ['$\\ln|x| + C$', '$\\frac{1}{x^2} + C$', '$x + C$', '$e^x + C$'],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'The product rule states that $(uv)\' =$',
        options: ["$u'v'$", "$uv' + u'v$", "$u'v + uv'$", "$u' + v'$"],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra',
    description: 'Explore matrices, vectors, eigenvalues, and linear transformations.',
    icon: 'grid',
    questions: [
      {
        id: 1,
        question: 'What is the determinant of the matrix $\\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\end{bmatrix}$?',
        options: ['$5$', '$8$', '$11$', '$14$'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'If $A$ is a $3 \\times 2$ matrix and $B$ is a $2 \\times 4$ matrix, what is the size of $AB$?',
        options: ['$3 \\times 4$', '$2 \\times 2$', '$3 \\times 2$', 'Cannot be multiplied'],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'The trace of a square matrix is:',
        options: ['The product of diagonal elements', 'The sum of diagonal elements', 'The determinant', 'The sum of all elements'],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'What is the rank of a zero matrix?',
        options: ['$0$', '$1$', 'Equal to its dimension', 'Undefined'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'Two vectors are orthogonal if their dot product is:',
        options: ['$1$', '$0$', '$-1$', 'Undefined'],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: 'The inverse of matrix $\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ is:',
        options: ['$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$', '$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$', '$\\begin{bmatrix} -1 & 0 \\\\ 0 & -1 \\end{bmatrix}$', 'Does not exist'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'Eigenvalues of a matrix $A$ satisfy:',
        options: ['$Av = \\lambda v$', '$A + v = \\lambda$', '$A - \\lambda I = 0$', '$\\det(A - \\lambda I) = 0$'],
        correctAnswer: 3,
      },
      {
        id: 8,
        question: 'The dimension of the null space plus the rank equals:',
        options: ['The number of rows', 'The number of columns', 'The determinant', 'Zero'],
        correctAnswer: 1,
      },
      {
        id: 9,
        question: 'A matrix is symmetric if:',
        options: ['$A = A^T$', '$A = -A^T$', '$A = A^{-1}$', '$\\det(A) = 0$'],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'The cross product of two parallel vectors is:',
        options: ['The zero vector', 'A unit vector', 'Undefined', 'Equal to their dot product'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 'differential-equations',
    title: 'Differential Equations',
    description: 'Master ordinary and partial differential equations and their solutions.',
    icon: 'trending-up',
    questions: [
      {
        id: 1,
        question: 'What is the general solution to $\\frac{dy}{dx} = ky$?',
        options: ['$y = Ce^{kx}$', '$y = Ckx$', '$y = C + kx$', '$y = C\\sin(kx)$'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'The order of the differential equation $\\frac{d^3y}{dx^3} + 2\\frac{dy}{dx} = x$ is:',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: 'A separable differential equation can be written as:',
        options: ['$\\frac{dy}{dx} = f(x)g(y)$', '$\\frac{dy}{dx} = f(x) + g(y)$', '$\\frac{dy}{dx} = f(xy)$', '$y = f(x)$'],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'The characteristic equation of $y\'\' + 3y\' + 2y = 0$ is:',
        options: ['$r^2 + 3r + 2 = 0$', '$r + 3 = 0$', '$r^2 + 2 = 0$', '$3r + 2 = 0$'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'An exact differential equation satisfies:',
        options: ['$M_x = N_y$', '$M_y = N_x$', '$M = N$', '$\\frac{M}{N}$ is constant'],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: 'The integrating factor for $\\frac{dy}{dx} + P(x)y = Q(x)$ is:',
        options: ['$e^{\\int P(x)dx}$', '$e^{-\\int P(x)dx}$', '$\\int P(x)dx$', '$P(x)$'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'A linear differential equation has:',
        options: ['Constant coefficients only', 'No products of $y$ and its derivatives', 'Only first derivatives', 'No independent variable'],
        correctAnswer: 1,
      },
      {
        id: 8,
        question: "Laplace transform of $f'(t)$ is:",
        options: ['$sF(s) - f(0)$', '$F(s) - f(0)$', '$sF(s)$', '$\\frac{F(s)}{s}$'],
        correctAnswer: 0,
      },
      {
        id: 9,
        question: 'The particular solution requires:',
        options: ['General solution only', 'Initial or boundary conditions', 'Characteristic equation', 'Homogeneous equation'],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: 'For $y\'\' + \\omega^2 y = 0$, the general solution is:',
        options: ['$y = C_1e^{\\omega x} + C_2e^{-\\omega x}$', '$y = C_1\\cos(\\omega x) + C_2\\sin(\\omega x)$', '$y = Ce^{\\omega^2 x}$', '$y = C_1x + C_2$'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 'probability',
    title: 'Probability & Statistics',
    description: 'Test your understanding of probability theory, distributions, and statistical methods.',
    icon: 'dice',
    questions: [
      {
        id: 1,
        question: 'If $P(A) = 0.3$ and $P(B) = 0.4$, and $A$ and $B$ are independent, what is $P(A \\cap B)$?',
        options: ['$0.12$', '$0.7$', '$0.1$', '$0.4$'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'The expected value of a fair six-sided die is:',
        options: ['$3$', '$3.5$', '$4$', '$6$'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: "Bayes' theorem is used to calculate:",
        options: ['Joint probability', 'Marginal probability', 'Conditional probability', 'Total probability'],
        correctAnswer: 2,
      },
      {
        id: 4,
        question: 'The variance of a constant $c$ is:',
        options: ['$c$', '$c^2$', '$0$', '$1$'],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: 'In a normal distribution, approximately what percentage of data falls within one standard deviation of the mean?',
        options: ['$50\\%$', '$68\\%$', '$95\\%$', '$99.7\\%$'],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: 'If events $A$ and $B$ are mutually exclusive, then:',
        options: ['$P(A \\cap B) = 0$', '$P(A \\cup B) = 0$', '$P(A|B) = 1$', '$P(A) = P(B)$'],
        correctAnswer: 0,
      },
      {
        id: 7,
        question: 'The Central Limit Theorem states that sample means approach:',
        options: ['Uniform distribution', 'Exponential distribution', 'Normal distribution', 'Poisson distribution'],
        correctAnswer: 2,
      },
      {
        id: 8,
        question: 'The probability of getting exactly 2 heads in 4 coin flips is:',
        options: ['$\\frac{1}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{5}{8}$'],
        correctAnswer: 1,
      },
      {
        id: 9,
        question: 'Covariance measures:',
        options: ['The spread of data', 'The linear relationship between two variables', 'The probability of joint events', 'The expected value'],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: 'The median of a dataset is:',
        options: ['The most frequent value', 'The average value', 'The middle value when ordered', 'The range of values'],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: 'numerical-methods',
    title: 'Numerical Methods',
    description: 'Study numerical analysis, approximation techniques, and computational algorithms.',
    icon: 'computer',
    questions: [
      {
        id: 1,
        question: 'The Newton-Raphson method is used for:',
        options: ['Integration', 'Finding roots of equations', 'Solving differential equations', 'Matrix inversion'],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'In the bisection method, the interval is reduced by what factor each iteration?',
        options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', 'It varies'],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: "The trapezoidal rule approximates:",
        options: ['Derivatives', 'Integrals', 'Roots', 'Eigenvalues'],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: "Simpson's rule uses:",
        options: ['Linear approximation', 'Quadratic approximation', 'Cubic approximation', 'Exponential approximation'],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'The order of convergence for Newton-Raphson method is typically:',
        options: ['Linear', 'Quadratic', 'Cubic', 'Exponential'],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: 'Gaussian elimination is used to solve:',
        options: ['Differential equations', 'Systems of linear equations', 'Nonlinear equations', 'Optimization problems'],
        correctAnswer: 1,
      },
      {
        id: 7,
        question: 'The forward difference approximation for $f\'(x)$ is:',
        options: ['$\\frac{f(x+h) - f(x)}{h}$', '$\\frac{f(x) - f(x-h)}{h}$', '$\\frac{f(x+h) - f(x-h)}{2h}$', '$\\frac{f(x+h) + f(x-h)}{2h}$'],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'Euler method is used for solving:',
        options: ['Algebraic equations', 'Differential equations', 'Matrix equations', 'Polynomial equations'],
        correctAnswer: 1,
      },
      {
        id: 9,
        question: 'LU decomposition decomposes a matrix into:',
        options: ['Lower and Upper triangular matrices', 'Left and Right matrices', 'Linear and Unitary matrices', 'Least and Ultimate matrices'],
        correctAnswer: 0,
      },
      {
        id: 10,
        question: 'The Runge-Kutta method of order 4 (RK4) is more accurate than Euler because:',
        options: ['It uses smaller step sizes', 'It evaluates the function at multiple points', 'It uses matrix operations', 'It iterates more times'],
        correctAnswer: 1,
      },
    ],
  },
];
