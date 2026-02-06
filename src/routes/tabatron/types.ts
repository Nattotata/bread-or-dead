export type Tag =
	| 'Stehna'
	| 'Lýtka'
	| 'Hýždě'
	| 'Prsa'
	| 'Břicho'
	| 'Záda'
	| 'HSS'
	| 'Biceps'
	| 'Triceps'
	| 'Zápěstí'
	| 'Ramena'
	| 'Komplexní'
	| null;

export type Exercise = {
	Název: string;
	Popis: string;
	Typ: 'Cardio' | 'Stretch' | 'Strength';
	'Tag 1': Tag;
	'Tag 2': Tag;
	'Tag 3': Tag;
};

export type Round = 'warmup' | 'stretch' | 'nadstavba' | 'cooldown';

export type Rounds = Round[];
