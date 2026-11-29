import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function App() {
	const handlePress = () => {
		console.log('Bottun pressed');
	};

	return (
		<View style={styles.container}>
			<Text style={styles.text}>
				A simple text
			</Text>
			<TouchableOpacity style={styles.button} onPress={handlePress}>
				<Text style={styles.buttonText}>Click me</Text>
			</TouchableOpacity>
			{/* Touchable is more beautiful*/}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#e4d4ff',
	},

	text: {
		fontSize: 24,
		marginBottom: 20,
		color: '#4c008a',
	},

	button: {
		backgroundColor: '#4c008a',
		paddingVertical: 10,
		paddingHorizontal: 20,
		borderRadius: 20,
	},

	buttonText: {
		fontSize: 16,
		color: '#e4d4ff',
	},
});
