import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { TabView } from 'react-native-tab-view'
import { View, Text, Pressable, useWindowDimensions, } from 'react-native';
import { styles } from '../styles/styles';

type Props = {
	search: string;
	paddingBottom: number;
};

export const routes = [
	{ key: 'currently', title: 'Currently' },
	{ key: 'today', title: 'Today' },
	{ key: 'weekly', title: 'Weekly' },
];

export function getTabIcon(key: string) {
	if (key === 'currently')
			return ('partly-sunny-outline');
	else if (key === 'today')
			return ('today-outline');
	return ('calendar-outline')
}

export default function WeatherTabs({ search, paddingBottom }: Props) {
	const layout = useWindowDimensions();
	const [index, setIndex] = useState(0);

	const renderScene = ({ route }: { route: { title: string } }) => (
		<View style={styles.pageContent}>
			<Text>{route.title}</Text>
			<Text>{search}</Text>
		</View>
	);
	return (
			<TabView
				navigationState={{ index, routes }}
				renderScene={renderScene}
				onIndexChange={setIndex}
				initialLayout={{ width: layout.width}}
				tabBarPosition='bottom'
				renderTabBar={({ navigationState }) => (
					<View style={[styles.bottomNavigation, { paddingBottom }]}>
						{navigationState.routes.map((route, i) => {
							let color = 'gray';
							if (index === i) {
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
							);
						})}

					</View>
				)}
			/>
	)
}
