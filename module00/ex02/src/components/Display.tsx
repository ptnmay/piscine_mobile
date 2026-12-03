import { styles } from '../styles';
import { Text, View, useWindowDimensions } from 'react-native';

export default function Display() {
	const { width, height } = useWindowDimensions();
	const screenSize = Math.min(width, height);

	const expressionSize = Math.min(screenSize * 0.06, 28);
	const resultSize = Math.min(screenSize * 0.1, 48);

	return (
		<View style={styles.display}>
			<Text style={[styles.expression, { fontSize: expressionSize }]}>
				0
			</Text>

			<Text style={[styles.result, { fontSize: resultSize }]}>
				0
			</Text>
		</View>
	);
}
