import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/styles';
import { TabView } from 'react-native-tab-view'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Text, Pressable, useWindowDimensions, TextInput, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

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

export default function Ex00 () {

	const layout = useWindowDimensions();
	const insets = useSafeAreaInsets();
	const [index, setIndex] = useState(0);
	const [location, setLocation] = useState('');
	const [search, setSearch] = useState('');

	const DENIED_MSG = "Geolocation is not available, please enable it in your App settings";

	const getLocation = async () => { //async: this function have await
		// for Website
		setLocation('');
		if (Platform.OS === 'web') {
			if (!navigator.geolocation) {
				setSearch(DENIED_MSG);
				return;
			}
			navigator.geolocation.getCurrentPosition(
				(pos) => setSearch(`${pos.coords.latitude} ${pos.coords.longitude}`),
				() => setSearch(DENIED_MSG)
			);
			return;
		}

		// for phone expo

		// try,catch: incase Allow but didn't turn on location on phone.
		try {
			const permission = await Location.requestForegroundPermissionsAsync();
			// await: wait to get 'permission' then do next line

			if (permission.status !== 'granted') {
				setSearch(DENIED_MSG);
			} else {
				const pos = await Location.getCurrentPositionAsync({});
				// await: wait to get lat and lon then do next line
				setSearch(`${pos.coords.latitude} | ${pos.coords.longitude}`);
			}
		} catch {
			setSearch(DENIED_MSG);
		}
};

	useEffect(() => { // run getLocation after UI component (TopBar) render
		getLocation();
	}, []);
	// [] : run only once when open app.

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
							onPress={getLocation}>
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
