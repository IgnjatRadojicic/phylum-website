import Footer from './components/footer/Footer';
import NavBar from './components/layout/NavBar';
import Goal from './components/sections/Goal';
import Hero from './components/sections/Hero';
import Host from './components/sections/Host';
import Play from './components/sections/Play';
import Questions from './components/sections/Questions';
import Story from './components/sections/Story';
import SporeField from './components/spores/SporeField';

export default function App() {
	return (
		<>
			<a href="#story" className="absolute -top-20 left-4 z-20 rounded bg-accent px-4 py-2 font-semibold text-on-accent focus:top-4">Skip to the text</a>
			<SporeField />
			<NavBar />
			<main>
				<Hero />
				<Story />
				<Goal />
				<Play />
				<Host />
				<Questions />
			</main>
			<Footer />
		</>
	);
}
