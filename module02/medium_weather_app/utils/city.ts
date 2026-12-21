export type City = { // tell TypeScript that City have these...
	id: number;
	name: string;
	admin1?: string;
	country?: string;
	latitude: number;
	longitude: number;
}

export function formatCityLabel(city: City) {
	let label = city.name;
	if (city.admin1) {
		label = `${label}, ${city.admin1}`;
	}
	if (city.country) {
		label = `${label}, ${city.country}`;
	}
	return label;
}
