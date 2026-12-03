import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { styles } from '../styles/WeatherAppStyles';
import { View, Text, TextInput, Pressable } from "react-native";

export default function TopBar() {
	const tabs = [
		{ name: 'Currently', icon: 'partly-sunny-outline' },
		{ name: 'Today', icon: 'today-outline' },
		{ name: 'Weekly', icon: 'calendar-outline' },
	] as const;

	const [activeTab, setActiveTab] = useState('Currently');
	const [location, setLocation] = useState('');
	const [search, setSearch] = useState('');

	const handleSearch = () => {
		setSearch(location.trim());
	};

	return (
		<View style={styles.container}>
			<View style={styles.searchContianer}>
				<View style={styles.searchBar}>
					<Ionicons
						name="search-outline"
						size={20}
						color="#888"
					/>

					<TextInput
						style={styles.searchInput}
						placeholder="Search for city..."
						placeholderTextColor="#888"
						value={location}
						onChangeText={setLocation}
						onSubmitEditing={handleSearch}
						returnKeyType="search"
					/>
				</View>

				<Pressable style={styles.locationButton}
					onPress={handleSearch}>
					<Ionicons
						name="location-outline"
						size={22}
						color="#fff"
					/>
				</Pressable>
			</View>

			{/* Page */}
			<View style={styles.pageContent}>
				<Text>{activeTab}</Text>
				<Text>{search}</Text>
			</View>

			{/* Bottom Nav */}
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
	)
}
