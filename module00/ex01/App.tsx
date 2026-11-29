import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'

export default function App() {
	const [helloWorld, setHelloworld] = useState(false);

	let displayText: string;

	if (helloWorld) {
		displayText = "Hello World";
	} else {
		displayText = "A simple text";
	}

	const handlePress = () => {
		setHelloworld(!helloWorld);
		console.log('Button pressed');
	};
	return (
		<View style={styles.container}>
			<Text style={styles.text}>
				{displayText}
			</Text>
			<TouchableOpacity style={styles.button} onPress={handlePress}>
				<Text style={styles.buttonText}>
					Click me
				</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#c6ecff',
	},

	text: {
		fontSize: 24,
		marginBottom: 20,
		color: '#002962',
	},

	button: {
		backgroundColor: '#0049b0',
		paddingVertical: 10,
		paddingHorizontal: 20,
		borderRadius: 20,
	},

	buttonText: {
		fontSize: 16,
		color: "#d4eefb",
	},
});
