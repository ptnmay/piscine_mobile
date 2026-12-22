import { Ionicons } from "@expo/vector-icons";
import { View, TextInput, Pressable, ScrollView, Text, useWindowDimensions } from 'react-native';
import { styles } from "../styles/styles";
import { City, formatCityLabel } from '../utils/city'

type Props = {
	location: string;
	paddingTop: number;
	cities: City[];
	onChangeText: (text: string) => void;
	onSubmit: () => void;
	onPressLocation: () => void;
	onSelectCity: (city: City) => void;
};

export default function SearchBar ({
	location,
	paddingTop,
	cities,
	onChangeText,
	onSubmit,
	onPressLocation,
	onSelectCity,
}: Props ) {

	const { width, height } = useWindowDimensions();
	const isLandscape = width > height;

	let MaxHeight: number | undefined;

	if (isLandscape) {
		MaxHeight = 160;
	} else {
		MaxHeight = undefined;
	}

	return (
		<View>
			{/*  search */}
			<View style={[styles.searchContainer,
						{ paddingTop }]}>
				<View style={styles.searchBar}>
					<Ionicons name='search-outline'
							size ={20}
							color="#888"/>
					<TextInput
						style={styles.searchInput}
						placeholder='Search for city...'
						placeholderTextColor="#888"
						value={location}
						onChangeText={onChangeText}
						onSubmitEditing={onSubmit}
						returnKeyType='search'
					/>
				</View>
				<Pressable style={styles.locationButton}
							onPress={onPressLocation}>
					<Ionicons name="locate-outline" size={22} color="#fff"/>

				</Pressable>
			</View>

			{/* dropdown */}
			{cities.length > 0 && (
				<ScrollView
					style={{ backgroundColor: '#fff', maxHeight: MaxHeight }}
					contentContainerStyle={{ paddingHorizontal: 16}}
					keyboardShouldPersistTaps="handled" // when click city don't have to tap twice
					>
					{cities.map((city) => (
							<Pressable
									key={city.id}
									onPress={() => onSelectCity(city)}
									style={{ paddingVertical: 10 }}>
								<Text>{formatCityLabel(city)}</Text>
							</Pressable>
						))}
				</ScrollView>
			)}
		</View>
	)
}
