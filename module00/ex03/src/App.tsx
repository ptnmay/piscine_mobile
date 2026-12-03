
import { styles } from './styles';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useCalculator } from './hooks/useCalculator';
import { SafeAreaProvider, SafeAreaView, } from 'react-native-safe-area-context';

import AppBar from './components/AppBar';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';

export default function App() {
	const { sum, ans, handleButtonPress } = useCalculator();

	return (
		<SafeAreaProvider>
			<SafeAreaView
				style={styles.container}
				edges={['left', 'right', 'bottom']}>
			<StatusBar style="light" />

			<View style={styles.calculator}>
				<AppBar />

				<View style={{ flex: 2 }}>
					<Display expression={sum} result={ans} />
				</View>

				<View style={{ flex: 3 }}>
					<ButtonGrid onButtonPress={handleButtonPress} />
				</View>
			</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
