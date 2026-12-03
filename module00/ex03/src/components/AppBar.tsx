import { styles } from '../styles';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AppBar() {
	const insets = useSafeAreaInsets(); // get SafeArea insets on screen
	const topBar = {
		paddingTop: insets.top,
		height: 60 + insets.top,
	}; // based on the top safe area. for iphone notch

	return (
		<View style={[styles.appBar, topBar]}>
			<Text style={styles.title}>Calculator</Text>
		</View>
		);
}
