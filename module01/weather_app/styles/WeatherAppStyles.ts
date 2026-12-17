import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	//ex00
	container: {
		flex: 1,
	},

	pageContent: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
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
	//--------------------------------------------------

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
		backgroundColor: 'pink',
		width: 46,
		height: 46,
		borderRadius: 15,
		alignItems: 'center',
		justifyContent: 'center',
	},
});
