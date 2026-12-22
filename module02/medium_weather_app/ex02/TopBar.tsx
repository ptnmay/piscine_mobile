import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, Platform, Keyboard, } from 'react-native';

import SearchBar from './SearchBar';
import WeatherTabs from './WeatherTabs';
import { fetchWeather } from '../services/weather';

import { styles } from '../styles/styles';
import { fetchCities } from '../services/geocoding';
import { City, formatCityLabel } from '../utils/city'
import { WeatherData } from '../utils/weather';

export default function TopBar () {

	const insets = useSafeAreaInsets();
	const [location, setLocation] = useState('');
	const [search, setSearch] = useState('');
	const [cities, setCities] = useState<City[]>([]); // only array of City
	const [weather, setWeather] = useState<WeatherData | null>(null);
	const [errorMsg, setErrorMsg] = useState('');

	const DENIED_MSG = "Geolocation is not available, please enable it in your App settings";
	const CONNECTION_MSG = "The service connection is lost, please check your internet connection or try again later";
	const NOT_FOUND_MSG = "Could not find any result for the supplied address or coordinates."

	const loadWeather = async (lat: number, lon: number) => {
		setErrorMsg('');
		try {
			const data = await fetchWeather(lat, lon);
			if (!data) {
				setWeather(null);
				setErrorMsg(CONNECTION_MSG);
				return;
			}
			setWeather(data);
		} catch (err) {
			console.group('weather error: ', err);
			setWeather(null);
			setErrorMsg(CONNECTION_MSG);
		}
	};

	const getLocation = async () => { //async: this function have await

		setLocation('');
		setCities([]);
		Keyboard.dismiss();

		// for Website
		if (Platform.OS === 'web') {
			if (!navigator.geolocation) {
				setSearch('');
				setWeather(null);
				setErrorMsg(DENIED_MSG);
				return;
			}
			navigator.geolocation.getCurrentPosition(
				(pos) => {
					setSearch(`${pos.coords.latitude} ${pos.coords.longitude}`);
					loadWeather(pos.coords.latitude, pos.coords.longitude);
				},
				() => {
						setSearch('');
						setWeather(null);
						setErrorMsg(DENIED_MSG);
					}
			);
			return;
		}

		// for phone expo

		// try,catch: incase Allow but didn't turn on location on phone.
		try {
			const permission = await Location.requestForegroundPermissionsAsync();
			// await: wait to get 'permission' then do next line

			if (permission.status !== 'granted') {
				setSearch('');
				setWeather(null);
				setErrorMsg(DENIED_MSG);
			} else {
				const pos = await Location.getCurrentPositionAsync();
				// await: wait to get lat and lon then do next line
				setSearch(`${pos.coords.latitude} | ${pos.coords.longitude}`);
				loadWeather(pos.coords.latitude, pos.coords.longitude);
			}
		} catch {
			setSearch('');
			setWeather(null);
			setErrorMsg(DENIED_MSG);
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
		loadWeather(city.latitude, city.longitude);
	};

	const handleSubmit = async () => { // handle Enter press or Search on phone
			const trimmed = location.trim();
			Keyboard.dismiss();
			setCities([]);

			if (!trimmed) {
				return;
			}

			try {
				const results = await fetchCities(trimmed);
				if (results.length > 0) {
					selectCity(results[0]);
				} else {
					setSearch('');
					setWeather(null);
					setErrorMsg(NOT_FOUND_MSG);
				}
			} catch {
				setSearch('');
				setWeather(null);
				setErrorMsg(CONNECTION_MSG);
			}
		};

	return (
		<View style={[styles.container,
						{ 	paddingLeft: insets.left,
							paddingRight: insets.right,
						}]}
		>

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
						weather={weather}
						errorMsg={errorMsg}
						paddingBottom={insets.bottom}/>
		</View>
	);
}
