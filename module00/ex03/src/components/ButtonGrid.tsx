import { useState } from 'react';
import { styles } from '../styles';
import { Pressable, Text, View, useWindowDimensions, } from 'react-native';

function getButtonColor(value: string): string {
	if (['AC', 'C'].includes(value)) { // check if value in array
		return '#607D8B';
	}
	if (['%', 'x', '+', '-', '÷', '='].includes(value)) {
		return '#F59E0B';
	}
	return '#303541';
}

type ButtonGridProps = {
	onButtonPress: (value: string) => void;
};

export default function ButtonGrid({ onButtonPress }: ButtonGridProps) {
	const { width, height } = useWindowDimensions();
	const isLandscape = width > height;

	// 4 x 5
	const portraitButtons: string[] = [
		'AC', 'C', '%', 'x',
		'7', '8', '9', '÷',
		'4', '5', '6', '-',
		'1', '2', '3', '+',
		'0', '.', '00', '=',
	];

	// landscape 5x4
	const landscapeButtons: string[] = [
		'7', '8', '9', 'AC', 'C',
		'4', '5', '6', '%', 'x',
		'1', '2', '3', '÷', '-',
		'0', '.', '00', '+', '=',
	];

	//check screen
	let buttons: string[];
	let columns: number;
	let rows: number;

	if (isLandscape) {
		buttons = landscapeButtons;
		columns = 5;
		rows = 4;
	} else {
		buttons= portraitButtons;
		columns = 4;
		rows = 5;
	}

	const [containerWidth, setContainerWidth] = useState(0);
	const [containerHeight, setContainerHeight] = useState(0);

	const padding = 10;
	const gap = 10;

	// calculate button size
	const availableWidth = (
		containerWidth - (padding * 2) - (gap * (columns - 1))) / columns;

	const buttonWidth = availableWidth;
	const availableHeight = (
		containerHeight - (padding * 2) - (gap * (rows - 1))) / rows;

	const buttonHeight = Math.min(availableHeight, buttonWidth);
	const fontSize = Math.min(
		buttonWidth * 0.3,
		buttonHeight * 0.4
	);

	return (
		<View
			style={styles.buttonContainer}
			onLayout={(event) => {
				const { width, height } = event.nativeEvent.layout;
				setContainerWidth(width);
				setContainerHeight(height);
			}}
		>
			{buttons.map((button) => (
				<Pressable
					key={button}
					style={[
						styles.button,
						{
							width: buttonWidth,
							height: buttonHeight,
							backgroundColor: getButtonColor(button),
						},
					]}
					onPress={() => onButtonPress(button)}
				>
					<Text style={[styles.buttonText, { fontSize }]}>
						{button}
					</Text>
				</Pressable>
			))}
		</View>
	);
}
