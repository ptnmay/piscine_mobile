import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	// ex00
	container: {
		flex: 1,
	},
	pageContent: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingHorizontal: 16,
	},
	bottomNavigation: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		alignItems: 'center',
		backgroundColor: '#fff',
		borderTopWidth: 1,
		borderTopColor: '#e5e5e5',
	},
	tabButton: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 10,
		gap: 4,
	},

	// ex01
	searchContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 20,
		paddingVertical: 12,
		gap: 10,
		backgroundColor: '#fff',
		borderBottomWidth: 1,
		borderBottomColor: '#e5e5e5',
	},
	searchBar: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#f1f3f5',
		borderRadius: 15,
		paddingHorizontal: 12,
	},
	searchInput: {
		flex: 1,
		paddingVertical: 12,
		paddingHorizontal: 8,
		fontSize: 14,
	},
	locationButton: {
		backgroundColor: '#517dff',
		width: 46,
		height: 46,
		borderRadius: 15,
		alignItems: 'center',
		justifyContent: 'center',
	},

	// ex02-03
	textCenter: {
		textAlign: 'center',
	},
	currentBox: {
		alignItems: 'center',
		marginTop: 8,
		gap: 4,
	},
	scrollContent: {
		alignItems: 'center',
		paddingVertical: 16,
		paddingHorizontal: 16,
	},
	locationTitle: {
		marginBottom: 12,
		textAlign: 'center',

	},
	table: {
		width: '100%',
		maxWidth: 500,
	},
	tableHeader: {
		flexDirection: 'row',
		paddingBottom: 8,
		borderBottomWidth: 1,
		borderBottomColor: '#ccc',
	},
	tableRow: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: '#e5e5e5',
	},
	bold: {
		fontWeight: 'bold',
	},
	textRight: {
		textAlign: 'right',
	},
	colSmall: {
		flex: 0.9,
	},
	colTemp: {
		flex: 1,
	},
	colWind: {
		flex: 1.2,
	},
	colDate: {
		flex: 1.25,
	},
	colSkyWeekly: {
		flex: 1.55,
	},
	colSky: {
		flex: 1.8,
	},
});
