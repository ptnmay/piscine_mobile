import { SafeAreaProvider } from 'react-native-safe-area-context';
import TopBar from './component/TopBar';
import Ex00 from './ex00/TopBar';
import Ex01 from './ex01/TopBar';
import Ex02 from './ex02/TopBar';

export default function MediumWeatherApp() {
	return (
		<SafeAreaProvider>
			{/* <Ex00 /> */}
			{/* <Ex01 /> */}
			<Ex02 />
		</SafeAreaProvider>
	);
}


