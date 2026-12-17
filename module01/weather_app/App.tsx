import { SafeAreaProvider } from 'react-native-safe-area-context';
// import BottomBar from './ex00/BottomBar';
import TopBar from './ex01/TopBar';

export default function WeatherApp() {
	return (
		<SafeAreaProvider>
			{/* <BottomBar /> */}
			<TopBar />

		</SafeAreaProvider>
	);
}


