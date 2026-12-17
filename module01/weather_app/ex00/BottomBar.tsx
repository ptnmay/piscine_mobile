import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/WeatherAppStyles';
import { TabView } from 'react-native-tab-view'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Text, Pressable, useWindowDimensions } from 'react-native';

const routes = [
	{ key: 'currently', title: 'Currently' },
	{ key: 'today', title: 'Today' },
	{ key: 'weekly', title: 'Weekly' },
];

function getTabIcon(key: string) {
	if (key === 'currently')
			return ('partly-sunny-outline');
	else if (key === 'today')
			return ('today-outline');
	return ('calendar-outline')
}

export default function BottomBar () {

	const layout = useWindowDimensions();
	const insets = useSafeAreaInsets();
	const [index, setIndex] = useState(0);

	const renderScene = ({ route }: { route: { title: string } }) => (
		<View style={styles.pageContent}>
			<Text>{route.title}</Text>
		</View>
	)

	return (
		<TabView
			navigationState={{ index, routes }}
			renderScene={renderScene}
			onIndexChange={setIndex}
			initialLayout={{ width: layout.width}}
			tabBarPosition='bottom'
			renderTabBar={({ navigationState }) => (
				<View style={[styles.bottomNavigation, { paddingBottom: insets.bottom }]}>
					{navigationState.routes.map((route, i) => {
						let color = 'gray';
						if (index == i) {
							color = 'blue';
						}
						return (
							<Pressable
									key={route.key}
									onPress={() => setIndex(i)}
									style={styles.tabButton}
							>
								<Ionicons
									name={getTabIcon(route.key)}
									size={24}
									color={color}
								/>
								<Text style={{color}}>{route.title}</Text>
							</Pressable>
						)
					})}

				</View>
			)}
		/>
	);
}
