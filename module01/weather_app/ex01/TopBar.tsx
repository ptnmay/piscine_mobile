import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/WeatherAppStyles';
import { TabView } from 'react-native-tab-view'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Text, Pressable, useWindowDimensions, TextInput } from 'react-native';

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

export default function TopBar () {

	const layout = useWindowDimensions();
	const insets = useSafeAreaInsets();
	const [index, setIndex] = useState(0);
	const [location, setLocation] = useState('');
	const [search, setSearch] = useState('');

	const renderScene = ({ route }: { route: { title: string } }) => (
		<View style={styles.pageContent}>
			<Text>{route.title}</Text>
			<Text>{search}</Text>
		</View>
	)

	return (
		<View style={styles.container}>
			<View style={[styles.searchContainer,
						{paddingTop: insets.top + 12}]}>
				<View style={styles.searchBar}>
					<Ionicons name='search-outline'
							size ={20}
							color="#888"/>
					<TextInput
						style={styles.searchInput}
						placeholder='Search for city...'
						placeholderTextColor="#888"
						value={location}
						onChangeText={setLocation}
						onSubmitEditing={() => setSearch(location.trim())}
						returnKeyType='search'
					/>
				</View>
				<Pressable style={styles.locationButton}
							onPress={() => setSearch('Geolocation')}>
					<Ionicons name="locate-outline" size={22} color="#fff"/>

				</Pressable>
			</View>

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
							)
						})}

					</View>
				)}
			/>
		</View>
	);
}
