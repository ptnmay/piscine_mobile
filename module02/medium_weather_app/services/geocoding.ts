import { City } from '../utils/city';

export async function fetchCities(query: string): Promise<City[]>{
	const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=5`;
	const res = await fetch(url);

	if (!res.ok) { // check if fetch return error
			return [];
	}

	const data = await res.json();
	return data.results ?? []; // if result have value, use it if no []
}

// เรียงชื่อตามคำสำคัญ ไม่ใช่แค่ตัวอักษรตรง เช่น ชื่อย่อ จำนวนประชากร เมืองหลวงรัฐ
