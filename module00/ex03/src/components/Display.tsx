import { useRef } from 'react';
import { styles } from '../styles';
import { Text, View, useWindowDimensions, ScrollView } from 'react-native';

type DisplayProps = {
	expression: string;
	result: string;
};

export default function Display({ expression, result }: DisplayProps) {
	const { width, height } = useWindowDimensions();
	const screenSize = Math.min(width, height);

	const expressionSize = Math.min(screenSize * 0.06, 28);
	const resultSize = Math.min(screenSize * 0.1, 48);

	// ref control ScrollView
	const expressionRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
	const resultRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

	return (
		<View style={styles.display}>
			{/*  expression */}
			<ScrollView
				ref={expressionRef}
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}
				style={styles.scrollView}
				// scroll to right end if more number
				onContentSizeChange={() => expressionRef.current?.scrollToEnd({ animated: false })}
				>
				<Text style={[styles.expression, { fontSize: expressionSize }]}>
					{expression}
				</Text>
			</ScrollView>

			{/* answer */}
			<ScrollView
				ref={resultRef}
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}
				style={styles.scrollView}
				// scroll to right end if more number
				onContentSizeChange={() => resultRef.current?.scrollToEnd({ animated: false })}
			>
				<Text style={[styles.result, { fontSize: resultSize }]}>
					{result}
				</Text>
			</ScrollView>
		</View>
	);
}
