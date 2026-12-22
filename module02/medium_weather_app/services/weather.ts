import { WeatherData } from '../utils/weather';

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData | null> {
	const url =
		`https://api.open-meteo.com/v1/forecast` +
		`?latitude=${lat}&longitude=${lon}` +
		`&current=temperature_2m,weather_code,wind_speed_10m` + //currently
		`&hourly=temperature_2m,weather_code,wind_speed_10m` + // hourly
		`&daily=weather_code,temperature_2m_max,temperature_2m_min` + // daily
		`&timezone=auto`;

		const res = await fetch(url);
		if (!res.ok) {
			return null;
		}

		const data = await res.json();
		return data;
}
