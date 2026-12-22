import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Platform, Keyboard, } from 'react-native';

import SearchBar from './SearchBar';
import WeatherTabs from './WeatherTabs';

import { styles } from '../styles/styles';
import { fetchCities } from '../services/geocoding';
import { City, formatCityLabel } from '../utils/city'

export default function TopBar () {

	const insets = useSafeAreaInsets();
	const [location, setLocation] = useState('');
	const [search, setSearch] = useState('');
	const [cities, setCities] = useState<City[]>([]); // only array of City

	const DENIED_MSG = "Geolocation is not available, please enable it in your App settings";

	const getLocation = async () => { //async: this function have await

		setLocation('');
		setCities([]);
		Keyboard.dismiss();

		// for Website
		if (Platform.OS === 'web') {
			if (!navigator.geolocation) {
				setSearch(DENIED_MSG);
				return;
			}
			navigator.geolocation.getCurrentPosition(
				(pos) => {
					setSearch(`${pos.coords.latitude} ${pos.coords.longitude}`);
				},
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

	const searchCity = async (text: string) => {
		setLocation(text);

		const trimmed = text.trim();
		if (trimmed.length < 2) { // only 2 letters no country, just stop dont't search
			setCities([]); // clear
			return;
		}

		try {
				const results = await fetchCities(trimmed)
				setCities(results);
		} catch {
			setCities([]); // just clear empthy
		}
	}

	const selectCity = (city: City) => { // selectCity = (city) wait press then call selectCity
		setLocation(city.name); // set for no call API ซ้ำ
		setSearch(formatCityLabel(city));
		setCities([]);
		Keyboard.dismiss(); // close keyboard
	};

	const handleSubmit = () => { // handle Enter press or Search on phone
		if (cities.length > 0) {
			selectCity(cities[0]);
			return;
		}
		setSearch(location.trim());
		setCities([]);
		Keyboard.dismiss();
	};

	return (
		<View style={[styles.container,
						{ 	paddingLeft: insets.left,
							paddingRight: insets.right,
						}
		]}>

			<SearchBar
				location={location}
				paddingTop={insets.top + 12}
				cities={cities}
				onChangeText={ searchCity }
				onSubmit={ handleSubmit }
				onPressLocation= { getLocation }
				onSelectCity={ selectCity }
			/>
			<WeatherTabs
						search={search}
						paddingBottom={insets.bottom}/>
		</View>
	);
}
