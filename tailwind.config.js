/** @type {import('tailwindcss').Config} */

export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		fontFamily: {
  			'Roboto-200': 'Roboto-200',
  			'Roboto-300': 'Roboto-300',
  			'Roboto-400': 'Roboto-400',
  			'Roboto-500': 'Roboto-500',
  			'Roboto-600': 'Roboto-600',
  			'Roboto-700': 'Roboto-700'
  		},
  		opacity: {
  			'1': '0.01',
  			'5': '0.05',
  			'10': '0.1',
  			'15': '0.15',
  			'20': '0.2',
  			'25': '0.25',
  			'30': '0.3',
  			'35': '0.35',
  			'40': '0.4'
  		},
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			customs: {
  				DEFAULT: 'hsl(var(--customs))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			red: {
  				DEFAULT: 'hsl(var(--red))',
  				foreground: 'hsl(var(--red-foreground))'
  			},
  			base: {
  				'1': '#ffffff',
  				'2': '#fafafa',
  				'3': '#f5f5f5',
  				'4': '#f0f0f0',
  				'5': '#d9d9d9',
  				'6': '#bfbfbf',
  				'7': '#8c8c8c',
  				'8': '#595959',
  				'9': '#434343',
  				'10': '#262626',
  				'11': '#1f1f1f',
  				'12': '#141414',
  				'13': '#000000',
  				DEFAULT: '#fafafa',
  				light: '#fafafa',
  				dark: '#141414'
  			},
  			dappos: {
  				'0': '#E8FFEF',
  				'100': '#B9EFCB',
  				'200': '#8FDFAC',
  				'300': '#69CE92',
  				'400': '#47BE7B',
  				'500': '#2AAE67',
  				'600': '#1B9658',
  				'700': '#0F7D4A',
  				'800': '#06653C',
  				'900': '#004D2E'
  			},
  			gs: {
  				'100': '#FFFFFF',
  				'200': '#F7F7F8',
  				'300': '#DDDFE0',
  				'400': '#C0C3C9',
  				'500': '#B0B4BB',
  				'600': '#52555D',
  				'700': '#292C34',
  				'800': '#1B1D22',
  				'900': '#0A0B0D'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			'3xl': '1.5rem',
  			'2xl': '1rem',
  			xl: 'calc(var(--radius) + 4px)',
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'caret-blink': 'caret-blink 1.25s ease-out infinite'
  		}
  	}
  },
  plugins: [import("tailwindcss-animate")],
}
