import { SafeAreaProvider } from 'react-native-safe-area-context';
import TopBar from './component/TopBar';

export default function MediumWeatherApp() {
	return (
		<SafeAreaProvider>
			<TopBar />
		</SafeAreaProvider>
	);
}


