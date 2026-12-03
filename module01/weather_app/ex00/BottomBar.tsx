import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/WeatherAppStyles';
import { View, Text, Pressable } from 'react-native';

export default function BottomBar () {
	const tabs = [
		{ name: 'Currently', icon: 'partly-sunny-outline' },
		{ name: 'Today', icon: 'today-outline' },
		{ name: 'Weekly', icon: 'calendar-outline' },
	] as const;

	const [activeTab, setActiveTab] = useState('Currently');

	return (
		<View style={{ flex: 1}}>

			<View style={styles.pageContent}>
				<Text>{activeTab}</Text>
			</View>

			<View style={styles.bottomNavigation}>
					{tabs.map((tab) => {
						let color = 'gray';

						if (activeTab === tab.name) {
							color = 'blue';
						}
						return (
							<Pressable
								key={tab.name}
								onPress={() => setActiveTab(tab.name)}
								style={styles.tabButton}
							>
								<Ionicons
									name={tab.icon}
									size={24}
									color={color}
									/>
								<Text style={{ color }}>
									{tab.name}
								</Text>
							</Pressable>
						)
					})}
			</View>
		</View>
	);
}
