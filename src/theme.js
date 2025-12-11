import { border, extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
	fonts: {
		body: 'Geometria, sans-serif',
	},

	colors: {
		primary: '#936397',
		primaryDark: '#363b5d',
		lightBlue: '#c5d5e6',
		light: '#e9f0f6',
		fg: '#a1a7af',
		grayBg: '#F6F7F9',
		cardBg: '#FFFFFF',
	},

	components: {
		Button: {
			baseStyle: {
				borderRadius: 'lg',
				fontWeight: 600,
			},
			variants: {
				primary: {
					bg: 'primaryDark',
					color: 'white',
					_hover: {
						bg: 'light',
						transform: 'translateY(-1px)',
					},
					_active: { bg: 'primary', transform: 'scale(0.98)' },
					transition: 'all .2s',
				},
			},
		},

		Tabs: {
			baseStyle: {
				tab: {
					borderRadius: 'lg',
					px: 6,
					py: 3,
					fontSize: 'md',
					_hover: { bg: 'grayBg' },
					_selected: {
						bg: 'primaryDark',
						color: 'white',
						boxShadow: 'soft',
					},
				},
			},
		},

		Card: {
			baseStyle: {
				bg: 'cardBg',
				borderRadius: 'lg',
				boxShadow: 'soft',
				transition: 'all .2s ease',
				_hover: { transform: 'translateY(-3px)', boxShadow: 'lg' },
				_active: { transform: 'scale(0.98)' },
			},
		},

		Input: {
			baseStyle: {
				field: {
					borderRadius: 'md',
				},
				addon: {},
			},

			variants: {
				outline: {
					field: {
						bg: '#f3f7fa',
						border: 'none',
						_focus: {
							borderColor: 'primaryDark',
							boxShadow:
								'0 0 0 1px var(--chakra-colors-primary-500)',
						},
					},
				},
			},
		},
	},

	styles: {
		global: {
			body: {
				bg: '#ffffff',
				color: '#1A1A1A',
				fontSize: '16px',
			},
		},
	},
});

export default theme;
