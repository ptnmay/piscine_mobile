import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#17191F',
	},
	calculator: {
		flex: 1,
		width: '100%',
	},

//display
	display: {
		flex: 1,
		justifyContent: 'flex-end',
		paddingHorizontal: 20,
		paddingVertical: 10,
	},
	expression: {
		color: '#ffffff',
		textAlign: 'right',
	},
	result: {
		color: '#ffffff',
		textAlign: 'right',
		marginTop: 10,
	},
	scrollView: {
		flexGrow: 0,
	},
	scrollContent: {
		flexGrow: 1,
		justifyContent: 'flex-end',
	},

//buttonGrid
	buttonContainer: {
		flex: 1,
		width: '100%',
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'center',
		alignContent: 'center',
		padding: 10,
		gap: 10,
	},
	button: {
		borderRadius: 50,
		justifyContent: 'center',
		alignItems: 'center',
	},
	buttonText: {
		color: '#FFFFFF',
		fontWeight: 'bold',
	},

//appBar
	appBar: {
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#242833',
		borderBottomWidth: 1,
		borderBottomColor: '#444444',
	},
	title: {
		color: '#f3a712',
		fontSize: 20,
		fontWeight: 'bold',
	},
});
