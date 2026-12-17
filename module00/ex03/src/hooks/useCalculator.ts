import { useState } from 'react';
import { calculate } from '../calculator';

export function useCalculator() {
	const [expression, setExpression] = useState('');
	const [sum, setSum] = useState('');
	const [ans, setAns] = useState('0');

	const handleButtonPress = (value: string) => {
		console.log(`Button pressed: ${value}`);

		const operators = ['+', '-', 'x', '÷',];
		const lastCharacter = expression.slice(-1);

		const isOperator = operators.includes(value);
		const isNumber = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '00'].includes(value);

		// Handle percentage.
		if (value === '%') {
			console.log('% [ Percentage is not supported yet ]');
			return;
		}

		// AC: All Clear
		if (value === 'AC') {
			setExpression('');
			setSum('');
			setAns('0');
			return;
		}

		// C: Delete the last character
		if (value === 'C') {
			if (ans.includes('e+') || (ans == "Error")) { // handle e+, E
				setExpression('')
				setSum('')
				setAns('0')
				return;
			}
			if (sum !== '') {
				setExpression(ans.slice(0, -1));
				setAns(ans.slice(0, -1) || '0');
			} else {
				setExpression(expression.slice(0, -1));
				setAns(expression.slice(0, -1) || '0');
			}
			setSum('');
			return;
		}

		// After calculation, start a new number
		if (sum !== '' && isNumber) {
			if (value === '00') {
				setExpression('0');
				setAns('0');
			} else {
				setExpression(value);
				setAns(value);
			}
			setSum('');
			return;
		}

		// After calculation, continue with the answer
		if (sum !== '' && isOperator ) {
			setExpression(ans + value);
			setAns(ans + value);
			setSum('');
			return;
		}

		// Calculate
		if (value === '=') {
			if (!expression || operators.includes(lastCharacter)) return;

			const calculatedResult = calculate(expression);

			console.log('Expression:', expression);
			console.log('Answer:', calculatedResult);

			setSum(expression);
			setAns(calculatedResult);

			if (calculatedResult !== 'Error') {
				setExpression(calculatedResult);
			} else {
				setExpression('');
			}
			return;
		}

		// Prevent consecutive operators
		if (isOperator) {
			if (expression === '') {
				if (value !== '-') return;
			} else if (operators.includes(lastCharacter)) {
				return;
			}
		}

		// Handle decimal points
		if (value === '.') {
			const parts = expression.split(/[+\-x÷]/);
			const lastPart = parts[parts.length - 1];

			if (lastPart.includes('.')) return;

			if (lastPart === '') {
				setExpression(expression + '0.');
				setAns(expression + '0.');
			} else {
				setExpression(expression + '.');
				setAns(expression + '.');
			}

			return;
		}

		// Add number or operator
		setExpression(expression + value);
		setAns(expression + value);
	};

	return {
		sum, ans, handleButtonPress,
	};
}
