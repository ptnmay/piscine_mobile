import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { TabView } from 'react-native-tab-view';
import { View, Text, Pressable, useWindowDimensions, ScrollView } from 'react-native';
import { styles } from '../styles/styles';
import { WeatherData, getWeatherDes } from '../utils/weather';

type Props = {
	search: string;
	weather: WeatherData | null;
	errorMsg: string;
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
	return ('calendar-outline');
}

export default function WeatherTabs({ search, weather, errorMsg, paddingBottom }: Props) {
	const layout = useWindowDimensions();
	const [index, setIndex] = useState(0);

	const renderScene = ({ route }: { route: { key: string; title: string } }) => {
		if (errorMsg != '') {
			return (
				<View style={styles.pageContent}>
					<Text style={styles.textCenter}>
						{errorMsg}
					</Text>
				</View>
			)
		};
		if (weather === null) {
			return (
				<View style={styles.pageContent}>
					<Text>{route.title}</Text>
					<Text style={styles.textCenter}>{search}</Text>
				</View>
			);
		}
		if (route.key === 'currently') {
			return (
				<View style={styles.pageContent}>
					<Text style={styles.textCenter}>{search}</Text>

					<View style={styles.currentBox}>
						<Text>{ weather.current.temperature_2m } °C</Text>
						<Text>{ getWeatherDes(weather.current.weather_code) }</Text>
						<Text>{ weather.current.wind_speed_10m } km/h</Text>
					</View>
				</View>
			);
		}

		if (route.key === 'today') {
			const todayHours = weather.hourly.time.slice(0, 24);

			return (
				<ScrollView
					style={styles.container}
					contentContainerStyle={styles.scrollContent}
				>
					<Text style={styles.locationTitle}>{search}</Text>

					<View style={styles.table}>
						{todayHours.map((time, i) => (
							<View
								key={time}
								style={styles.tableRow}
							>
								{/* time format: "2026-12-23T00:00" */}
								<Text style={styles.colSmall}>
									{time.split('T')[1]}
								</Text>
								{/* ได้อาเรย์: ["2026-12-23", "09:00"] */}
								<Text style={styles.colTemp}>
									{weather.hourly.temperature_2m[i]} °C
								</Text>
								<Text style={styles.colSky}>
									{getWeatherDes(weather.hourly.weather_code[i])}
								</Text>
								<Text style={[styles.colWind, styles.textRight]}>
									{weather.hourly.wind_speed_10m[i]} km/h
								</Text>
							</View>
						))}
					</View>

				</ScrollView>
			);
		}

		if (route.key === 'weekly') {
			const weeklyDays = weather.daily.time;

			return (
				<ScrollView
					style={styles.container}
					contentContainerStyle={styles.scrollContent}
				>
					<Text style={ styles.locationTitle }>{search}</Text>

					<View style={styles.table}>

						{weeklyDays.map((date, i) => (
							<View
								key={date}
								style={styles.tableRow}
							>
								<Text style={styles.colDate}>{date}</Text>
								<Text style={styles.colSmall}>
									{weather.daily.temperature_2m_min[i]} °C
								</Text>
								<Text style={styles.colSmall}>
									{weather.daily.temperature_2m_max[i]} °C
								</Text>
								<Text style={[styles.colSkyWeekly, styles.textRight]}>
									{getWeatherDes(weather.daily.weather_code[i])}
								</Text>
							</View>
						))}
					</View>
				</ScrollView>
			);
		}
		return null;
	};

	return (
		<TabView
			navigationState={{ index, routes }}
			renderScene={renderScene}
			onIndexChange={setIndex}
			initialLayout={{ width: layout.width }}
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
								<Text style={{ color }}>{route.title}</Text>
							</Pressable>
						);
					})}

				</View>
			)}
		/>
	);
}
