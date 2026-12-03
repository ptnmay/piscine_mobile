import { evaluate } from 'mathjs';

export function calculate(expression: string): string {
	try {
		const normalizedExpression = expression
		.replace(/x/g, '*')
		.replace(/÷/g, '/')
		.replace(/(\d+(?:\.\d+)?)%(?=\d)/g, '$1 %')
		.replace(/(\d+(?:\.\d+)?)%$/g, '($1 / 100)');

	const result = evaluate(normalizedExpression);

	if (typeof result !== 'number' || !Number.isFinite(result)) {
		return 'Error';
	}

	return String(Number(result.toPrecision(12)));

	} catch {
		return 'Error';
	}
}
